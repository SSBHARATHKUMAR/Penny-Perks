import React from "react";

import { Link }
from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar">

      <h2>
        Penny Perks
      </h2>

      <div>

        <Link to="/">
          Home
        </Link>

        <Link to="/career">
          Career
        </Link>

        <Link to="/pricing">
          Pricing
        </Link>

      </div>

    </nav>

  );

}

export default Navbar;
