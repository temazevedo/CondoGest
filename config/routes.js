module.exports = app => {

  app.route('/users')
    .post(app.api.users.save)
    .get(app.api.users.get)

  app.route('/users/:id')
  .put(app.api.users.save)
  .get(app.api.users.getUserById)
  .delete(app.api.users.remove)
  
  app.route('/users/:id/info')
    .get(app.api.users.getUserInfo)
  
  app.route('/users/:id/houses')
    .get(app.api.houses.getHousesByUser)
  // --------------------------------------------


  app.route('/companies')
    .post(app.api.companies.save)
    .get(app.api.companies.get)

  app.route('/companies/:id')
    .put(app.api.companies.save)
    .get(app.api.companies.getCompanyById)
    .delete(app.api.companies.remove)

    
  // --------------------------------------------
  app.route('/doctypes')
    .post(app.api.doctypes.save)
    .get(app.api.doctypes.get)

  app.route('/doctypes/:id')
    .put(app.api.doctypes.save)
    .get(app.api.doctypes.getDocTypeById)
    .delete(app.api.doctypes.remove)

    
  // --------------------------------------------
  app.route('/houses')
    .post(app.api.houses.save)
    .get(app.api.houses.get)

  app.route('/houses/:id')
    .put(app.api.houses.save)
    .get(app.api.houses.getHouseById)
    .delete(app.api.houses.remove)

  app.route('/houses/:id/info')
    .get(app.api.houses.getHouseInfo)
  
  // --------------------------------------------    
  app.route('/documents')
    .post(app.api.documents.save)
    .get(app.api.documents.get)

  app.route('/documents/:id')
    .put(app.api.documents.save)
    .get(app.api.documents.getDocumentById)
    .delete(app.api.documents.remove)
  
  // -------------------------------------------- 
  app.route('/rentContracts')
    .post(app.api.rentcontracts.save)
    .get(app.api.rentcontracts.get)

  app.route('/rentContracts/:id')
    .put(app.api.rentcontracts.save)
    .get(app.api.rentcontracts.getRentContractById)
    .delete(app.api.rentcontracts.remove)

  // -------------------------------------------- 

  app.route('/files')
  .post(app.api.files.save)
  //.get(get info from DB)
  
  app.route('/files/:id')
  .get(app.api.files.getFileById)
  
  app.route('/loadFile/:filename')
  .get(app.api.files.getFile)
  
  app.route('/upload')
    .get(app.api.files.getUploadedFiles)
    .post(app.api.files.uploadFile)

  app.route('/upload/:filename')
    .put(app.api.files.updateFile)
    .delete(app.api.files.deleteFile)

  
  app.route('/stats')
    .get(app.api.stats.getStats)
  
  app.route('/stats/:id')
    .get(app.api.stats.getStatsByUserId)

}