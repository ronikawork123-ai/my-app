import React, { useState } from 'react'

function Contact() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    alert("Thank you! Your message has been submitted.")

    setForm({
      name: '',
      email: '',
      phone: '',
      message: ''
    })
  }

  return (
    <div className="container py-5">

      <h1 className="text-center text-primary fw-bold mb-5">
        Contact Us
      </h1>

      <div className="row justify-content-center">

        <div className="col-md-7">

          <form className="contact-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="form-control mb-3"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="form-control mb-3"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Mobile Number"
              className="form-control mb-3"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              className="form-control mb-3"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button className="btn btn-primary w-100">
              Submit Message
            </button>

          </form>

        </div>

      </div>
    </div>
  )
}

export default Contact