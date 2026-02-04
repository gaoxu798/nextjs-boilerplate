'use client';

import { useState, useEffect } from 'react';

type ScrollPosition = 'top' | 'middle' | 'bottom';

const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollPosition, setScrollPosition] = useState<ScrollPosition>('top');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);

      // Determine scroll position
      if (window.scrollY < 100) {
        setScrollPosition('top');
      } else if (window.scrollY > totalHeight - 200) {
        setScrollPosition('bottom');
      } else {
        setScrollPosition('middle');
      }

      // Hide progress bar at bottom
      setIsVisible(window.scrollY < totalHeight - 100);
    };

    const handleSmoothScroll = () => {
      if (scrollProgress > 80) {
        window.addEventListener('scroll', handleScroll, { passive: true });
      } else {
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial call
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrollProgress]);

  // Smooth scroll effects
  useEffect(() => {
    // Create intersection observer for scroll effects
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isVisible ? 'opacity-100' : 'opacity-0'
    } ${scrollPosition === 'top' ? 'bg-gradient-to-r from-blue-400 to-purple-400' : scrollPosition === 'middle' ? 'bg-white/30' : 'bg-gray-900/30'}`}
    >
      <div
        className="h-2 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      ></div>
      <div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse"
        style={{ width: `${scrollProgress}%` }}
      ></div>
    </div>
  );
};

export default ScrollProgress;