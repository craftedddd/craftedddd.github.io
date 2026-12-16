import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans'
import './styles.css'
import App from './App'
import { ToastProvider } from './components/ui'

function Root() {
  const [key, setKey] = useState(0)
  return (
    <ToastProvider>
      <App key={key} onReset={() => setKey((k) => k + 1)} />
    </ToastProvider>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><Root /></StrictMode>)
