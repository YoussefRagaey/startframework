import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Nav() {
  return <>
    <div className="p-3 fixed-top mynav">
        <nav className="navbar navbar-expand-lg container fs-6 fw-bold">
  <div className="container-fluid">
    <Link className="navbar-brand text-white rounded-2 fs-2 bg-transparent" to="">START FRAMEWORK</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse " id="navbarNav">
      <ul className="navbar-nav ms-auto me-3 gap-3">
        <li className="nav-item">
          <NavLink className="text-white rounded-2 text-decoration-none" to="about">ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="text-white rounded-2 text-decoration-none" to="portfolio">PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="text-white rounded-2 text-decoration-none" to="contact">CONTACT</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>

    </div>
  </>
  
}
