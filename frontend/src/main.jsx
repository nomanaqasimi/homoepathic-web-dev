import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import * as AppModule from './App.jsx'
import { BrowserRouter } from "react-router-dom";

const App = AppModule.default ?? (() => null)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
