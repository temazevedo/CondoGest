/* components that show the users list */

import './Lists.css'
import axios from "axios";
import { baseApiUrl } from '../../../global'
import { useEffect, useState } from "react";
import { Link } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// react-bootstrap
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

// components
import UserEdit from '../edit/UserEdit';

function UsersList() {

  const [users, setUsers] = useState([]);
  const [editMode, setEditMode] = useState(false)

  useEffect(() => {
    loadUsers()
  }, [])

  
  //change edit mode
  function handleEditMode() {
    if (editMode) loadUsers() // reload users
    setEditMode(!editMode)
  }

  // load all users from backend
  async function loadUsers() {
    await axios.get(`${baseApiUrl}/users`)
      .then(res => setUsers(res.data))
      .catch((err) => notify(`Error loading users : ${err}`, 'error'))
  }

  

  // ----------------------------------------------------------------------------
  // HTML
  // ----------------------------------------------------------------------------

  return (
    <>
     <ToastContainer autoClose={2000} />
      <Button onClick={handleEditMode}>{editMode ? "Go back" : "New User"}</Button>
      <hr />

      {editMode ?
        (<UserEdit newOrUpdate="new"/>)
        :
        <Table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Phone</th>
              <th>NIF</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.phone}</td>
                <td>{user.nif}</td>
                <td>
                  <Link to={`/users/${user.id}`}>
                    <Button>
                      <i className="fa fa-search"></i>
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      }
    </>)

}

export default UsersList