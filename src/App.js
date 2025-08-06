import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FirstPage from './FirstPage';
import SkillPage from './SkillPage';
import ContactPage from './ContactPage';
import Navbar from './Navbar';
import ProjectPage from './ProjectPage';
import ResumePage from './ResumePage';


function App() {
  return (
     <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<FirstPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/skills" element={<SkillPage />} />
        <Route path="/projects" element={<ProjectPage />} />
       <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
