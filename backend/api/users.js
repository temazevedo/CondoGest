module.exports = app => {
  const { existsOrError, notExistsOrError, equalsOrError } = app.api.validations
  const { logEvent } = app.api.log

  const save = async (req,res) => {
    const user = {...req.body}

    if (req.params.id) user.id = req.params.id

    try {
      existsOrError(user.name, "Name missing...")
      existsOrError(user.nif, "NIF missing...")

      const userFromDb = await app.db('users').where({nif: user.nif}).first()
      if (!user.id) {
        notExistsOrError(userFromDb, "That NIF already exists.")
      }
    } catch (msg) {
      return res.status(400).send(msg)
    }

    if (user.id) {
      app.db('users')
        .update(user)
        .where({id: user.id})
        .then(_ => {
          logEvent(`User updated : ${user.id} - ${user.nif} - ${user.name}`)
          res.status(204).send()
        })
        .catch(err => res.status(500).send(err))
    } else {
      app.db('users')
        .insert(user)
        .then(_ => {
          logEvent(`New User : ${user.nif} - ${user.name}`)
          res.status(204).send()
        })
        .catch(err => res.status(500).send(err))
    }
  }

  const get = (req,res) => {
    app.db('users')
      .select('id','name','email','phone','nif','landlord','tenant')
      .then(users => res.json(users))
      .catch(err => {
        res.status(500).send(err)
      })
  }

  const remove = async (req,res) => {
    const userId = req.params.id
    let user

    try {

      await app.db('users')
      .select('id','name')
      .where({id: userId})
      .first()
      .then(users => user = users)
      .catch(err => res.status(500).send(err))
      
      
      // check for houses (documents and rent contracts are validated in each house)
      const houses = await app.db('houses').where({owner : userId})
      notExistsOrError(houses, "User has houses.")

      const rentContractOwner = await app.db('rentcontracts').where({ownerId: userId}).first()
      notExistsOrError(rentContractOwner, "User has rent contracts")

      const rentContractTenant = await app.db('rentcontracts').where({tenantId: userId}).first()
      notExistsOrError(rentContractTenant, "User has rent contracts")
      
      const rowsDeleted = await app.db('users').where({id: userId}).del()
      existsOrError(rowsDeleted, "User does not exist.")

      logEvent("User deleted :" + user.id + " - " + user.name )

      res.status(204).send()
    } catch (msg) {
      res.status(400).send(msg)
    }
  }


  const getUserById = (req,res) => {
    const userId = req.params.id
    
    app.db('users')
      .select('id','name','email','phone','nif','landlord','tenant')
      .where({id: userId})
      .first()
      .then(users => res.json(users))
      .catch(err => res.status(500).send(err))
  }

  //---------------------------------------------------------------
  // aggregator functions
  //---------------------------------------------------------------

  const getUserInfo = async (req,res) => { // get user info on count: houses, documents, rentcontracts
    const userId = req.params.id

    let houses = []
    let documents = 0
    let rentcontracts = 0

    await app.db('houses')
      .select('id')
      .where({owner: userId})
      .then(info => {houses= info})
      .catch(err => res.status(500).send(err))
    

    for(let i=0;i<houses.length;i++) {
      await app.db('documents')
      .where({houseId: houses[i].id})
      .then(docs => documents += docs.length)
      .catch (err => res.status(500).send(err))
      
      await app.db('rentcontracts')
        .where({houseId: houses[i].id})
        .then(rc => rentcontracts += rc.length)
        .catch(err => res.status(500).send(err))  
    }
        
    res.send({houses: houses.length,documents: documents,rentcontracts: rentcontracts})
  }




  return { save, remove, get, getUserById, getUserInfo }
}