import './Lists.css'

import axios from 'axios'
import { baseApiUrl } from '../../../global'
import { useEffect, useState } from "react";
import { Link, useParams } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// react bootstrap
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import RentContractsEdit from '../edit/RentContractsEdit';
import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";


function RentContractsList(props) {
  const params = useParams()

  const [rentContracts, setRentContracts] = useState([])
  const [allRentContracts, setAllRentContracts] = useState([])
  const [houses, setHouses] = useState([])
  const [users, setUsers] = useState([])
  const [editMode, setEditMode] = useState(false)
  const [filter, setFilter] = useState({ search: '' })


  useEffect(() => {
    loadUsers()
    loadHouses()
    loadRentContracts()
  }, [])

  useEffect(() => {
    applyFilter()
  }, [filter.search, allRentContracts, houses, users])

  useEffect(() => {
    if (props.search == 'house' && users.length > 0 && houses.length > 0 && allRentContracts.length > 0) {
      const searchValue = showHouse(params.id)
      setFilter({ search: searchValue })
    }
  }, [props.search, houses, users, allRentContracts])

  function applyFilter() {
    const search = filter.search.trim().toLowerCase()

    if (!search) {
      setRentContracts(allRentContracts)
      return
    }

    const lower = filter.search.toLowerCase()

    const filtered = allRentContracts.filter(r =>
      r.name.toLowerCase().includes(lower) ||
      r.start_date.includes(lower) ||
      r.end_date.includes(lower) ||
      showHouse(r.houseId).toLowerCase().includes(lower) ||
      showUser(r.ownerId).toLowerCase().includes(lower) ||
      showUser(r.tenantId).toLowerCase().includes(lower)
    )

    setRentContracts(filtered)

  }

  function handleFilter(e) {
    const { name, value } = e.target;
    setFilter((prevFilter) => ({
      ...prevFilter,
      [name]: value,
    }));
  }

  function resetFilter() {
    loadRentContracts()
    setFilter({ search: '' })
  }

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

  async function loadRentContracts() {
    await axios.get(`${baseApiUrl}/rentContracts`)
      .then(res => {
        setRentContracts(res.data)
        setAllRentContracts(res.data)
      })
      .catch(err => notify(`Error loading rent contracts: ${err.response?.data}`, 'error'))
  }

  function handleEditMode() {
    if (editMode) loadRentContracts()
    setEditMode(!editMode)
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
    <ToastContainer autoClose={2000} />
    <Button onClick={handleEditMode}>{editMode ? "Go Back" : "New Rent Contract"}</Button>
    <hr />

    {editMode ?
      (<RentContractsEdit newOrUpdate="new" users={users} houses={houses} cb={loadRentContracts} />)
      :
      (<>
        <Form>
          <Row>
            <Col>
              <Form.Group>
                <Form.Control
                  type="text"
                  placeholder='Type to search...'
                  value={filter.search}
                  onChange={handleFilter}
                  name="search"
                />
              </Form.Group>
            </Col>
            <Col>
              <Button className="action-button" onClick={resetFilter}>Clear Filter</Button>
            </Col>
          </Row>
        </Form>
        <hr />
        <Table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Active</th>
              <th>House</th>
              <th>Owner</th>
              <th>Tenant</th>
              <th>Value</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {rentContracts.map(rentcontract => (
              <tr key={rentcontract.id}>
                <td>{rentcontract.id}</td>
                <td>{rentcontract.name}</td>
                <td>{rentcontract.start_date}</td>
                <td>{rentcontract.end_date}</td>
                <td>{rentcontract.active ? (
                  <i className="fa fa-check"></i>
                ) : (
                  <i className="fa fa-times"></i>
                )}</td>
                <td>{showHouse(rentcontract.houseId)}</td>
                <td>{showUser(rentcontract.ownerId)}</td>
                <td>{showUser(rentcontract.tenantId)}</td>
                <td>{rentcontract.value}</td>
                <td>
                  <Link to={`/rentcontracts/${rentcontract.id}`}>
                    <Button>
                      <i className='fa fa-search'></i>
                    </Button>
                  </Link></td>

              </tr>
            ))}
          </tbody>
        </Table>
      </>
      )}


  </>)
}

export default RentContractsList