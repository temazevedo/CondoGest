module.exports = app => {
  const { existsOrError, notExistsOrError, equalsOrError } = app.api.validations
  const { logEvent } = app.api.log


  const save = async (req,res) => {
    const rentContract = {...req.body}

    if (req.params.id) rentContract.id = req.params.id

    try {
      existsOrError(rentContract.name, "Name missing...")
      existsOrError(rentContract.start_date, "Start date missing...")
      existsOrError(rentContract.renewable, "Is it renewable?...")
      existsOrError(rentContract.houseId, "House missing...")
      existsOrError(rentContract.ownerId, "Owner missing...")
      existsOrError(rentContract.tenantId, "Tenant one missing...")
      existsOrError(rentContract.value, "Rent value missing...")

      const rentContractFromDb = await app.db('rentcontracts').where({name: rentContract.name}).first()

      if(!rentContract.id) {
        notExistsOrError(rentContractFromDb, "Rent contract already exists.")
      }

    } catch (msg) {
      return res.status(400).send(msg)
    }

    if(rentContract.id) {
      app.db('rentcontracts')
        .update(rentContract)
        .where({id: rentContract.id})
        .then(_ => {
          logEvent(`Rent Contract updated : ${rentContract.id} - ${rentContract.name}`)
          res.status(204).send()
        })
        .catch(err => {res.status(500).send(err)})

     } else {
      app.db('rentcontracts')
        .insert(rentContract)
        .then(_ => {
          logEvent(`Rent Contract updated : ${rentContract.name}`)
          res.status(204).send()
        })
        .catch(err => {res.status(500).send(err)})
    }
  }

  const get = (req,res) => {
    app.db('rentcontracts')
    .select('id','name','start_date','end_date','renewable','houseId','ownerId','tenantId','active','value','fileId')
    .then(rentContracts => res.json(rentContracts))
    .catch(err => {res.status(400).send(err)})
  }

  const remove = async (req,res) => {
    const rentcontractId = req.params.id

    try {
      const rowsDeleted = await app.db('rentcontracts').where({id: rentcontractId}).del()
      existsOrError(rowsDeleted, "Rent contract does not exist.")

      res.status(204).send()
    } catch (msg) {
      res.status(400).send(msg)
    }
  }

  const getRentContractById = (req,res) => {
    const rentcontractId = req.params.id

    app.db('rentcontracts')
    .select('id','name','start_date','end_date','renewable','houseId','ownerId','tenantId','active','value','fileId')
    .first()
    .where({id: rentcontractId})
    .then(rentContract => res.json(rentContract))
    .catch(err => res.status(400).send(err))
  }


  
  return { save, get, remove, getRentContractById }

}