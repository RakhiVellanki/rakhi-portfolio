import React, { useEffect, useState } from 'react';
import './AnimatedText.css';

const AnimatedText: React.FC = () => {
    const [text, setText] = useState('');
    const fullText = 'Welcome to Rakhi';
    const [isBlinking, setIsBlinking] = useState(true);

    useEffect(() => {
        let index = 0;
        const typingInterval = setInterval(() => {
            if (index < fullText.length) {
                setText((prev) => prev + fullText[index]);
                index++;
            } else {
                clearInterval(typingInterval);
            }
        }, 150);

        return () => clearInterval(typingInterval);
    }, []);

    useEffect(() => {
        const blinkInterval = setInterval(() => {
            setIsBlinking((prev) => !prev);
        }, 500);

        return () => clearInterval(blinkInterval);
    }, []);

    return (
        <div className="animated-text">
            <h1>{text}<span className={`cursor ${isBlinking ? 'blink' : ''}`}>|</span></h1>
        </div>
    );
};

export default AnimatedText;