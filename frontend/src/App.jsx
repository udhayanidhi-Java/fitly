import { Navigate, Route, Routes } from 'react-router-dom'
import { getToken } from './api'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Guides from './pages/Guides'
import GuideArticle from './pages/GuideArticle'
import Templates from './pages/Templates'
import TemplateView from './pages/TemplateView'
import Privacy from './pages/Privacy'

function Protected({ children }) {
  return getToken() ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
      <Route path="/app" element={<Protected><Home /></Protected>} />
      <Route path="/guides" element={<Guides />} />
      <Route path="/guides/:slug" element={<GuideArticle />} />
      <Route path="/templates" element={<Templates />} />
      <Route path="/templates/:id" element={<TemplateView />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}