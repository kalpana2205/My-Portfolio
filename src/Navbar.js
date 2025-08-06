import React from 'react';
import './Navbar.css'; 

const Navbar = () => {
  return (
    <div className='navbarpage1'>
      <h1 className='logo'>WEB DEVELOPER</h1>
      <div className='navbarbutton'>
         <button className='nav-btn' onClick={() => window.location.href='/'}>HOME</button>
        <button className='nav-btn' onClick={() => window.location.href='/Resume'}>RESUME</button>
        <button className='nav-btn' onClick={() => window.location.href='/skills'}>SKILL</button>
        <button className='nav-btn' onClick={() => window.location.href='/projects'}>PROJECTS</button>
        <button className='nav-btn' onClick={() => window.location.href='/contact'}>CONTACT</button>
      </div>
    </div>
  );
};

export default Navbar;
