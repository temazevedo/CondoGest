import { useState } from "react";
import PageTitle from "../templates/PageTitle";
import { useEffect } from "react";
import { baseApiUrl } from "../../global";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";


function Home() {

  const [dataLoaded, setDataLoaded] = useState(false)
  const [stats, setStats] = useState({});

  useEffect(() => {
    loadStats()
  }, []);

  async function loadStats() {
    await axios.get(`${baseApiUrl}/stats`)
      .then(res => {
        setStats({...res.data})
        setDataLoaded(true)
      })
      .catch(err => notify(`Error loading stats: ${err.response?.data}`));
  }

  function notify(msg, type = "success") {
    if (type == "error") {
      toast.error(msg);
    } else {
      toast.success(msg);
    }
  }

  return (
    <>
    <ToastContainer autoClose={2000} />
      <div className="home">
        <PageTitle icon="fa fa-smile-o" main="Welcome <Username>" />
        {dataLoaded && (<>
          <p>Users: {stats.users}</p>
          <p>houses: {stats.houses}</p>
          <p>doctypes: {stats.doctypes}</p>
          <p>documents: {stats.documents}</p>
          <p>rentContracts: {stats.rentContracts}</p>
        
        </>

        )}
        
      </div>
    </>
  );
}

export default Home;
