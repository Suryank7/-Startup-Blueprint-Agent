import React from 'react';

const TypewriterEffect = ({ text, speed = 30 }) => {
  const [displayedText, setDisplayedText] = React.useState("");
  
  React.useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
        if (index < text.length) {
            setDisplayedText((prev) => prev + text.charAt(index));
            index++;
        } else {
            clearInterval(interval);
        }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  
  return <span>{displayedText}</span>;
};    
export default TypewriterEffect;
