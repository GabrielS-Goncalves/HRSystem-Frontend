import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './containers/login/login'
import './App.css'
import Dashboard from './containers/dashboards/dashboard'
import Applayout from './components/layout/applayout'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={ <Navigate to="/app/login" replace /> }/>
        <Route path="/app/login" element={ <Login/> }/>
        <Route element={ <Applayout /> }>
          <Route path="/app/dashboard" element={ <Dashboard/> }/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
