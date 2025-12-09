/*
Function to log events in the LOG table in the database and print to the console server side
*/

module.exports = app => {

  const logEvent = async (event) => {
    let newEvent = {
      date: new Date().toLocaleString(),
      event: event
    }


    app.db('log')
      .insert(newEvent)
      .then(_ => console.log("LOG | " + newEvent.date + " | " + newEvent.event))
      .catch(err => {
        console.log("LOG | " + newEvent.date + " | " + newEvent.event)
        console.log("LOG | Error inserting in database: " + err)
      })




  }
  return { logEvent }
}