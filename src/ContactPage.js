import React from 'react';
import './ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-container">
      <h2 className="contact-title">Get in Touch</h2>

      <div className="contact-info">
        <p><strong>Name:</strong>Kalpana Devi</p>
        <p><strong>Email:</strong> kalpanadevi@gmail.com </p>
        <p><strong>Phone:</strong> +91 9360450524</p>
        <p><strong>Location:</strong> Coimbatore , India</p>
        <div className="social-links">
          <a href="https://github.com/kalpana2205" target="_blank" rel="noopener noreferrer">GitHub</a><br/>
          <a href="https://www.linkedin.com/in/kalpanadevinatesan/" target="_blank" rel="noopener noreferrer" className='linkedin'>LinkedIn</a>
        </div>
      </div>

    </div>
  );
};

export default ContactPage;
