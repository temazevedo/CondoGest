module.exports = app => {
  const { existsOrError, notExistsOrError, equalsOrError } = app.api.validations
  const { logEvent } = app.api.log

  const save = async (req,res) => {
    const document = {...req.body}
    console.log(document)

    if (req.params.id) document.id = req.params.id


    try {
      existsOrError(document.name, "Name missing...")
      existsOrError(document.houseId, "House missing...")
      existsOrError(document.code, "Document code missing...")
      existsOrError(document.doctypeId, "Document type missing...")
      existsOrError(document.date, "Date missing...")
      existsOrError(document.value, "Value missing...")


      const documentFromDb = await app.db('documents').where({name: document.name}).first()
      if(!document.id) {
        notExistsOrError(documentFromDb, "Document already exists.")
      }

    } catch (msg) {
      return res.status(400).send(msg)
    }

    if(document.id) {
      app.db('documents')
        .update(document)
        .where({id: document.id})
        .then(_ => {
          logEvent(`Document updated: ${document.id} - ${document.name}`)
          res.status(204).send()
        })
        .catch(err => {console.log(err);res.status(500).send(err)})

     } else {
      app.db('documents')
        .insert(document)
        .then(_ => {
          logEvent(`New document : ${document.name}`)
          res.status(204).send()
        })
        .catch(err => {console.log(err);res.status(500).send(err)})
    }
  }

  const remove = async (req,res) => {
    const documentId = req.params.id
    let document

    try {
      await app.db('documents')
      .select('id','name')
      .where({id: documentId})
      .first()
      .then(info => document = info)
      .catch(err => res.status(400).send(err))


      const rowsDeleted = await app.db('documents').where({id: documentId}).del()
      existsOrError(rowsDeleted, "Document does not exist.")

      logEvent(`Document deleted: ${document.id} - ${document.name}`)
      res.status(204).send()
    } catch (msg) {
      res.status(400).send(msg)
    }


  }

  const get = (req,res) => {
    app.db('documents')
    .select('id','name','code','description','date','houseId','doctypeId','value','fileId')
    .then(document => res.json(document))
    .catch(err => res.status(400).send(err))

  }

  const getDocumentById = (req,res) => {
    const documentId = req.params.id

    app.db('documents')
      .select('id','name','code','description','date','houseId','doctypeId','value','fileId')
      .where({id: documentId})
      .first()
      .then(document => res.json(document))
      .catch(err => res.status(400).send(err))

  }



  return { save, get, remove, getDocumentById }
}