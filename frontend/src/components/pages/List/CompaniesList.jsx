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
import CompaniesEdit from '../edit/CompaniesEdit';



function CompaniesList() {
  const params = useParams()

  const [companies, setCompanies] = useState([])
  const [allCompanies, setAllCompanies] = useState([])
  const [editMode, setEditMode] = useState(false)
  const [filter, setFilter] = useState({ search: '' })

  useEffect(() => {
    loadCompanies()
  }, [])

  useEffect(() => {
    applyFilter()
  }, [filter.search, allCompanies])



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
      setCompanies(allCompanies)
      return
    }

    const lower = filter.search.toLocaleLowerCase()

    const filtered = allCompanies.filter(c =>
      c.address.toLowerCase().includes(search) ||
      c.name?.toLowerCase().includes(search) ||
      c.email?.toLowerCase().includes(search) ||
      c.phone_one?.toLowerCase().includes(search) ||
      c.phone_two?.toLowerCase().includes(search) ||
      c.nif?.toLowerCase().includes(search)
    )

    setCompanies(filtered);
  }

  function resetFilter() {
    loadCompanies()
    setFilter({ search: '' })
  }


  function handleEditMode() {
    if (editMode) loadCompanies()
    setEditMode(!editMode)
  }

  async function loadCompanies() {
    await axios.get(`${baseApiUrl}/companies`)
      .then(res => {
        setAllCompanies(res.data)
        setCompanies(res.data)
      })
      .catch(err => notify(`Error loading companies: ${err.response?.data}`, 'error'))
  }





  return (<>
    <ToastContainer autoClose={2000} />
    <Button className='action-button' onClick={handleEditMode}>{editMode ? "Go Back" : "New Company"}</Button>
    <hr />

    {editMode ?
      (<CompaniesEdit newOrUpdate='new' />)
      :
      (<>
        <Form>
          <Row>
            <Col>
              <Form.Group>
                <Form.Control
                  type="text"
                  placeholder="Type to search..."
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
              <th>Name</th>
              <th>Email</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {companies.map(company => (
              <tr key={company.id}>
                <td>{company.id}</td>
                <td>{company.name}</td>
                <td>{company.email}</td>
                <td>
                  <Link to={`/companies/${company.id}`}>
                    <Button>
                      <i className='fa fa-search'></i>
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>



      </>)}

  </>)
}

export default CompaniesList