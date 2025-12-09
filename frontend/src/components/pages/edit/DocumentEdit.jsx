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

function DocumentEdit(props) {
  const params = useParams();
  const navigate = useNavigate();

  const emptyDocument = {
    id: "",
    name: "",
    code: "",
    description: "",
    date: "",
    houseId: "",
    doctypeId: "",
    value: "",
    file: "",
    fileId: ''
  };

  const [document, setDocument] = useState({});
  const [mode, setMode] = useState("");
  const [edit, setEdit] = useState(false);

  useEffect(() => {
    if (props.newOrUpdate == "update") {
      setDocument({ ...props.document });
      setMode("update");
    } else {
      setDocument({ ...emptyDocument });
      setMode("new");
      setEdit(true);
    }
  }, [props.newOrUpdate, props.document, props.houses, props.doctypes]);

  function notify(msg, type = "success") {
    if (type == "error") {
      toast.error(msg);
    } else {
      toast.success(msg);
    }
  }

  // handles changes in the form
  function handleChange(e) {
    const { name, value, files, type } = e.target;

    setDocument(prevDocument => ({
      ...prevDocument,
      [name]: type === 'file' ? files[0] : value
    }))
  }

  function changeEditMode() {
    setEdit(!edit);
  }

  async function save() {
    if (!params.id) delete document.id
    
    const docToSave = { ...document }
    delete docToSave.file //dont send the file object itself


    const method = params.id ? "put" : "post";
    const id = params.id ? `/${params.id}` : "";

    await axios[method](`${baseApiUrl}/documents${id}`, docToSave)
      .then(() => {
        setEdit(false)
        notify('Document saved with success')
        if (mode === 'update') props.cb()
      })
      .catch(err => notify(err.response?.data, 'error'))
  }

  async function remove() {
    const id = params.id;

    await axios
      .delete(`${baseApiUrl}/documents/${id}`)
      .then(() => {
        reset();
        notify(`Document deleted with success, redirecting...`);
        setTimeout(() => {
          navigate("/documents");
        }, 2000);
      })
      .catch((err) => notify(err.response?.data, "error"));
  }
  /*
  UPLOAD function
  it's working this way, must improve later
  */
  async function uploadFile() {
    if (!document.file) {
      notify("No file selected", 'error')
      return
    }

    const formData = new FormData()
    formData.append('file', document.file)

    let response = false // than changed to the file id in the db
    try {
 
      await axios.post(`${baseApiUrl}/files`, { filename: document.file.name })
        .then(res => response = res.data)
        .catch(err => notify(err.response?.data, 'error'))
    } catch (err) {
      notify(err.response?.data || "File upload failed", 'error')
    }

    try {
      if (response>0) {
        document.fileId = response
        await axios.post(`${baseApiUrl}/upload`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        })
          .then(res => response = res.data)
          .catch(err => notify(`Error uploading file: ${err}`, 'error'))
      }
    } catch (err) {
      notify(err.response?.data || "File upload failed", 'error')
    }

    // if the file save in db and upload went well then launch the notification
    if (response === 'ok') {
      notify("File uploaded")
    } else {
      notify("File not uploaded",'error')
    }
  }

  function reset() {
    setMode(props.newOrUpdate);
    setEdit(false);
  }

  

  return (
    <>
      <ToastContainer autoClose={2000} />
      {!edit ? (
        <>
          <Button
            className="action-button"
            variant="primary"
            onClick={changeEditMode}
          >
            Edit
          </Button>
        </>
      ) : (
        <>
          {mode == "update" ? (
            <Button className="action-button" variant="primary" onClick={reset}>
              Go Back
            </Button>
          ) : (
            <></>
          )}
          {mode == "new" ? (
            <Button className="action-button" variant="primary" onClick={save}>
              Save
            </Button>
          ) : (
            <Button className="action-button" variant="primary" onClick={save}>
              Update
            </Button>
          )}

          {mode == "update" ? (
            <Button className="action-button" variant="danger" onClick={remove}>
              Remove
            </Button>
          ) : (
            <></>
          )}
        </>
      )}
      <hr />

      {edit && (
        <>
          <Form>
            <Row>
              <Col>
                <Form.Group>
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Name"
                    required
                    value={document.name}
                    onChange={handleChange}
                    name="name"
                  />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group>
                  <Form.Label>Code</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Code"
                    required
                    value={document.code}
                    onChange={handleChange}
                    name="code"
                  />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group>
                  <Form.Label>Date</Form.Label>
                  <Form.Control
                    type="date"
                    placeholder="Date"
                    required
                    value={document.date}
                    onChange={handleChange}
                    name="date"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col>
                <Form.Group>
                  <Form.Label>House</Form.Label>
                  <Form.Select
                    onChange={handleChange}
                    value={document.houseId}
                    name="houseId"
                    type="text"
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
                  <Form.Label>Document Type</Form.Label>
                  <Form.Select
                    onChange={handleChange}
                    value={document.doctypeId}
                    name="doctypeId"
                    type="text"
                  >
                    <option>Open this select menu</option>
                    {props.doctypes.map((doctype) => (
                      <option key={doctype.id} value={doctype.id}>
                        {doctype.type}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col>
                <Form.Group>
                  <Form.Label>Value</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Value"
                    required
                    value={document.value}
                    onChange={handleChange}
                    name="value"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col>
                <Form.Group>
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Description"
                    value={document.description}
                    onChange={handleChange}
                    name="description"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col>
                <Form.Group controlId="formFile" className="mb-3">
                  <Form.Label>Select file to update</Form.Label>
                  <Form.Control
                    type="file"
                    onChange={handleChange}
                    name="file"
                  />
                </Form.Group>
              </Col>
              <Col>
                <Button className="upload-button" onClick={uploadFile}>
                  Upload
                </Button>
              </Col>
            </Row>
          </Form>
        </>
      )}
    </>
  );
}

export default DocumentEdit;
