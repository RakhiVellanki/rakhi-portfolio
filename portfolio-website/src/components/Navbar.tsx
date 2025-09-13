import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="navbar">
            <div className="navbar-toggle" onClick={toggleMenu}>
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </div>
            <div className={`dropdown-menu ${isOpen ? 'open' : ''}`}>
                <Link to="/" className="dropdown-item" onClick={toggleMenu}>Home</Link>
                <Link to="/portfolio" className="dropdown-item" onClick={toggleMenu}>Portfolio</Link>
                <Link to="/everything-else" className="dropdown-item" onClick={toggleMenu}>Everything Else</Link>
            </div>
        </nav>
    );
};

export default Navbar;