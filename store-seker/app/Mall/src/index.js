import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import axios from 'axios'; 
import 'bootstrap/dist/css/bootstrap.min.css'

axios.defaults.baseURL = 'mongodb://localhost:27017/data';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
