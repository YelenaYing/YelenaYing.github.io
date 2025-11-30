import React, { useState, useEffect } from 'react';

interface NameTypewriterProps {
  nameEn: string;
  nameZh: string;
}

const NameTypewriter: React.FC<NameTypewriterProps> = ({ nameEn, nameZh }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isChinese, setIsChinese] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = isChinese ? nameZh : nameEn;
      
      setText(prev => 
        isDeleting 
          ? fullText.substring(0, prev.length - 1) 
          : fullText.substring(0, prev.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        // Finished typing one full name
        setTimeout(() => setIsDeleting(true), 2000); // Pause at end
      } else if (isDeleting && text === '') {
        // Finished deleting
        setIsDeleting(false);
        setIsChinese(!isChinese);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, isChinese, loopNum, nameEn, nameZh, typingSpeed]);

  return (
    <div className="h-12 flex items-center justify-center">
      <span 
        className={`text-4xl md:text-5xl font-bold tracking-tight ${
          isChinese ? 'font-song text-slate-800 dark:text-slate-100' : 'font-serif text-slate-900 dark:text-white'
        }`}
      >
        {text}
        <span className="animate-pulse text-gold-400">|</span>
      </span>
    </div>
  );
};

export default NameTypewriter;