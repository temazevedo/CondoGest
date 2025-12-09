module.exports = app => {
  const { existsOrError, notExistsOrError, equalsOrError } = app.api.validations
  const { logEvent } = app.api.log

  const save = async (req,res) => {
    const company = {...req.body}

    if (req.params.id) company.id = req.params.id

    try {
      existsOrError(company.name, "Name missing...")

      const companyFromdb = await app.db('companies').where({name: company.name}).first()
      if (!company.id) {
        notExistsOrError(companyFromdb, "That company already exists.")
      }

    } catch(msg) {
      return res.status(400).send(msg)
    }

    if (company.id) {
      app.db('companies')
        .update(company)
        .where({id : company.id})
        .then(_ => {
          logEvent(`Updated company : ${company.name}`)
          res.status(204).send()
        })
        .catch(err => res.status(500).send(err))
    } else {
      app.db('companies')
        .insert(company)
        .then(_ => {
          logEvent(`New company : ${company.name}`)
          res.status(204).send()
        })
        .catch(err => res.status(500).send(err))
    }

  }


  const get = (req,res) => {
    app.db('companies')
      .select('id','name','address','email','phone_one','phone_two','nif')
      .then(companies => res.json(companies))
      .catch(err => res.status(400).send(err))
  }


  const remove = async (req,res) => {
    const companyId = req.params.id
    let company

    try {
      await app.db('companies')
        .select('id','name')
        .where({id: companyId})
        .first()
        .then(info => company = info)
        .catch(err => res.status(400).send(err))

      const rowsDeleted = await app.db('companies').where({id: companyId}).del()
      existsOrError(rowsDeleted, "Company does not exist.")

      logEvent(`Company deleted : ${company.id} - ${company.name}`)

      res.status(204).send()
    } catch (msg) {
      res.status(400).send(msg)
    }

  }

  
  const getCompanyById = (req,res) => {
    const companyId = req.params.id

    app.db('companies')
      .select('id','name','address','email','phone_one','phone_two','nif')
      .where({id: companyId})
      .first()
      .then(companies => res.json(companies))
      .catch(err => res.status(400).send(err))

  }

  return { save, remove, get, getCompanyById }
}