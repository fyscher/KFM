import '../static/css/Nav.css'
import { Link, useLocation } from 'react-router-dom';


const Nav = ({ user }) =>
{
    const location = useLocation()
    const currentPath = location.pathname
    const showLogin = currentPath === '/login' || user ? true : false

    return (
        <nav>
            <div>
                <Link className='image' to='/'><img src='./static/images/logo.jpg' /></Link>
            </div>
            <div>
                { showLogin ? '' : <Link className='login' to='/login'>Login</Link> }
            </div>
        </nav>
    )
}

export default Nav;