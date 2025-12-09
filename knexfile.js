const {db} = require('./.env')

module.exports = {
  client: 'sqlite3',
    connection: db,
    pool : {
      min: 2,
      max: 10
    },
    migrations: {
      tableName: 'knex_migrations'
    }
};
