import './Templates.css'
import { Link } from 'react-router-dom'

function Header({ title, hideToggle }) {

  return (
    <>
      <header className="header">
        <h1 className="title">
          <Link to="/">
            {title}
          </Link>
        </h1>

      </header>
    </>
  )
}

export default Header