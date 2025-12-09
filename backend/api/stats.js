module.exports = (app) => {
  const getStats = async (req, res) => {
    const stats = {
      users: 0,
      houses: 0,
      doctypes: 0,
      documents: 0,
      rentContracts: 0,
    };

    await app
      .db("users")
      .select("id")
      .then((res) => (stats.users = res.length))
      .catch((err) => console.log("Error loading user stats: ", err));

    await app
      .db("houses")
      .select("id")
      .then((res) => (stats.houses = res.length))
      .catch((err) => console.log("Error loading user stats: ", err));

    await app
      .db("doctypes")
      .select("id")
      .then((res) => (stats.doctypes = res.length))
      .catch((err) => console.log("Error loading user stats: ", err));

    await app
      .db("documents")
      .select("id")
      .then((res) => (stats.documents = res.length))
      .catch((err) => console.log("Error loading user stats: ", err));


    await app
      .db("rentcontracts")
      .select("id")
      .then((res) => (stats.rentContracts = res.length))
      .catch((err) => console.log("Error loading user stats: ", err));

      
      res.json(stats)
  };

  const getStatsByUserId = async (req, res) => {};

  return { getStats, getStatsByUserId };
};
