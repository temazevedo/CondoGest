import "./Details.css";

import axios from "axios";
import { baseApiUrl } from "../../../global";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useParams } from "react-router";

// react-bootstrap
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import DocumentEdit from "../edit/DocumentEdit";

function DocumentDetail() {
  const params = useParams();

  const [document, setDocument] = useState({});
  const [fileUrl, setFileUrl] = useState({});
  const [houses, setHouses] = useState([]);
  const [doctypes, setDoctypes] = useState([]);

  useEffect(() => {
    loadHouses();
    loadDoctypes();
    loadDocument();
  }, []);

  useEffect(() => {
    loadDocumentFileName();
  }, [document.fileId]);

  async function loadDocument() {
    await axios
      .get(`${baseApiUrl}/documents/${params.id}`)
      .then((res) => setDocument(res.data))
      .catch((err) =>
        notify(`Error loading document: ${err.response?.data}`, "error")
      );
  }

  async function loadHouses() {
    await axios
      .get(`${baseApiUrl}/houses`)
      .then((res) => setHouses(res.data))
      .catch((err) =>
        notify(`Error loading documents: ${err.response?.data}`, "error")
      );
  }

  async function loadDoctypes() {
    await axios
      .get(`${baseApiUrl}/doctypes`)
      .then((res) => setDoctypes(res.data))
      .catch((err) =>
        notify(`Error loading documents: ${err.response?.data}`, "error")
      );
  }

  async function loadDocumentFileName() {
    // load file from backend
    if (document.fileId) {
      await axios
        .get(`${baseApiUrl}/files/${document.fileId}`)
        .then((res) => {
          setFileUrl(`${baseApiUrl}/loadFile/${res.data.filename}`);
        })
        .catch((err) => notify(`Error loading file: ${err.response?.data}`));
    }
  }


  function showHouse(houseId) {
    for (let i = 0; i < houses.length; i++) {
      if (houses[i].id == houseId) return houses[i].address;
    }
  }

  function showDoctype(doctypeId) {
    for (let i = 0; i < doctypes.length; i++) {
      if (doctypes[i].id == doctypeId) return doctypes[i].type;
    }
  }

  function notify(msg, type = "success") {
    if (type == "error") {
      toast.error(msg);
    } else {
      toast.success(msg);
    }
  }

  return (
    <>
      {document ? (
        <DocumentEdit
          newOrUpdate="update"
          document={document}
          houses={houses}
          doctypes={doctypes}
          cb={loadDocument}
        />
      ) : (
        <></>
      )}

      <Table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Code</th>
            <th>Description</th>
            <th>Date</th>
            <th>House</th>
            <th>Doctype</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr key={document.id}>
            <td>{document.id}</td>
            <td>{document.name}</td>
            <td>{document.code}</td>
            <td>{document.description}</td>
            <td>{document.date}</td>
            <td>{showHouse(document.houseId)}</td>
            <td>{showDoctype(document.doctypeId)}</td>
            <td>{document.value}</td>
          </tr>
        </tbody>
      </Table>

      <hr />

      {document.fileId ? 
      (<>
      {<iframe 
          src={fileUrl}
          title="File Viewer"
          width="98%"
          height="600px"
          className="file-viewer"
        />
      }
      </>) 
      : 
      (<h6>No file to show</h6>)}
    </>
  );
}

export default DocumentDetail;
