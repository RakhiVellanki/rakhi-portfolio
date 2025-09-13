import React, { useState } from 'react';
import './DropdownMenu.css';

const DropdownMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className={`dropdown-menu ${isOpen ? 'open' : ''}`}>
            <button className="menu-toggle" onClick={toggleMenu}>
                {isOpen ? 'Close Menu' : 'Open Menu'}
            </button>
            <nav className={`menu ${isOpen ? 'animate' : ''}`}>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/portfolio">Portfolio</a></li>
                    <li><a href="/everything-else">Everything Else</a></li>
                </ul>
            </nav>
        </div>
    );
};

export default DropdownMenu;