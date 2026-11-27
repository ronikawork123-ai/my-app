import React from 'react'

function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800"
            className="img-fluid rounded-4"
            alt="Computer training"
          />
        </div>

        <div className="col-md-6">
          <h1 className="fw-bold text-primary">About Computer Guru</h1>

          <p>
            Computer Guru Training Institute provides professional
            computer education and practical training to students.
            Our goal is to develop technical skills and prepare
            students for successful careers.
          </p>

          <h5>Why Choose Us?</h5>
          <ul>
            <li>Experienced Trainers</li>
            <li>Practical Computer Training</li>
            <li>Professional Courses</li>
            <li>Career Guidance</li>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default About