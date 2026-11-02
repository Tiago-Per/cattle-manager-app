import { Routes, Route } from 'react-router'
import { RequireAuth } from './components/RequireAuth'
import AnimalListPage from './pages/AnimalListPage'
import LoginPage from './pages/LoginPage'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RequireAuth>
            <AnimalListPage />
          </RequireAuth>
        }
      />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  )
}

export default App