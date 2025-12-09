import './Templates.css'
import { Outlet } from 'react-router-dom'

function Content() {

  return (
    <>
      <div className="content">
        <Outlet />
      </div>
    </>
  )

}

export default Content