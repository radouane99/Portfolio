import { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import BrandLogo from './BrandLogo';

const Preloader = () => {
  const { isDarkMode: dark } = useTheme();
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => setIsLoaded(true), 250);
          }, 100);
          return 100;
        }
        const remaining = 100 - prev;
        const increment = Math.min(remaining * 0.28 + 4, 15);
        return Math.min(prev + increment, 100);
      });
    }, 35);

    return () => clearInterval(timer);
  }, []);

  if (isLoaded) return null;

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-50 transition-opacity duration-300 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ backgroundColor: dark ? '#09090b' : '#fafafa' }}
    >
      <div className="flex flex-col items-center space-y-6 max-w-xs w-full px-8">
        <BrandLogo size="lg" showSubtitle={true} />
        <div
          className={`w-full h-1 rounded-full overflow-hidden ${
            dark ? 'bg-zinc-800' : 'bg-zinc-200'
          }`}
        >
          <div
            className="h-full rounded-full transition-all duration-150 ease-out bg-indigo-600"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div
          className={`text-[11px] font-mono tracking-widest uppercase ${
            dark ? 'text-zinc-500' : 'text-zinc-500'
          }`}
        >
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
};

export default Preloader;
