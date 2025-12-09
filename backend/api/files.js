/*
this module will handle files upload / update / remove and stream to the frontend
and manage the insert into the DB
all in one file, instead two separate files as before
*/


module.exports = (app) => {
  // file handling - upload / update / remove / stream

  const { logEvent } = app.api.log;
  const { existsOrError, notExistsOrError, equalsOrError } = app.api.validations;

  const fs = require("fs");
  const path = require("path");
  const multer = require("multer");

  // config
  UPLOAD_DIR = path.join(__dirname, "../uploadedFiles");
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });

  // multer setup for file storage
  const storage = multer.diskStorage({
    destination: (req, res, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => {
      cb(null, file.originalname)
    },
  });

  const upload = multer({ storage }).single("file");

  //--------------------------------------------------
  const getUploadedFiles = (req, res) => {
    const files = fs.readdirSync(UPLOAD_DIR).map(name => ({
      name,
      path: `/uploadedFiles/${encodeURIComponent(name)}`
    }))

    res.json(files)
  }

  const uploadFile = (req, res) => {
    upload(req, res, (err) => {
      if (err) return res.status(500).send("Upload error: ", err);

      if (!req.file) return res.status(400).send("No file uploaded");
    });
  };

  // error replacing the file
  const updateFile = (req, res) => {
    //console.log("file upload");
    upload(req, res, (err) => {
      if (err) return res.status(500).send("Upload error")

      const filename = req.params.filename;
      const filePath = path.join(UPLOAD_DIR, filename);

      if (!req.file) return res.status(400).send("No file uploaded");

      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

      // move uploaded temporary file to original name
      fs.renameSync(req.file.path, filePath);

      logEvent(`Updated file: ${filename}`);



      return res.status(204).send();
    });
  };

  const deleteFile = (req, res) => {
    const filename = req.params.filename;
    const filePath = path.join(UPLOAD_DIR, filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).send("File not found.");
    }

    fs.unlinkSync(filePath);
    logEvent(`File deleted: ${filename}`);

    deleteFilenamesInDB(filename)

    res.status(204).send()
  };

  const getFile = (req, res) => {
    const filename = req.params.filename;
    const filePath = path.join(UPLOAD_DIR, filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).send("File not found");
    }

    const mimeType = getMimeType(filename);
    res.setHeader("Content-Type", mimeType);
    res.setHeader("Content-Disposition", `inline; filename=${filename}`);

    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
  };

  function getMimeType(filename) {
    const ext = path.extname(filename).toLowerCase();

    switch (ext) {
      case ".pdf":
        return "application/pdf";

      case ".jpg":
      case ".jpeg":
        return "image/jpeg";

      case ".png":
        return "image/png";

      case ".txt":
        return "text/plain";

      default:
        return "application/octet-stream";
    }
  }

  //---------------------------------------------------------
  // I/O functions DB - file

  const save = async (req, res) => {
    const filename = { ...req.body };

    try {
      await app
        .db("files")
        .returning("id")
        .insert(filename)
        .then((id) => {
          logEvent(`File saved : ${id[0].id} - ${req.body.filename}`);
          res.json(id[0].id);
        })
        .catch((err) => console.log(err));
    } catch (err) {
      console.log(err);
    }
  };


  const getFileById = async (req, res) => {
    await app.db('files')
      .select('filename')
      .where({ id: req.params.id })
      .first()
      .then(name => res.json(name))
      .catch(err => res.status(500).send(`Error finding file: ${err}`))
  };


  // the following functions are to make changes in the DB 
  // when the file managment page updates or removes some files

  const updateFilenamesInDB = async (oldFilename, newFilename) => {
    console.log('update filenames in db')

    const rowsUpdated = await app.db('files')
      .update({filename: newFilename})
      .where({filename: oldFilename})

    



  }

  const deleteFilenamesInDB = async (filename) => {

    try {
      const fileIdFromDb = await app.db('files')
        .select('id')
        .where({filename: filename})
        .then(info = fileIdFromDb = info)

      await app.db('documents')
        .where({id: fileIdFromDb})
        .update({fileId: null})

      const rowsDeleted = await app.db('files')
        .where({ filename: filename })
        .del()
  
      existsOrError(rowsDeleted, "File does not exist in Db")

    } catch (err) {
      console.error("Error deleting file in DB: " + err)
    }
  }






  return { save, getUploadedFiles, uploadFile, getFileById, getFile, updateFile, deleteFile };
};
