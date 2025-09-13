import React from 'react';
import AnimatedText from '../components/AnimatedText';
import Navbar from '../components/Navbar';
import './Home.css';

const Home: React.FC = () => {
    return (
        <div className="home">
            <Navbar />
            <div className="welcome-section">
                <AnimatedText />
            </div>
        </div>
    );
};

export default Home;