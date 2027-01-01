import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import ThemeContextProvider from './contexts/ThemeContext'


import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const rootElement = document.getElementById('root');
const renderApp = rootElement.hasChildNodes() ? ReactDOM.hydrate : ReactDOM.render;

renderApp(
  <ThemeContextProvider>
    <App />
  </ThemeContextProvider>,
  rootElement
);


reportWebVitals();
