/* components that show the users list */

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

// components
import UserEdit from '../edit/UserEdit';

function UsersDetail() {
  const params = useParams()

  const [user, setUser] = useState({});
  const [userInfo, setUserInfo] = useState([])

  useEffect(() => {
    loadSingleUser()
    loadSingleUserInfo()
  }, [])


  // --- FUNCTIONS ---
  // notifications
  function notify(msg, type = 'success') {
    if (type == 'error') {
      toast.error(msg)
    } else {
      toast.success(msg)
    }
  }

  // load all users from backend
  async function loadSingleUser() {
    await axios.get(`${baseApiUrl}/users/${params.id}`)
      .then(res => setUser(res.data))
      .catch(() => notify('Error loading user.', 'error'))
  }

  // load stats info from user (how many houses, documents and rentcontracts)
  async function loadSingleUserInfo() {
    await axios.get(`${baseApiUrl}/users/${params.id}/info`)
      .then(res => {setUserInfo(res.data)})
      .catch(err => notify(err.response.data, 'error'))
  }

  // ----------------------------------------------------------------------------
  // HTML
  // ----------------------------------------------------------------------------

  return (
    <>
      {user ? (<UserEdit mode="update" user={user} cb={loadSingleUser} />) : (<></>)}

      <Table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>NIF</th>
            <th>Landlord</th>
            <th>Tenant</th>
          </tr>
        </thead>
        <tbody>
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.phone}</td>
            <td>{user.nif}</td>
            <td>{user.landlord ? (
              <i className="fa fa-check"></i>
            ) : (
              <i className="fa fa-times"></i>
            )}</td>
            <td>{user.tenant ? (
              <i className="fa fa-check"></i>
            ) : (
              <i className="fa fa-times"></i>
            )}</td>
          </tr>
        </tbody>
      </Table>

      <Table>
      <thead>
        <tr>
          <th>Houses</th>
          <th>Documents</th>
          <th>Rent Contracts</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <Link to={`/users/${user.id}/houses`}>
              <Button>
                {userInfo.houses}
              </Button>
            </Link>
          </td>
          <td>
              <Button disabled>
                {userInfo.documents}
              </Button>
          </td>
          <td>
              <Button disabled>
                {userInfo.rentcontracts}
              </Button>
          </td>
        </tr>
      </tbody>
    </Table>
    </>)
}

export default UsersDetail