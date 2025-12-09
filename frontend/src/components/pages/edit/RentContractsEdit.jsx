import './Edit.css'

import axios from "axios";
import { baseApiUrl } from '../../../global'
import { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useParams } from 'react-router';
import { useNavigate } from "react-router";

// react-bootstrap
import Button from "react-bootstrap/Button";
import Form from 'react-bootstrap/Form'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'


function RentContractsEdit(props) {
  const params = useParams()
  const navigate = useNavigate()

  const emptyRentContract = {
    id: '',
    name: '',
    start_date: '',
    end_date: '',
    renewable: 1,
    houseId: '',
    ownerId: '',
    tenantId: '',
    active: 1,
    value: '',
    fileId: ''
  }

  const [rentcontract, setRentontract] = useState({})
  const [mode, setMode] = useState('')
  const [edit, setEdit] = useState(false)

  useEffect(() => {
    if (props.newOrUpdate == 'update') {
      setRentontract({ ...props.rentcontract })
      setMode('update')
    } else {
      setRentontract({ ...emptyRentContract })
      setMode('new')
      setEdit(true)
    }
  }, [props.newOrUpdate, props.rentcontract, props.houses, props.users])

  function notify(msg, type = 'success') {
    if (type == 'error') {
      toast.error(msg)
    } else {
      toast.success(msg)
    }
  }

  // handles changes in the form
  function handleChange(e) {
    const { name, value } = e.target
    setRentontract(prevRentContract => ({
      ...prevRentContract,
      [name]: value
    }))
  }

  function changeEditMode() {
    setEdit(!edit)
  }

  async function save() {
    //temporary
    delete rentcontract.file

    if (!params.id) delete rentcontract.id

    const method = params.id ? 'put' : 'post'
    const id = params.id ? `/${params.id}` : ''

    await axios[method](`${baseApiUrl}/rentContracts${id}`, rentcontract)
      .then(() => {
        setEdit(false)
        notify('Rent Contract saved with success')
        if (mode == 'update') props.cb()
      })
      .catch(err => notify(err.response?.data, 'error'))

  }

  async function remove() {
    const id = params.id

    await axios.delete(`${baseApiUrl}/rentContracts/${id}`)
      .then(() => {
        reset()
        notify(`Rent Contract deleted with success, redirecting...`)
        setTimeout(() => {
          navigate('/rentcontracts')
        }, 2000)
      })
      .catch(err => notify(err.response?.data, 'error'))

  }

  async function uploadFile() {
    console.log('file uploaded')


  }

  function reset() {
    setMode(props.newOrUpdate)
    setEdit(false)
  }




  return (<>
    <ToastContainer autoClose={2000} />
    {!edit ?
      (<>
        <Button className="action-button" variant="primary" onClick={changeEditMode}>
          Edit
        </Button>
      </>)
      :
      (<>
        {mode == 'update' ?
          (
            <Button className="action-button" variant="primary" onClick={reset}>
              Go Back
            </Button>)
          :
          (<></>)
        }
        {mode == 'new' ?
          (
            <Button className="action-button" variant="primary" onClick={save}>
              Save
            </Button>
          )
          :
          (<Button className="action-button" variant="primary" onClick={save}>
            Update
          </Button>)
        }

        {
          mode == 'update' ? (
            <Button className="action-button" variant="danger" onClick={remove}>
              Remove
            </Button>
          ) : (<></>)
        }
      </>
      )
    }
    <hr />

    {edit && <>
      <Form>
        <Row>
          <Col>
          <Form.Group>
            <Form.Label>Name</Form.Label>
            <Form.Control 
              type='text'
              placeholder='Name'
              required
              value={rentcontract.name}
              onChange={handleChange}
              name='name'
            />
          </Form.Group>
          </Col>
          <Col>
          <Form.Group>
            <Form.Label>Start Date</Form.Label>
            <Form.Control 
              type='date'
              placeholder='Start Date'
              required
              value={rentcontract.start_date}
              onChange={handleChange}
              name='start_date'            
            />
          </Form.Group>
          </Col>
          <Col>
          <Form.Group>
            <Form.Label>End date</Form.Label>
            <Form.Control 
              type='date'
              placeholder='End Date'
              value={rentcontract.end_date}
              onChange={handleChange}
              name='end_date'            
            />
          </Form.Group>
          </Col>
          <Col>
          <Form.Group>
            <Form.Label>Renewable</Form.Label>
            <Form.Select
              onChange={handleChange}
              value={rentcontract.renewable}
              name='renewable'
            >
              <option>Open this select menu</option>
              <option key={1} value={1}>Yes</option>
              <option key={0} value={0}>No</option>
            </Form.Select>
          </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
          <Form.Group>
            <Form.Label>House</Form.Label>
            <Form.Select
              onChange={handleChange}
              value={rentcontract.houseId}
              name='houseId'
            >
              <option>Open this select menu</option>
              {props.houses.map((house) => (
                  <option key={house.id} value={house.id}>
                    {house.address}
                  </option>
                ))}
            </Form.Select>
          </Form.Group>
          </Col>
          <Col>
          <Form.Group>
            <Form.Label>Owner</Form.Label>
            <Form.Select
              onChange={handleChange}
              value={rentcontract.ownerId}
              name='ownerId'
            >
              <option>Open this select menu</option>
              {props.users.map((user) => (
                  user.landlord ? (<option key={user.id} value={user.id}>
                    {user.name}
                  </option>) : (<></>)
                ))}
            </Form.Select>
          </Form.Group>
          </Col>
          <Col>
          <Form.Group>
            <Form.Label>Tenant</Form.Label>
            <Form.Select
              onChange={handleChange}
              value={rentcontract.tenantId}
              name='tenantId'
            >
              <option>Open this select menu</option>
              {props.users.map((user) => (
                  user.tenant ? 
                  (<option key={user.id} value={user.id}>
                    {user.name}
                  </option>)
                  : (<></>)
                ))}
            </Form.Select>
          </Form.Group>
          </Col>
          <Col>
          <Form.Group>
            <Form.Label>Active</Form.Label>
            <Form.Select
              onChange={handleChange}
              value={rentcontract.active}
              name='active'
            >
              <option>Open this select menu</option>
              <option key={1} value={1}>Yes</option>
              <option key={0} value={0}>No</option>
            </Form.Select>
          </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
          <Form.Group>
            <Form.Label>Value</Form.Label>
            <Form.Control 
              type='float'
              placeholder='Value'
              required
              value={rentcontract.value}
              onChange={handleChange}
              name='value'
            />
          </Form.Group>
          </Col>
          </Row>
      </Form>
      <hr />
    
    
    </>}

  </>)
}

export default RentContractsEdit