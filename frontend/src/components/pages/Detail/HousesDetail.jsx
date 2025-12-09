
import './Details.css'
import axios from "axios";
import { baseApiUrl } from '../../../global'
import { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link, useParams } from 'react-router';

// react-bootstrap
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

import HousesEdit from '../edit/HousesEdit';

function HousesDetail() {
  const params = useParams()

  const [house, setHouse] = useState({})
  const [houseInfo, setHouseInfo] = useState([])
  const [users, setUsers] = useState({})
  const [companies, setCompanies] = useState({})

  useEffect(() => {
    loadSingleHouse()

    //loadSingleHouseInfo()
  }, [])

  useEffect(() => {
    loadUsers()
    loadCompanies()
    loadSingleHouse()
    loadSingleHouseInfo()
  }, [])

  function notify(msg, type = 'success') {
    if (type == 'error') {
      toast.error(msg)
    } else {
      toast.success(msg)
    }
  }

  async function loadSingleHouse() {
    await axios.get(`${baseApiUrl}/houses/${params.id}`)
      .then(res => setHouse(res.data))
      .catch(err => notify(`Error loading house: ${err.response?.data}`, 'error'))
  }

  async function loadSingleHouseInfo() {
    await axios.get(`${baseApiUrl}/houses/${params.id}/info`)
      .then(res => setHouseInfo(res.data))
      .catch(err => notify(`Error loading house info: ${err.response?.data}`, 'error'))
  }

  async function loadUsers() {
    await axios.get(`${baseApiUrl}/users`)
      .then(res => setUsers(res.data))
      .catch(err => notify(`Error loading users: ${err.response?.data}`, 'error'))
  }

  async function loadCompanies() {
    await axios.get(`${baseApiUrl}/companies`)
      .then(res => setCompanies(res.data))
      .catch(err => notify(`Error loading companies: ${err.response?.data}`, 'error'))
  }

  
  function showOwner(ownerId) {
    for (let i = 0; i < users.length; i++) {
      if (users[i].id == ownerId) return users[i].name
    }
  }

  function showCompany(companyId) {
    for (let i = 0; i < companies.length; i++) {
      if (companies[i].id == companyId) return companies[i].name
    }
  }


  return (<>
    {house ? (<HousesEdit mode="update" owners = {users} companies = {companies} house={house} cb={loadSingleHouse} />) : (<></>)}

    <Table>
      <thead>
        <tr>
          <th>#</th>
          <th>Address</th>
          <th>Postal Code</th>
          <th>City</th>
          <th>Owner</th>
          <th>Company</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr key={house.id}>
          <td>{house.id}</td>
          <td>{house.address}</td>
          <td>{house.postalCode}</td>
          <td>{house.city}</td>
          <td>{showOwner(house.owner)}</td>
          <td>{showCompany(house.company)}</td>
          <td>{house.description}</td>

        </tr>
      </tbody>
    </Table>
    <Table>
      <thead>
        <tr>
          <td>Documents</td>
          <td>Rent Contacts</td>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <Link to={`/houses/${params.id}/documents`}>
              <Button>
                {houseInfo.documents}
              </Button>
            </Link>
          </td>
          <td>
            <Link to={`/houses/${params.id}/rentcontracts`}>
              <Button>
                {houseInfo.rentContracts}
              </Button>
            </Link>
          </td>
        </tr>
      </tbody>
    </Table>
  </>)
}

export default HousesDetail