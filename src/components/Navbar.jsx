import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav>
            <div className="container nav-content">
                <Link to="/" className="logo">My Blog</Link>
                <Link to="/" className="read-link">Home</Link>
            </div>
        </nav>
    );
};

export default Navbar;
