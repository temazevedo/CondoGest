import "./Lists.css";

import axios from "axios";
import { baseApiUrl } from "../../../global";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PageTitle from '../../templates/PageTitle'

// react bootstrap
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import DocumentEdit from "../edit/DocumentEdit";
import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";





function FileHandlingList() {

  const [files, setFiles] = useState([])
  const [uploadFile, setUploadFile] = useState(null)
  const [updateFile, setUpdateFile] = useState(null)

  useEffect(() => {
    loadFiles()
  }, [])

  function notify(msg, type = "success") {
    if (type == "error") {
      toast.error(msg);
    } else {
      toast.success(msg);
    }
  }

  async function loadFiles() {
    await axios.get(`${baseApiUrl}/upload`)
      .then(res => setFiles(res.data))
      .catch(err => notify(`Error loading files: ${err.response?.data}`, 'error'))
  }

  async function handleUpload(e) {
    // this function has no use in this component. every upload must be associated with a document
  }

  async function handleDelete(filename) {
    const confirmDelete = window.confirm(`Delete file: "${filename}" ?`)
    if (!confirmDelete) return

    await axios.delete(`${baseApiUrl}/upload/${filename}`)
      .then(_ => {
        notify(`"${filename}" deleted.`)
      })
      .catch(err => notify(`Error deleting file: ${err.response?.data}`, 'error'))

    loadFiles()
  }

  async function handleReplace(oldFile, newFile) {
    if (!newFile) {
      notify(`Please select file to upload`, 'error')
      return
    }

    setUpdateFile(oldFile)

    const formData = new FormData()
    formData.append('file', newFile)

    await axios.put(`${baseApiUrl}/upload/${oldFile}`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
      .then(_ => {
        notify(`File updated`)
        loadFiles()
      })
      .catch(err => notify(`Error updating file: ${err}`, 'error'))

    setUpdateFile(null)
    loadFiles()
  }





  return <>
    <ToastContainer autoClose={2000} />
    <PageTitle icon={"fa fa-file"} main={"Files Uploaded Manager"} />

    {files.length === 0 ? (<h4>No files found.</h4>)
    :
    (
      <>
    <Table>
      <thead>
        <tr>
          <th>Filename</th>
          <th>Preview</th>
          <th>Options</th>
        </tr>
      </thead>
      <tbody>

        {files.map(f => (
          <tr key={f.name}>
            <td>{f.name}</td>
            <td>
              {(f.name.toLowerCase().endsWith(".pdf") || f.name.toLowerCase().endsWith(".txt")) ? (
                <iframe
                  src={`${baseApiUrl}/loadFile/${f.name}`}
                  title={f.name}
                  width="200"
                  height="150"
                />
              ) : f.name.match(/\.(jpg|jpeg|png)$/i) ? (
                <img
                  src={`${baseApiUrl}/loadFile/${f.name}`}
                  alt={f.name}
                  width="100"
                  className="image-file"
                />
              ) : (
                <a
                  href={`${baseApiUrl}/loadFile/${f.name}`}
                  target="_blank"
                  rel="noreferrer"
                >Download</a>
              )}
            </td>
            <td> {/* replace file button*/}
              <label
                style={{
                  background: "#007bff",
                  color: "white",
                  padding: "5px 10px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  marginRight: "10px",
                }}
              >
                {updateFile === f.name ? "Updating..." : <i className="fa fa-retweet" />}
                <input
                  type="file"
                  style={{ display: "none" }}
                  onChange={(e) =>
                    handleReplace(f.name, e.target.files[0])
                  }
                  disabled={updateFile === f.name}
                />
              </label>


              {/* Delete file button*/}
              <Button variant="danger" onClick={() => handleDelete(f.name)} className="table-button">
                <i className="fa fa-trash" />
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
      </>
    )}

  </>;
}

export default FileHandlingList