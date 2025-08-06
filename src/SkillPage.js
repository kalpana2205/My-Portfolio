import React from 'react';
import './SkillPage.css';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGithub, FaMobileAlt, FaPalette } from 'react-icons/fa';

const SkillPage = () => {
  const skills = [
    { name: 'HTML5', icon: <FaHtml5 color="#e34c26" /> },
    { name: 'CSS3', icon: <FaCss3Alt color="#2965f1" /> },
    { name: 'JavaScript', icon: <FaJs color="#f7df1e" /> },
    { name: 'React JS', icon: <FaReact color="#61dbfb" /> },
    { name: 'Bootstrap', icon: <FaBootstrap color="#563d7c" /> },
    { name: 'Git & GitHub', icon: <FaGithub color="#000" /> },
    { name: 'Responsive Design', icon: <FaMobileAlt color="#4caf50" /> },
    { name: 'UI/UX Basics', icon: <FaPalette color="#ff4081" /> },
  ];

  return (
    <div className="skill-section">
      <h2 className="skill-title">🚀 My Skills</h2>
      <div className="skill-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillPage;
