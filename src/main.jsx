import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import 'remixicon/fonts/remixicon.css'
import StairsAnimation from './components/common/StairsAnimation.jsx'
import NavContext from './context/NavContext.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <StairsAnimation>
        <NavContext>
          <App />
        </NavContext>
      </StairsAnimation>
    </BrowserRouter>
)
