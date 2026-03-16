import React from 'react';
import logoFood from '../../assets/foodi-img.jpg';
import './Navbar.css'

const Navbar = () => {
    return (
        <div className='navBar'>
           

           <div className='left-side'>
              <img src={logoFood} alt="" />
              <h4>MealDB Api</h4>
          </div> 
            <div className='right-side'>
             <ul>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Email</li>
                <li>Blog</li>
             </ul>
            </div>
            </div>
        
    );
};

export default Navbar;