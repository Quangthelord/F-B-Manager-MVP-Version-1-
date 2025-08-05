import React, { useEffect, useState } from 'react';
import CustomCursor from './CustomCursor';
import { useCursorContext } from '../../hooks/useCursorContext';
import { isTouchDevice, throttle } from '../../utils/cursorUtils';

const CursorProvider = ({ children }) => {
  const { updateCursorState, setCursorTextMessage } = useCursorContext();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if device supports touch
    if (isTouchDevice()) {
      document.body.classList.add('custom-cursor-disabled');
      setIsVisible(false);
      return;
    }

    // Enable custom cursor for desktop devices
    document.body.classList.remove('custom-cursor-disabled');
    setIsVisible(true);

    // Throttled mouse move handler for performance
    const throttledMouseMove = throttle((e) => {
      // Update cursor position is handled by CustomCursor component
    }, 16); // ~60fps

    // Global mouse event listeners
    const handleMouseMove = (e) => {
      throttledMouseMove(e);
    };

    const handleMouseEnter = (e) => {
      const target = e.target;
      const tagName = target.tagName.toLowerCase();
      const className = target.className || '';
      
      // Determine cursor state based on element type
      if (tagName === 'input' || tagName === 'textarea' || className.includes('input')) {
        updateCursorState('active');
        setCursorTextMessage('Enter staff details...');
      } else if (tagName === 'button' || className.includes('btn') || className.includes('button')) {
        updateCursorState('hover');
        setCursorTextMessage('Click to submit');
      } else if (tagName === 'select' || className.includes('dropdown')) {
        updateCursorState('hover');
        setCursorTextMessage('Select option');
      } else if (className.includes('schedule-item') || className.includes('staff-card')) {
        updateCursorState('hover');
        setCursorTextMessage('Edit schedule');
      } else {
        updateCursorState('default');
        setCursorTextMessage('');
      }
    };

    const handleMouseLeave = () => {
      updateCursorState('default');
      setCursorTextMessage('');
    };

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    
    // Add listeners to interactive elements
    const addInteractiveListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'input, textarea, button, select, [class*="btn"], [class*="button"], [class*="dropdown"], [class*="schedule-item"], [class*="staff-card"]'
      );
      
      interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', handleMouseEnter);
        element.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Initial setup with delay to ensure DOM is ready
    const timeoutId = setTimeout(addInteractiveListeners, 100);

    // Handle dynamic content changes
    const observer = new MutationObserver(() => {
      // Re-add listeners for new elements
      setTimeout(addInteractiveListeners, 50);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeoutId);
      observer.disconnect();
      
      // Remove listeners from all interactive elements
      const interactiveElements = document.querySelectorAll(
        'input, textarea, button, select, [class*="btn"], [class*="button"], [class*="dropdown"], [class*="schedule-item"], [class*="staff-card"]'
      );
      
      interactiveElements.forEach(element => {
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [updateCursorState, setCursorTextMessage]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      // Re-check touch device on resize
      if (isTouchDevice()) {
        document.body.classList.add('custom-cursor-disabled');
        setIsVisible(false);
      } else {
        document.body.classList.remove('custom-cursor-disabled');
        setIsVisible(true);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {isVisible && <CustomCursor />}
      {children}
    </>
  );
};

export default CursorProvider; 