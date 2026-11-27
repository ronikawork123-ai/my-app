import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="row g-4">

          <div className="col-md-4">
            <h3>Computer Guru</h3>
            <p>
              Learn computer skills and build a successful
              career with professional training.
            </p>
          </div>

          <div className="col-md-4">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="col-md-4">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <FaFacebook />
              <FaInstagram />
              <FaYoutube />
            </div>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 Computer Guru Training Institute. All Rights Reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer