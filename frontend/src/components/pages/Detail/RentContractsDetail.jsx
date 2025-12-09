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
import RentContractsEdit from '../edit/RentContractsEdit';

function RentContractsDetail() {
  const params = useParams()

  const [rentcontract,setRentContract] = useState({})
  const [fileUrl,setFileUrl] = useState('')
  const [houses,setHouses] = useState([])
  const [users,setUsers] = useState([])

  useEffect(() => {
    loadUsers()
    loadHouses()
    loadRentContract()
  }, [])

    async function loadUsers() {
    await axios.get(`${baseApiUrl}/users`)
      .then(res => setUsers(res.data))
      .catch(err => notify(`Error loading users: ${err.response?.data}`, 'error'))
  }

  async function loadHouses() {
    await axios.get(`${baseApiUrl}/houses`)
      .then(res => setHouses(res.data))
      .catch(err => notify(`Error loading documents: ${err.response?.data}`, 'error'))
  }

  async function loadRentContract() {
    await axios.get(`${baseApiUrl}/rentContracts/${params.id}`)
      .then(res => {setRentContract(res.data)})
      .catch(err => notify(`Error loading rent contracts: ${err.response?.data}`, 'error'))
  }

  async function loadFile() {

  }
  

  function notify(msg, type = 'success') {
    if (type == 'error') {
      toast.error(msg)
    } else {
      toast.success(msg)
    }
  }

  function showHouse(houseId) {
    for (let i = 0; i < houses.length; i++) {
      if (houses[i].id == houseId) return houses[i].address
    }
  }

  function showUser(userId) {
    for (let i = 0; i < users.length; i++) {
      if (users[i].id == userId) return users[i].name
    }
  }

  return (<>
    {rentcontract ? (<RentContractsEdit newOrUpdate='update' rentcontract={rentcontract} houses={houses} users={users} cb={loadRentContract}/>) : (<></>)}
  
    <Table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Renewable</th>
              <th>Active</th>
              <th>House</th>
              <th>Owner</th>
              <th>Tenant</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
              <tr key={rentcontract.id}>
                <td>{rentcontract.id}</td>
                <td>{rentcontract.name}</td>
                <td>{rentcontract.start_date}</td>
                <td>{rentcontract.end_date}</td>
                <td>{rentcontract.renewable ? (
                  <i className="fa fa-check"></i>
                ) : (
                  <i className="fa fa-times"></i>
                )}</td>
                <td>{rentcontract.active ? (
                  <i className="fa fa-check"></i>
                ) : (
                  <i className="fa fa-times"></i>
                )}</td>
                <td>{showHouse(rentcontract.houseId)}</td>
                <td>{showUser(rentcontract.ownerId)}</td>
                <td>{showUser(rentcontract.tenantId)}</td>
                <td>{rentcontract.value}</td>
              </tr>
          </tbody>
        </Table>
        <hr />
    {rentcontract.fileId ? (<h6>file loaded</h6>) : (<h6>No file to show</h6>)}

  </>)
}

export default RentContractsDetail