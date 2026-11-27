import React from 'react'
import { Link } from 'react-router-dom'
import { FaLaptop, FaCode, FaChartBar } from 'react-icons/fa'

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-7">
              <h1>
                Learn Skills Today
                <br />
                <span>Build Your Future</span>
              </h1>

              <p>
                Welcome to Computer Guru Training Institute.
                Learn programming, computer applications,
                web development and data analytics.
              </p>

              <Link to="/courses" className="btn btn-warning btn-lg">
                Explore Courses
              </Link>

              <Link to="/contact" className="btn btn-outline-light btn-lg ms-3">
                Contact Us
              </Link>
            </div>

            <div className="col-md-5 text-center">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
                className="img-fluid rounded-4"
                alt="Students learning computers"
              />
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="text-center fw-bold mb-4">Our Popular Courses</h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="course-card">
              <FaLaptop className="course-icon" />
              <h3>ADCA</h3>
              <p>Learn computer applications, MS Office and Tally.</p>
              <Link to="/courses" className="btn btn-primary">View Details</Link>
            </div>
          </div>

          <div className="col-md-4">
            <div className="course-card">
              <FaCode className="course-icon" />
              <h3>Web Development</h3>
              <p>Learn HTML, CSS, JavaScript, React and more.</p>
              <Link to="/courses" className="btn btn-primary">View Details</Link>
            </div>
          </div>

          <div className="col-md-4">
            <div className="course-card">
              <FaChartBar className="course-icon" />
              <h3>Data Analytics</h3>
              <p>Learn Python, Excel, SQL and data visualization.</p>
              <Link to="/courses" className="btn btn-primary">View Details</Link>
            </div>
          </div>

        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4">
              <h2>500+</h2>
              <p>Students</p>
            </div>
            <div className="col-md-4">
              <h2>10+</h2>
              <p>Professional Courses</p>
            </div>
            <div className="col-md-4">
              <h2>5+</h2>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home