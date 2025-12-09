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

function UserEdit(props) {
  const params = useParams()
  const navigate = useNavigate()

  const emptyUser = {
    id: "",
    name: "",
    email: "",
    phone: "",
    nif: "",
    landlord: "",
    tenant: "",
  };

  const [mode, setMode] = useState('');
  const [user, setUser] = useState({});
  const [edit, setEdit] = useState(false);

  useEffect(() => {
    if (props.mode === 'update') {
      setUser({ ...props.user })
      setMode('update')
    } else {
      setUser({ ...emptyUser })
      setMode('new')
      setEdit(true)
    }
  }, [props.user, props.mode])

  // change edit mode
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
    setUser(prevUser => ({
      ...prevUser,
      [name]: value
    }))
  }

  // save / update user
  async function save() {
    if (!params.id) delete user.id

    const method = params.id ? 'put' : 'post'
    const id = params.id ? `/${params.id}` : ''

    await axios[method](`${baseApiUrl}/users${id}`, user)
      .then(() => {
        setEdit(false)
        notify('User saved with success')
        if (mode == 'update') props.cb()
      })
      .catch(error => notify(error.response?.data, 'error'))
  }

  // delete user
  async function remove() {
    const id = user.id

    await axios.delete(`${baseApiUrl}/users/${id}`)
      .then(() => {
        reset()
        notify('User deleted with success, redirecting...')
        setTimeout(() => {
          navigate('/users')
        }, 2000);

      })
      .catch(error => notify(error.response?.data, 'error'))
  }

  // reset all fields
  function reset() {
    setMode(props.mode)
    setEdit(false)
  }

  return (<>
    <ToastContainer autoClose={2000} />

    {/* FORM */}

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
    {edit &&
      <>
        <Form>
          <Row>
            <Col>
              <Form.Group>
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="name"
                  placeholder="Name"
                  required
                  value={user.name}
                  onChange={handleChange}
                  name="name"
                />
              </Form.Group>
            </Col>

            <Col>
              <Form.Group>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Email"
                  value={user.email}
                  onChange={handleChange}
                  name="email"
                />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col>
              <Form.Group>
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="phone"
                  placeholder="Phone"
                  value={user.phone}
                  onChange={handleChange}
                  name="phone"
                />
              </Form.Group>
            </Col>

            <Col>
              <Form.Group>
                <Form.Label>NIF</Form.Label>
                <Form.Control
                  type="nif"
                  placeholder="NIF"
                  required
                  value={user.nif}
                  onChange={handleChange}
                  name="nif"
                />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col>

              <Form.Group>
                <Form.Label>Landlord</Form.Label>
                <Form.Select
                  type="text"
                  value={user.landlord}
                  onChange={handleChange}
                  name="landlord"
                >
                  <option>Open this select menu</option>
                  <option value={1}>Yes</option>
                  <option value={0}>No</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col>
              <Form.Group>
                <Form.Label>Tenant</Form.Label>
                <Form.Select
                  type="text"
                  value={user.tenant}
                  onChange={handleChange}
                  name="tenant"
                >
                  <option>Open this select menu</option>
                  <option value={1}>Yes</option>
                  <option value={0}>No</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Form>
        <hr />
      </>
    }

  </>)
}

export default UserEdit