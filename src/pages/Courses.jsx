import React from 'react'

function Courses() {

  const courses = [
    {
      name: "ADCA",
      duration: "12 Months",
      description: "Computer Fundamentals, MS Office, Tally and GST."
    },
    {
      name: "DCA",
      duration: "6 Months",
      description: "Basic Computer Applications and Office Management."
    },
    {
      name: "Web Development",
      duration: "6 Months",
      description: "HTML, CSS, JavaScript, React and Bootstrap."
    },
    {
      name: "Python Programming",
      duration: "6 Months",
      description: "Python Basics, OOP, Projects and Libraries."
    },
    {
      name: "Data Analytics",
      duration: "6 Months",
      description: "Excel, Python, SQL, Pandas and Power BI."
    },
    {
      name: "Graphic Designing",
      duration: "6 Months",
      description: "Photoshop, Illustrator and Canva."
    }
  ]

  return (
    <div className="container py-5">

      <h1 className="text-center fw-bold text-primary mb-5">
        Our Courses
      </h1>

      <div className="row g-4">

        {courses.map((course, index) => (
          <div className="col-md-4" key={index}>

            <div className="course-card">

              <h3>{course.name}</h3>

              <p>{course.description}</p>

              <h6>Duration: {course.duration}</h6>

              <button className="btn btn-primary mt-3">
                Enroll Now
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Courses