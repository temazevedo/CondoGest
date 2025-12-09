import "./Edit.css";

import axios from "axios";
import { baseApiUrl } from "../../../global";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useParams } from "react-router";
import { useNavigate } from "react-router";

// react-bootstrap
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

function CompaniesEdit(props) {
  const params = useParams()
  const navigate = useNavigate()

  const emptyCompany = {
    id: '',
    name: '',
    address: '',
    email: '',
    phone_one: '',
    phone_two: '',
    nif: ''
  }

  const [company, setCompany] = useState({})
  const [mode, setMode] = useState('')
  const [edit, setEdit] = useState(false)

  useEffect(() => {
    if (props.newOrUpdate == 'update') {
      setCompany({ ...props.company })
      setMode('update')
    } else {
      setCompany({ ...emptyCompany })
      setMode('new')
      setEdit(true)
    }
  }, [props.mode,props.company])

  function notify(msg, type = "success") {
    if (type == "error") {
      toast.error(msg);
    } else {
      toast.success(msg);
    }
  }

  // handles changes in the form
  function handleChange(e) {
    const { name, value } = e.target;

    setCompany(prev => ({
      ...prev,
      [name]: value
    }))
  }

  function changeEditMode() {
    setMode(props.newOrUpdate)
    setEdit(!edit);
  }

  async function save() {
    if (!params.id) delete company.id

    const method = params.id ? 'put' : 'post'
    const id = params.id ? `/${params.id}` : ''

    await axios[method](`${baseApiUrl}/companies${id}`, company)
      .then(() => {
        setEdit(false)
        notify('Company saved with success.')
        if (mode == 'update') props.cb()
      })
      .catch(err => notify(err.response?.data, 'error'))
  }

  async function remove() {
    const id = params.id

    await axios.delete(`${baseApiUrl}/companies/${id}`)
      .then(() => {
        reset()
        notify(`Company deleted with success, redirecting...`)
        setTimeout(() => {
          navigate('/companies')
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
              <Form.Label>Name</Form.Label>
              <Form.Control 
                type="text"
                placeholder="Name"
                required
                value={company.name}
                onChange={handleChange}
                name="name"              
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Address</Form.Label>
              <Form.Control 
                type="text"
                placeholder="Address"
                value={company.address}
                onChange={handleChange}
                name="address"              
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control 
                type="text"
                placeholder="Email"
                value={company.email}
                onChange={handleChange}
                name="email"              
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Group>
              <Form.Label>Phone #1</Form.Label>
              <Form.Control 
                type="text"
                placeholder="Phone #1"
                value={company.phone_one}
                onChange={handleChange}
                name="phone_one"              
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Phone #2</Form.Label>
              <Form.Control 
                type="text"
                placeholder="Phone #2"
                value={company.phone_two}
                onChange={handleChange}
                name="phone_two"              
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>NIF</Form.Label>
              <Form.Control 
                type="text"
                placeholder="NIF"
                value={company.nif}
                onChange={handleChange}
                name="nif"              
              />
            </Form.Group>
          </Col>
        </Row>
      </Form>
    
    <hr />
    </>
    }

  </>)
}

export default CompaniesEdit