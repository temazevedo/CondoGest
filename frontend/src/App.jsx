import './App.css'

import { useDispatch, useSelector } from 'react-redux'
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom'

import Content from './components/templates/Content'
import Footer from './components/templates/Footer'
import Header from './components/templates/Header'
import Menu from './components/templates/Menu'
import Home from './components/home/Home'

// list components
import UsersList from './components/pages/List/UsersList'
import UsersDetail from './components/pages/Detail/UsersDetail'
import HousesList from './components/pages/List/HousesList'
import HousesDetail from './components/pages/Detail/HousesDetail'
import DoctypesList from './components/pages/List/DoctypesList'
import DocumentSelect from './components/pages/List/DocumentSelect'
import DocumentsList from './components/pages/List/DocumentsList'
import DocumentDetail from './components/pages/Detail/DocumentsDetail'
import RentContractsList from './components/pages/List/RentcontractsList'
import RentContractsDetail from './components/pages/Detail/RentContractsDetail'
import FileHandlingList from './components/pages/List/FileHandlingList'
import CompaniesList from './components/pages/List/CompaniesList'
import CompanyDetail from './components/pages/Detail/CompaniesDetail'
import { useState } from 'react'

function App() {

  //const [largeMenu, setLargeMenu] = useState(false)

  return (
    <>
      <Router>
        <div id="app" >
          <Header title={"Condo Gest React"} ></Header>
          
          
          <Menu />

          <Routes>
            <Route path="/" element={<Content />}>
              <Route path='/' element={<Home />} />
              
              <Route path='/users' element={<UsersList />} />
              <Route path='/users/:id' element={<UsersDetail />} />
              <Route path='/users/:id/houses' element={<HousesList search={'user'} />} />
              
              <Route path='/houses' element={<HousesList />} />
              <Route path='/houses/:id' element={<HousesDetail />} />
              <Route path='/houses/:id/documents' element={<DocumentsList search={'house'} />} />
              <Route path='/houses/:id/rentcontracts' element={<RentContractsList search={'house'} />} />
              
              <Route path='/docselect' element={<DocumentSelect />} />

              <Route path='/doctypes' element={<DoctypesList />} />

              <Route path='/companies' element={<CompaniesList />}/>
              <Route path='/companies/:id' element={<CompanyDetail  />}/>
              
              <Route path='/documents' element={<DocumentsList />} />
              <Route path='/documents/:id' element={<DocumentDetail />} />
              
              <Route path='/rentcontracts' element={<RentContractsList />}/>
              <Route path='/rentcontracts/:id' element={<RentContractsDetail />}/>

              <Route path='/files' element={<FileHandlingList />}/>

            </Route>
          </Routes>

          <Footer />
        </div>
      </Router>
    </>
  )
}

export default App