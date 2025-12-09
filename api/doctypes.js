module.exports = app => {
  const { existsOrError, notExistsOrError, equalsOrError } = app.api.validations
  const { logEvent } = app.api.log


  const save = async (req,res) => {
    const doctype = {...req.body}

    if (req.params.id) doctype.id = req.params.id

    try {
      existsOrError(doctype.type, "Document type missing...")

      const docTypeFromDb = await app.db('doctypes').where({type: doctype.type}).first()
      if (!doctype.id) {
        notExistsOrError(docTypeFromDb, "Document type already exists.")
      }

    } catch (msg) {
      return res.status(400).send(msg)
    }


    if (doctype.id) {
      app.db('doctypes')
        .update(doctype)
        .where({id: doctype.id})
        .then(_ => {
          logEvent(`Updated document type : ${doctype.id} - ${doctype.type}`)
          res.status(204).send()
        })
        .catch(err => res.status(500).send(err))
    } else {
      app.db('doctypes')
        .insert(doctype)
        .then(_ => {
          logEvent(`New document type : ${doctype.type}`)
          res.status(204).send()
        })
        .catch(err => res.status(500).send(err))
    }
  }

  const get = (req,res) => {
    app.db('doctypes')
      .select('id','type','description')
      .then(doctypes => res.json(doctypes))
      .catch(err => res.status(500).send(err))
  }

  const remove = async (req,res) => {
    const doctypeId = req.params.id
    let doctype

    try {
      await app.db('doctypes')
        .select('id','type')
        .where({id: doctypeId})
        .first()
        .then(info => doctype = info)
        .catch(err => res.status(500).send(err))

      const doctypeUsed = await app.db('documents').where({doctypeId: doctype.id}).first()
      notExistsOrError(doctypeUsed, "Documents with this document type.")


      const rowsDeleted = await app.db('doctypes').where({id: doctypeId}).del()
      existsOrError(rowsDeleted, "Document type does not exist.")


      logEvent(`Deleted document type: ${doctype.id} - ${doctype.type}`)

      res.status(204).send()
    } catch(msg) {
      res.status(400).send(msg)
    }
  }

  const getDocTypeById = (req,res) => {
    const doctypeId = req.params.id

    app.db('doctypes')
      .select('id','type','description')
      .where({id: doctypeId})
      .then(doctype => res.json(doctype))
      .catch(err => res.status(500).send(err))
  }

  return { save, get, remove, getDocTypeById }
}