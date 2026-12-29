// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import { ClerkProvider } from '@clerk/react'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <ClerkProvider>
//       <App />
//     </ClerkProvider>
//   </StrictMode>,
// )

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/react'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
       <BrowserRouter>
        <App />
        </BrowserRouter>
    </ClerkProvider>
  </StrictMode>,
); 