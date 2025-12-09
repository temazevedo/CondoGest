module.exports = app => {
  // import file handling functions

  const { logEvent } = app.api.log

  const { uploadFile, updateFile, deleteFile, getFile } = app.api.fileHandling

  const save = async (req, res) => {
    const fileInfo = { ...req.body }

    if (req.params.id) fileInfo.id = req.params.id

    /* --------------------------------------------------------------
    if (fileInfo.id) {
      app.db('files')
        .update(fileInfo)
        .where({id : fileInfo.id})
        .then(_ => {
          updateFile((req,res)) //update file in file handling
          logEvent(`File updated: ${fileInfo.id} - ${fileInfo.filename}`)
          res.status(204).send()
        })
        .catch(err => res.status(500).send(err))
    
    } else {
      app.db('files')
        .insert(fileInfo)
        .then(_ => {
          uploadFile((req,res))// file upload in file handling
          logEvent(`File uploaded: ${fileInfo.filename}`)
          res.status(204).send()
        })
        .catch(err => res.status(500).send(err))
      }
      --------------------------------------------------------------
      */
    console.log(fileInfo)
    try {
      // call upload middleware
      let res = await uploadFile(req, res, (err) => {
        if (err) return res.status(500).send("Upload error: " + err)

        if (!req.file) return res.status(400).send("No file uploaded")


      })

      if (res.ok) {

        // insert file info in DB
        const newFile = {
          filename: req.file.filename,
        }
        app.db('files')
          .insert(newFile)
          .then(_ => logEvent(`New file uploaded: ${newFile.filename}`))
          .catch(err => res.status(500).send(err))
  
        app.db('files')
          .select('id')
          .where({ filename: newFile.filename })
          .first()
          .then(fileId => {
            console.log(fileId)
            res.send(fileId)
          })
          .catch(err => console.log(err))
      }
    } catch (err) {
      res.status(500).send(err)
    }


  }



  const remove = async (req, res) => {
    const fileId = req.params.id
    let fileInfo

    try {
      await app.db('files')
        .select('id', 'filename')
        .where({ id: fileId })
        .first()
        .then(file => fileId = file)
        .catch(err => res.status(500).send(err))


      await app.db('files')
        .where({ id: fileId })
        .del()


      // file handling delete
      deleteFile((req, res))

      logEvent(`File deleted: ${fileInfo.id} - ${fileInfo.filename}`)


    } catch (msg) {
      res.status(400).send(msg)
    }

  }

  // mainly debug function
  const get = (req, res) => {
    app.db('files')
      .select('id', 'filename')
      .then(files => res.json(files))
      .catch(err => res.status(400).send(err))
  }

  const getFileById = (req, res) => {
    const fileId = req.params.id

    app.db('files')
      .select('id', 'filename')
      .where({ id: fileId })
      .first()
      .then(file => {
        //res.json(file)
        getFile((req, res)) // stream file to frontend
      })
      .catch(err => res.status(400).send(err))
  }

  const getFileByDocumentId = (req, res) => {
    const documentId = req.params.id

    app.db('files')
      .select('id', 'filename')
      .where({ documentId: documentId })
      .first()
      .then(file => {
        //res.json(file)
        getFile((req, res)) // stream file to frontend
      })
      .catch(err => res.status(400).send(err))
  }

  return { save, remove, get, getFileById, getFileByDocumentId }
}