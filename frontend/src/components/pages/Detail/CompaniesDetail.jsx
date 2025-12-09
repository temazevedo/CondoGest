
import './Details.css'
import axios from "axios";
import { baseApiUrl } from '../../../global'
import { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link, useParams } from 'react-router';

// react-bootstrap
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

import CompaniesEdit from '../edit/CompaniesEdit';

function CompanyDetail() {
  const params = useParams()

  const [company, setCompany] = useState({})

  useEffect(() => {
    loadCompany()
  },[])

  function notify(msg, type = 'success') {
    if (type == 'error') {
      toast.error(msg)
    } else {
      toast.success(msg)
    }
  }

  async function loadCompany() {
    await axios.get(`${baseApiUrl}/companies/${params.id}`)
      .then(res => setCompany(res.data))
      .catch(err => notify(`Error loading company: ${err.response?.data}`, 'error'))
  }

  return (<>
    {company ? (<CompaniesEdit newOrUpdate='update' company={company} cb={loadCompany}/>) : (<></>)}

    <Table>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Address</th>
          <th>Email</th>
          <th>Phone #1</th>
          <th>Phone #2</th>
          <th>NIF</th>
        </tr>
      </thead>
      <tbody>
        <tr key={company.id}>
          <td>{company.id}</td>
          <td>{company.name}</td>
          <td>{company.address}</td>
          <td>{company.email}</td>
          <td>{company.phone_one}</td>
          <td>{company.phone_two}</td>
          <td>{company.nif}</td>
        </tr>
      </tbody>
    </Table>
  
  
  </>)
}

export default CompanyDetail