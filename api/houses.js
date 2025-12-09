module.exports = (app) => {
  const { existsOrError, notExistsOrError, equalsOrError } =
    app.api.validations;
  const { logEvent } = app.api.log;

  const save = async (req, res) => {
    const house = { ...req.body };

    if (req.params.id) house.id = req.params.id;

    try {
      existsOrError(house.address, "Address missing...");
      existsOrError(house.owner, "Owner missing...");

      const housefromDb = await app
        .db("houses")
        .where({ address: house.address })
        .first();

      if (!house.id) {
        notExistsOrError(housefromDb, "House already exists.");
      }
    } catch (msg) {
      return res.status(400).send(msg);
    }

    if (house.id) {
      app
        .db("houses")
        .update(house)
        .where({ id: house.id })
        .then((_) => {
          logEvent(`House updated: ${house.id} - ${house.address}`);
          res.status(204).send();
        })
        .catch((err) => res.status(500).send(err));
    } else {
      app
        .db("houses")
        .insert(house)
        .then((_) => {
          logEvent(`New house: ${house.address}`);
          res.status(204).send();
        })
        .catch((err) => res.status(500).send(err));
    }
  };

  const remove = async (req, res) => {
    const houseId = req.params.id;
    let house;

    try {
      await app
        .db("houses")
        .select("id", "address")
        .where({ id: houseId })
        .first()
        .then((info) => (house = info))
        .catch((err) => console.log(err));

      // check for rent contract
      const rentContracts = await app
        .db("rentcontracts")
        .where({ houseId: houseId })
        .first();
      notExistsOrError(rentContracts, "Rent Contract exist.");

      const documents = await app
        .db("documents")
        .where({ houseId: houseId })
        .first();
      notExistsOrError(documents, "Documents exist.");

      const rowsDeleted = await app.db("houses").where({ id: houseId }).del();
      existsOrError(rowsDeleted, "House does not exist.");

      logEvent(`House deleted: ${house.id} - ${house.address}`);

      res.status(204).send();
    } catch (msg) {
      res.status(400).send(msg);
    }
  };

  const get = (req, res) => {
    app
      .db("houses")
      .select(
        "id",
        "address",
        "postalCode",
        "city",
        "description",
        "owner",
        "company"
      )
      .then((houses) => res.json(houses))
      .catch((err) => res.status(500).send(err));
  };

  const getHouseById = (req, res) => {
    const houseId = req.params.id;

    app
      .db("houses")
      .select(
        "id",
        "address",
        "postalCode",
        "city",
        "description",
        "owner",
        "company"
      )
      .where({ id: houseId })
      .first()
      .then((house) => res.json(house))
      .catch((err) => res.status(500).send(err));
  };


  //---------------------------------------------------------------
  // aggregator functions
  //---------------------------------------------------------------
  const getHousesByUser = (req,res) => {
    const userId = req.params.id

    app
      .db("houses")
      .select(
        "id",
        "address",
        "postalCode",
        "city",
        "description",
        "owner",
        "company"
      )
      .where({owner: userId})
      .then((houses) => res.json(houses))
      .catch((err) => res.status(500).send(err));
    
  }

  const getHouseInfo = async (req,res) => {
    const houseId = req.params.id
    let documents = []
    let rentContracts = []


    await app.db('documents')
      .select('id')
      .where({houseId: houseId})
      .then(docs => documents = docs)
      .catch(err => res.status(500).send(err))

    await app.db('rentcontracts')
      .select('id')
      .where({houseId : houseId})
      .then(rc => rentContracts = rc)
      .catch(err => res.status(500).send(err))

    res.send({documents: documents.length, rentContracts: rentContracts.length})
  }
  

  return { save, get, remove, getHouseById, getHousesByUser, getHouseInfo, getHousesByUser };
};
