/* component thst shows the document types list */

import './Lists.css'
import axios from "axios";
import { baseApiUrl } from '../../../global'
import { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// react-bootstrap
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Form from 'react-bootstrap/Form'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'


function DoctypesList() {
   const emptyDocType = {
    id: '',
    type: '',
    description: ''
  }

  const [doctypes, setDoctypes] = useState([])
  const [doctype, setDoctype] = useState({...emptyDocType})
  const [newOrUpdate, setNewOrUpdate] = useState('new')


 


  useEffect(() => {
    loadDoctypes()
    //setDocType({...emptyDocType})
  }, [])


  // handles changes in the form
  function handleChange(e) {
    const { name, value } = e.target
    setDoctype(prevDoctype => ({
      ...prevDoctype,
      [name]: value
    }))
  }

  function notify(msg, type = 'success') {
    if (type == 'error') {
      toast.error(msg)
    } else {
      toast.success(msg)
    }
  }


  //load all document types from backend
  async function loadDoctypes() {
    await axios.get(`${baseApiUrl}/doctypes`)
      .then(res => setDoctypes(res.data))
      .catch((err) => notify(`Error loading users : ${err}`, 'error'))
  }

  async function save() {
    if (newOrUpdate == 'new') delete doctype.id

    const method = doctype.id ? 'put' : 'post'
    const id = doctype.id ? `/${doctype.id}` : ''

    await axios[method](`${baseApiUrl}/doctypes${id}`, doctype)
      .then(() => {
        reset()
        notify('Document type saved')
      })
      .catch(err => notify(err.response.data, 'error'))

  }

  async function remove() {
    const id = doctype.id

    await axios.delete(`${baseApiUrl}/doctypes/${id}`)
      .then(() => {
        reset()
        notify('Document type deleted')
      })
      .catch(err => notify(err.response.data, 'error'))
  }


  function selectDoctypeFromTable(selectedDoctype) {
    setDoctype({
      id: selectedDoctype.id,
      type: selectedDoctype.type,
      description: selectedDoctype.description ? selectedDoctype.description : ""
    })

    setNewOrUpdate('update')
  }

  function reset() {
    setDoctype({ ...emptyDocType })
    setNewOrUpdate('new')
    loadDoctypes()
  }

  return (<>
    <ToastContainer autoClose={2000} />

    {newOrUpdate == 'new' ?
      (<><Button className='action-button' onClick={save}>Save</Button>
        <Button className='action-button' onClick={reset}>Cancel</Button></>
      )
      :
      (<><Button className='action-button' onClick={save}>Update</Button>
        <Button className='action-button' variant='danger' onClick={remove}>Remove</Button>
        <Button className='action-button' onClick={reset}>Cancel</Button></>
      )
    }



    <Form>
      <Row>
        <Col>
          <Form.Group>
            <Form.Label>Type</Form.Label>
            <Form.Control
              type="text"
              placeholder="Type"
              required
              value={doctype.type}
              onChange={handleChange}
              name='type'
            />
          </Form.Group>
        </Col>
        <Col>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              placeholder="Description"
              value={doctype.description}
              onChange={handleChange}
              name='description'
            />
          </Form.Group>
        </Col>
      </Row>
    </Form>
    <hr />

    <Table>
      <thead>
        <tr>
          <th>#</th>
          <th>Type</th>
          <th>Description</th>
          <td>Edit</td>
        </tr>
      </thead>
      <tbody>
        {doctypes.map(doctype => (
          <tr key={doctype.id}>
            <td>{doctype.id}</td>
            <td>{doctype.type}</td>
            <td>{doctype.description}</td>
            <td>
              <Button onClick={() => selectDoctypeFromTable(doctype)} >
                <i className='fa fa-pencil'></i>
              </Button></td>
          </tr>
        ))}
      </tbody>
    </Table>





  </>)
}

export default DoctypesList