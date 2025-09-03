import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { UserProvider } from './contexts/UserContext'
import { AnimeProvider } from './contexts/AnimeContext'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider>
        <AnimeProvider>
          <App />
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'hsl(210, 20%, 12%)',
                color: 'hsl(210, 10%, 90%)',
                border: '1px solid hsl(210, 20%, 18%)'
              }
            }}
          />
        </AnimeProvider>
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>,
)