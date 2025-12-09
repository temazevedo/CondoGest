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

function HousesEdit(props) {
  const params = useParams()
  const navigate = useNavigate()

  const emptyHouse = {
    id: '',
    address: '',
    postalCode: '',
    city: '',
    description: '',
    owner: '',
    company: ''
  }

  const [mode, setMode] = useState('')
  const [house, setHouse] = useState({})
  const [edit, setEdit] = useState(false)

  useEffect(() => {

    if (props.mode === 'update') {
      setHouse({...props.house})
      setMode('update')
    } else {
      setHouse({ ...emptyHouse })
      setMode('new')
      setEdit(true)
    }
  }, [props.mode, props.house, props.owners, props.companies])


  function changeEditMode() {
    setEdit(!edit)
  }

  // notifications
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
    setHouse(prevHouse => ({
      ...prevHouse,
      [name]: value
    }))
  }

  async function save() {
    if (!params.id) delete house.id

    const method = params.id ? 'put' : 'post'
    const id = params.id ? `/${params.id}` : ''

    await axios[method](`${baseApiUrl}/houses${id}`, house)
      .then(() => {
        setEdit(false)
        notify('House saved with success')
        if (mode == 'update') props.cb()
      })
      .catch(err => notify(err.response?.data, 'error'))

  }

  async function remove() {
    const id = params.id

    await axios.delete(`${baseApiUrl}/houses/${id}`)
      .then(() => {
        reset()
        notify(`House deleted with success, redirecting...`)
        setTimeout(() => {
          navigate('/houses')
        }, 2000)
      })
      .catch(err => notify(err.response?.data, 'error'))

  }

  function reset() {
    setMode(props.mode)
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
              <Form.Label>Address</Form.Label>
              <Form.Control
                type="address"
                placeholder="Address"
                required
                value={house.address}
                onChange={handleChange}
                name="address"
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Postal Code</Form.Label>
              <Form.Control
                type="postalCode"
                placeholder="Postal Code"
                value={house.postalCode}
                onChange={handleChange}
                name="postalCode"
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>City</Form.Label>
              <Form.Control
                type="city"
                placeholder="City"
                value={house.city}
                onChange={handleChange}
                name="city"
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Group>
              <Form.Label>Owner</Form.Label>
              <Form.Select
                type="text"
                value={house.owner}
                onChange={handleChange}
                name="owner"
              >
                <option key={0}>Open this select menu</option>
                {
                  props.owners.map(user => (
                    <option key={user.id} value={user.id}>{user.name}</option>
                  ))
                }
              </Form.Select>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Company</Form.Label>
              <Form.Select
                type="text"
                value={house.company}
                onChange={handleChange}
                name="company"
              >
                <option key={0}>Open this select menu</option>
                {
                  props.companies.map(company => (
                    <option key={company.id} value={company.id}>{company.name}</option>
                  ))
                }
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="description"
              placeholder="Description"
              value={house.description}
              onChange={handleChange}
              name="description"
            />
          </Form.Group>
        </Row>
      </Form>
      <hr />


    </>}

  </>)
}

export default HousesEdit