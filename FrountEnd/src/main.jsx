import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AdminAuthProvider } from './Admin/AdminAuthContex.jsx'
import './index.css'
createRoot(document.getElementById('root')).render(
    <div id='main'>
        <AdminAuthProvider>
            <App />
        </AdminAuthProvider>
    </div>
)
