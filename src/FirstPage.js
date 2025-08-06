import React from 'react';
import myphoto1 from "./Photo/kalpanad.jpg";


const FirstPage = () => {
  return (
    <div className="container">

      {/* Hero Section */}
      <div className='firstcontentimage'>
        <div className='text-content'>
          <h3 className='fade-in'>Hello, This is.....</h3>
          <h1 className='slide-in name-highlight'>KALPANA DEVI N</h1>
          <h2 className='typewriter'>I am a Web Developer</h2>
         <p className='fade-in-delay'>I create user-friendly and attractive web pages using modern technologies.</p>
        <p className='fade-in-delay'>
  I craft responsive, accessible, and visually engaging websites using modern web technologies to deliver seamless user experiences.
</p>

        </div>

        <div className='image-wrapper'>
          <img src={myphoto1} alt="Kalpana Devi" className='kalpana bounce' />
        </div>
      </div>



      {/* About or Services Section */}
<div className='about-section'>
  <h2 className='fade-in'>What I Do</h2>
  <p className='fade-in-delay'>
    I design and develop responsive websites that are fast, easy to use, and built with best practices.
    My focus is on crafting user-friendly interfaces, clean code, and scalable frontend solutions.
  </p>
  <ul className='fade-in-delay'>
    <li>✔ Frontend Development (React, HTML, CSS, JS)</li>
    <li>✔ Responsive Web Design </li>
    <li>✔ UI/UX Focused Implementation</li>
    <li>✔ Version Control with Git & GitHub</li>
  </ul>
</div>

{/* Contact Section */}
<div className='contact-section'>
  <h2 className='slide-in'>Get in Touch</h2>
  <p className='fade-in-delay'>Feel free to reach out for collaborations or just a friendly hello 👋</p>
  <div className='contact-info'>
    <p>📧 Email: kalpanadevinatesan@example.com</p>
    <p>🌐 Portfolio :  </p>
    <p>💼 LinkedIn : <a href="https://www.linkedin.com/in/kalpanadevinatesan/">kalpanadeviinkedin</a> </p>
    <p>👨‍💻 GitHub :<a href="https://github.com/kalpana2205">kalpana2205github</a></p>
  </div>
</div>


    </div>
  );
}

export default FirstPage;
