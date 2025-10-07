import React from 'react'
import { useState } from 'react'

const ContactForm = ({ provider, onClose }) => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })

  const [submitted, setSubmitted] = useState(false)


  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }
  return (
    <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999
      }}
    >
      <div style={{
          background: "white",
          borderRadius: "12px",
          padding: "2rem",
          width: "90%",
          maxWidth: "400px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          textAlign: "center"
        }}>
        <form onSubmit={handleSubmit} id="my-contact">
          <h2>Contact {provider?.name}</h2>
          <input
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <input
            placeholder="Your email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <textarea
            placeholder="Your message"
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
          />
          <button type="submit">Send Message</button>
          {submitted ? <div>Message sent to {provider?.name}!</div> : <div></div>}
          <button type="button" onClick={() => onClose()}>Close</button>
        </form>
      </div>
    </div>
  )
}


export default ContactForm