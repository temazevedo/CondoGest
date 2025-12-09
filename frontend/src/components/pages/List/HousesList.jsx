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
import Form from 'react-bootstrap/Form'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'


// components
import HousesEdit from '../edit/HousesEdit'

function HousesList(props) {
  const params = useParams()

  const [houses, setHouses] = useState([])
  const [allHouses, setAllHouses] = useState([])
  const [users, setUsers] = useState([])
  const [companies, setCompanies] = useState([])
  const [editMode, setEditMode] = useState(false)
  const [filter, setFilter] = useState({ search: '' })


  useEffect(() => {
    loadOwners()
    loadCompanies()
    loadHouses()
  }, [])

  useEffect(() => {
    applyFilter()
  }, [filter.search, allHouses, users, companies])


  useEffect(() => {
    if (props.search == 'user' && users.length > 0 && allHouses.length > 0) {
      const searchValue = showOwner(params.id) || ''
      setFilter({ search: searchValue })
    }
  }, [props.search, users, params.id, allHouses])


  function notify(msg, type = 'success') {
    if (type == 'error') {
      toast.error(msg)
    } else {
      toast.success(msg)
    }
  }

  function handleFilter(e) {
    const { name, value } = e.target
    setFilter(prevFilter => ({
      ...prevFilter,
      [name]: value
    }))
  }

  function applyFilter() {
    const search = filter.search.trim().toLowerCase()

    if (!search) {
      setHouses(allHouses)
      return
    }

    const lower = filter.search.toLocaleLowerCase()

    const filtered = allHouses.filter(h =>
      h.address.toLowerCase().includes(search) ||
      showOwner(h.owner)?.toLowerCase().includes(search) ||
      showCompany(h.company)?.toLowerCase().includes(search)
    )

    setHouses(filtered);
  }



  function resetFilter() {
    loadHouses()
    setFilter({ search: '' })
  }


  function handleEditMode() {
    if (editMode) loadHouses()
    setEditMode(!editMode)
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

  async function loadHouses() {
    await axios.get(`${baseApiUrl}/houses`)
      .then(res => {
        setAllHouses(res.data)
        setHouses(res.data)
      })
      .catch(err => notify(`Error loading houses: ${err.response.data}`, 'error'))
  }

  async function loadOwners() { // get all user to show correct owner
    await axios.get(`${baseApiUrl}/users`)
      .then(res => setUsers(res.data))
      .catch(err => notify(`Error loading owners: ${err.response.data}`, 'error'))
  }

  async function loadCompanies() {
    await axios.get(`${baseApiUrl}/companies`)
      .then(res => setCompanies(res.data))
      .catch(err => notify(`Error loading companies: ${err.response.data}`, 'error'))
  }

  return (<>
    <ToastContainer autoClose={2000} />
    <Button className='action-button' onClick={handleEditMode}>{editMode ? "Go Back" : "New House"}</Button>
    <hr />

    {editMode ?
      (<HousesEdit newOrUpdate="new" owners={users} companies={companies} />)
      :
      (<>
        <Form>
          <Row>
            <Col>
              <Form.Group>
                <Form.Control
                  type="text"
                  placeholder="Type to search by Address, Owner or Company"
                  value={filter.search}
                  onChange={handleFilter}
                  name="search"

                />
              </Form.Group>
            </Col>
            <Col>
              <Button className='action-button' onClick={resetFilter}>Clear filter</Button>
            </Col>
          </Row>
        </Form>
        <hr />

        <Table>
          <thead>
            <tr>
              <th>#</th>
              <th>Address</th>
              <th>City</th>
              <th>Owner</th>
              <th>Company</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {houses.map(house => (
              <tr key={house.id}>
                <td>{house.id}</td>
                <td>{house.address}</td>
                <td>{house.city}</td>
                <td>{showOwner(house.owner)}</td>
                <td>{showCompany(house.company)}</td>
                <td>
                  <Link to={`/houses/${house.id}`}>
                    <Button>
                      <i className='fa fa-search'></i>
                    </Button>
                  </Link>
                </td>
              </tr>

            ))
            }
          </tbody>
        </Table>
      </>
      )
    }


  </>)
}

export default HousesList