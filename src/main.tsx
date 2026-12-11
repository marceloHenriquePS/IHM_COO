import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './app/App.tsx'
import './styles/fonts.css'
import './index.css'
import { ToastProvider } from './features/phase/components/Toast/Toast.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
)
