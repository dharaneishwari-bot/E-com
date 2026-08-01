import { Link } from "react-router-dom"

function Nav() {
  return (
    <nav className="nav-links">
      <Link className="nav-link" to={'/register'}>Signup</Link>
      <Link className="nav-link" to={'/about'}>About</Link>
      <Link className="nav-link" to={'/foods'}>Restaurants</Link>
      <Link className="nav-link" to={'/products'}>Products</Link>
    </nav>
  )
}

export default Nav