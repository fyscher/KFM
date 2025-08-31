import { useState } from 'react'
import '../static/css/App.css'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Home from '../components/Home'
import Nav from '../components/Nav'
import Login from '../components/Login'
import axios from 'axios'
import loginService from './services/login'

const App = () =>
{
  const [OTP, setOTP] = useState({});
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  const base_url = "http://localhost:3001"
  
  const getOTPCode = async (e) =>
  {
    e.preventDefault();

    const res = await axios.post(`${base_url}/api/upland/otp`, {})
    console.log('res: ', res)
    setOTP(res.data)
  }

  const login = async userCreds =>
  {
    try
    {
      const user = await loginService.login(userCreds)

      window.localStorage.setItem(
        'loggedBlogUser', JSON.stringify(user)
      )
      setUser(user)
      console.log(user)
      navigate('/')
    }
    catch (exception)
    {
      console.log(exception)
      // notify('error', 'Wrong Credentials')
    }
  }

  return (
      <div>
        <Nav user={user} />
        <Routes>
          <Route path='/' element={<Home getOTPCode={getOTPCode} OTP={OTP} user={user} />}/>
          <Route path='/login' element={<Login userCreds={login} />}/>
        </Routes>
      </div>
  )
}

export default App
