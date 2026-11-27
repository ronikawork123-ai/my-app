import React from 'react'
import { FaLaptop, FaCertificate, FaUserTie, FaBriefcase } from 'react-icons/fa'

function Services() {

  const services = [
    { icon: <FaLaptop />, name: "Computer Training", desc: "Professional computer education." },
    { icon: <FaCertificate />, name: "Certification", desc: "Course completion certificates." },
    { icon: <FaUserTie />, name: "Career Guidance", desc: "Expert career guidance for students." },
    { icon: <FaBriefcase />, name: "Job Preparation", desc: "Prepare for professional opportunities." }
  ]

  return (
    <div className="container py-5">

      <h1 className="text-center text-primary fw-bold mb-5">
        Our Services
      </h1>

      <div className="row g-4">

        {services.map((item, index) => (
          <div className="col-md-3" key={index}>

            <div className="course-card text-center">
              <div className="course-icon">{item.icon}</div>

              <h4>{item.name}</h4>

              <p>{item.desc}</p>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Services