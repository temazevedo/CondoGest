import "./Lists.css";

import axios from "axios";
import { baseApiUrl } from "../../../global";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// react bootstrap
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import DocumentEdit from "../edit/DocumentEdit";
import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

function DocumentsList(props) {
  const params = useParams()


  const [documents, setDocuments] = useState([]);
  const [allDocuments, setAllDocuments] = useState([]);
  const [doctypes, setDoctypes] = useState({});
  const [houses, setHouses] = useState([]);
  const [filter, setFilter] = useState({ search: '' });
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    loadDoctypes();
    loadHouses();
    loadDocuments();
  }, []);

  useEffect(() => {
    applyFilter()
  }, [filter.search, allDocuments, houses, doctypes])

  useEffect(() => {
    if (props.search == 'house' && houses.length > 0 && allDocuments.length > 0) {
      const searchValue = showHouse(params.id)
      setFilter({ search: searchValue })
    }

  }, [props.search, houses, params.id, allDocuments])


  async function loadDocuments() {
    await axios
      .get(`${baseApiUrl}/documents`)
      .then((res) => {
        setDocuments(res.data)
        setAllDocuments(res.data)
      })
      .catch((err) =>
        notify(`Error loading documents: ${err.response?.data}`, "error")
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

  function handleEditMode() {
    if (editMode) loadDocuments();
    setEditMode(!editMode);
  }

  function notify(msg, type = "success") {
    if (type == "error") {
      toast.error(msg);
    } else {
      toast.success(msg);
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

  function handleFilter(e) {
    const { name, value } = e.target;
    setFilter((prevFilter) => ({
      ...prevFilter,
      [name]: value,
    }));
  }

  function applyFilter() {
    const search = filter.search.trim().toLowerCase()

    if (!search) {
      setDocuments(allDocuments)
      return
    }

    const lower = filter.search.toLowerCase()

    const filtered = allDocuments.filter(d =>
      d.name.toLowerCase().includes(lower) ||
      d.code.toLowerCase().includes(lower) ||
      d.description.toLowerCase().includes(lower) ||
      showHouse(d.houseId).toLowerCase().includes(lower) ||
      showDoctype(d.doctypeId).toLowerCase().includes(lower)
    )

    setDocuments(filtered)
  }

  function resetFilter() {
    loadDocuments();
    setFilter({ search: '' });
  }

  return (
    <>
      <ToastContainer autoClose={2000} />
      <Button onClick={handleEditMode}>
        {editMode ? "Go Back" : "New Document"}
      </Button>
      <hr />

      {editMode ? (
        <DocumentEdit
          newOrUpdate="new"
          doctypes={doctypes}
          houses={houses}
          cb={loadDocuments}
        />
      ) : (
        <>
          <Form>
            <Row>
              <Col>
                <Form.Group>
                  <Form.Control
                    type="text"
                    placeholder="Type to search by Name, Code or Description"
                    value={filter.search}
                    onChange={handleFilter}
                    name="search"

                  />
                </Form.Group>
              </Col>
              <Col>
                <Button className="action-button" onClick={resetFilter}>Clear Filter</Button>
              </Col>
            </Row>
          </Form>
          <hr />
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
                <th>File</th>
                <th>Value</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((document) => (
                <tr key={document.id}>
                  <td>{document.id}</td>
                  <td>{document.name}</td>
                  <td>{document.code}</td>
                  <td>{document.description}</td>
                  <td>{document.date}</td>
                  <td>{showHouse(document.houseId)}</td>
                  <td>{showDoctype(document.doctypeId)}</td>
                  <td>
                    {document.fileId ? (
                      <i className="fa fa-check"></i>
                    ) : (
                      <i className="fa fa-times"></i>
                    )}
                  </td>
                  <td>{document.value}</td>
                  <td>
                    <Link to={`/documents/${document.id}`}>
                      <Button>
                        <i className="fa fa-search"></i>
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </>
      )}
    </>
  );
}

export default DocumentsList;
