import React from 'react';
import './ProjectPage.css';

const internshipProjects = [
   {
    title: "STOP WATCH",
    description: "A functional stopwatch application built with React that allows users to start, stop, and reset the timer. Uses React hooks like useState and useEffect to manage time and control intervals. Designed with a clean UI for accurate and responsive time tracking.",
    link: "https://github.com/kalpana2205/Stop-Watch",
    technologies: ["React", "CSS", "JavaScript"]
  },
  {
    title: "REGULAR CALCULATOR",
    description: "The Regular Calculator is a React-based application that performs basic arithmetic operations such as addition, subtraction, multiplication, and division. It utilizes React’s component-based structure and useState hook to manage dynamic input and output. The interface is responsive and updates results in real time as users interact. ",
    link: "https://github.com/kalpana2205/Regular-Calculator",
    technologies: ["React", "CSS", "JavaScript"]
  },
  {
    title: "BMI CALCULATOR",
    description: "The BMI Calculator is a React-based application that calculates a user's Body Mass Index using their weight and height inputs. It provides instant feedback on health status such as underweight, normal, or overweight. The app features a clean UI and real-time results for better user experience.",
    link: "https://github.com/kalpana2205/BMI-calculator",
    technologies: ["REACT", "CSS","JAVASCRIPT" ]
  },
  
  {
    title: "AGE CALCULATOR",
    description: "A simple and interactive age calculator built using React. Users can input their date of birth to instantly calculate and display their exact age in years, months, and days. Utilizes React state and event handling for real-time updates and user-friendly interaction.",
    link: "https://github.com/kalpana2205/Age-Calculator",
    technologies: ["React", "CSS", "JavaScript"]
  },
   {
    title: "Celsius-to-Fahrenheit-Converter",
    description: "A simple React-based temperature converter that allows users to convert values from Celsius to Fahrenheit in real-time. It provides an intuitive input field and instantly displays the converted result. The project demonstrates the use of state management and dynamic rendering in React. Ideal for understanding basic component interaction and form handling.",
    link: "https://github.com/kalpana2205/Celsius-to-Fahrenheit-Converter",
    technologies: ["React", "CSS", "JavaScript"]
  }
  
];

const collegeProjects = [
  {
    title: "BLOOD BANK AND DONOR MANAGEMENT SYSTEM",
    description:
      "A comprehensive web application that tracks blood inventory in real-time, manages donor details and donation history, and automates eligibility checks. The system generates stock and donor reports while simplifying inventory and billing operations.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "WAMP Server"]
  },
  {
    title: "PRICE PREDICTION OF USED CARS USING SUPERVISED MACHINE LEARNING",
    description:
      "A machine learning project that predicts the price of used cars based on features like year, fuel type, transmission, and more.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Jupyter Notebook"]
  }
];

const ProjectPage = () => {
  return (
    <div className="project-container">
      <h1 className="project-title">My Projects</h1>

      {/* Internship Projects */}
      <div className="project-section">
        <h2 className="section-title">💼 Internship Projects</h2>
        <div className="project-list">
          {internshipProjects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                View on GitHub
              </a>
              <div className="tech-used">
                <strong>Technologies Used:</strong>
                <ul className="tech-list">
                  {project.technologies.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* College Projects */}
      <div className="project-section">
        <h2 className="section-title">🎓 College Projects</h2>
        <div className="project-list">
          {collegeProjects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  View on GitHub
                </a>
              )}
              <div className="tech-used">
                <strong>Technologies Used:</strong>
                <ul className="tech-list">
                  {project.technologies.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
