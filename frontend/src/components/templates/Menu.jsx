import { useState } from "react";
import "./Templates.css";

import Button from "react-bootstrap/esm/Button";
import { Link } from "react-router";

function Menu() {

  const [menuExtended, setMenuExtended] = useState(false)

  return (
    <>
      <div className="menu">
        <Link to="/users">
          <Button className="menu-btn">
            <i className="fa fa-user"></i>
            {menuExtended && " Users"}
          </Button>
        </Link>

        <Link to="/houses">
          <Button className="menu-btn">
            <i className="fa fa-home"></i>
            {menuExtended && " Houses"}
          </Button>
        </Link>

        <Link to="/companies">
          <Button className="menu-btn">
            <i className="fa fa-building-o"></i>
            {menuExtended && " Companies"}
          </Button>
        </Link>
        <Link to='/docselect'>
          <Button className="menu-btn">
            <i className="fa fa-files-o"></i>
            {menuExtended && " Documents"}
          </Button>
        </Link>

      </div>
    </>
  );
}

export default Menu;
