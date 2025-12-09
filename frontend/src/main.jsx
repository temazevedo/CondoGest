import './index.css'

import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'

import 'font-awesome/css/font-awesome.css'
import 'bootstrap/dist/css/bootstrap.css'
import 'react-bootstrap'

import store from './config/store.js'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
<Provider store = {store}>
  <App />
</Provider>
)
