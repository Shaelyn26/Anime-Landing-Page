import React from 'react'
import ReactDOM from 'react-dom/client'

// React-Bootstrap specific to allow dropdowns,modules, etc
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"

// index.css 
import './index.css'
import App from './App.jsx'

// [ReactDOM.createRoot] controls the page
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
// React.StrictMode is a safety check for catching bugs and giving warnings