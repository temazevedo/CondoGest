// handles files to saved them in the disk
// future to connect and save them in cloud (Drive ou AWS)



module.exports = (app) => {

  const fs = require('fs')
  const path = require('path')
  const multer = require('multer')

  const { logEvent } = app.api.log



  // config
  UPLOAD_DIR = path.join(__dirname, '../uploadedFiles')
  fs.mkdirSync(UPLOAD_DIR, { recursive: true })

  // multer setup for file upload
  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => cb(null, file.originalname)
  })

  const upload = multer({ storage }).single("file")

  // list files (if necessary)
  const listFiles = (req, res) => {
    const files = fs.readdirSync(UPLOAD_DIR).map((name) => ({
      name,
      path: `/uploadedFiles/${encodeURIComponent(name)}`
    }))

    res.json(files)
  }

  // upload a file - errors
  const uploadFile = (req, res) => {
    upload(req, res, (err) => {
      if (err) return res.status(500).send("Upload error", err)

      if (!req.file) return res.status(400).send("No file uploaded")

      //res.status(204).send()
      return ok
    })
  }

  // update file
  const updateFile = (req, res) => {
    upload(req, res, (err) => {
      const filename = req.params.filename
      const filePath = path.join(UPLOAD_DIR, filename)

      if (!fs.existsSync(filePath)) {
        return res.status(404).send("File not found")
      }

      fs.unlinkSync(filePath) // delete old file
      fs.rename(req.file.path, filePath) // rename uploaded temp to original file

      logEvent(`Updated file: ${filename}`)

      res.status(204).send()
    })
  }


  // delete file
  const deleteFile = (req, res) => {
    const filename = req.params.filename
    const filePath = path.join(UPLOAD_DIR, filename)

    if (!fs.existsSync(filePath)) {
      return res.status(404).send("File not found.")
    }

    fs.unlinkSync(filePath)
    logEvent(`File deleted: ${filename}`)
    res.status(204).send()
  }

  // stream file to frontend
  const getFile = (req, res) => {
    console.log('get file function')
    console.log(req.params)
    const filename = req.params.filename
    const filePath = path.join(UPLOAD_DIR, filename)

    console.log(filename)
    console.log(filePath)

    if (!fs.existsSync(filePath)) {
      return res.status(404).send("File not found")
    }

    const mimeType = getMimeType(filename)
    res.setHeader("Content-Type", mimeType)
    res.setHeader("Content-Disposition", `inline; filename=${filename}`)

    const fileStream = fs.createReadStream(filePath)
    fileStream.pipe(res)
  }

  // helper basic mime type detection
  function getMimeType(filename) {
    const ext = path.extname(filename).toLowerCase()

    switch (ext) {
      case ".pdf":
        return "application/pdf"

      case ".jpg":
      case ".jpeg":
        return "image/jpeg"

      case ".png":
        return "image/png"

      case ".txt":
        return "text/plain"

      default:
        return "application/octet-stream"
    }
  }


  return { listFiles, uploadFile, updateFile, deleteFile, getFile }
}