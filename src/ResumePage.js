import React from 'react';
import './Resume.css'; 
import Image1 from './Photo/resume.png';

const ResumePage = () => {
  return (
    <div className="resume-container">
      <h1 className="resume-title">My Resume</h1>
      
      <div className="resume-image-wrapper">
        <img src={Image1} alt="Resume Preview" className="resume-img" />
      </div>

      <a 
        href={Image1} 
        download="Kalpana_Resume.png" 
        className="download-btn"
      >
        Download Resume
      </a>
    </div>
  );
};

export default ResumePage;
