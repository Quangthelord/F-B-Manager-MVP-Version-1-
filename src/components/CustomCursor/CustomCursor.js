import React, { useEffect, useRef, useState, useCallback } from 'react';
import styled from 'styled-components';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const CursorContainer = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 20px;
  height: 20px;
  background: ${props => {
    switch (props.cursorState) {
      case 'active':
        return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
      case 'loading':
        return 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
      case 'hover':
        return 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
      default:
        return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
  }};
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transition: all 0.1s ease;
  transform: translate(-50%, -50%);
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 8px;
    height: 8px;
    background: white;
    border-radius: 50%;
    transform: translate(-50%, -50%);
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: ${props => props.cursorState === 'loading' ? '40px' : '30px'};
    height: ${props => props.cursorState === 'loading' ? '40px' : '30px'};
    border: 2px solid ${props => {
      switch (props.cursorState) {
        case 'active':
          return '#667eea';
        case 'loading':
          return '#f093fb';
        case 'hover':
          return '#4facfe';
        default:
          return '#667eea';
      }
    }};
    border-radius: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.3;
    animation: ${props => props.cursorState === 'loading' ? 'pulse 1.5s infinite' : 'none'};
  }
  
  @keyframes pulse {
    0% {
      transform: translate(-50%, -50%) scale(1);
      opacity: 0.3;
    }
    50% {
      transform: translate(-50%, -50%) scale(1.2);
      opacity: 0.1;
    }
    100% {
      transform: translate(-50%, -50%) scale(1);
      opacity: 0.3;
    }
  }
`;

const CursorText = styled(motion.div)`
  position: absolute;
  top: 25px;
  left: 0;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
  pointer-events: none;
  z-index: 10000;
`;

const CustomCursor = ({ isProcessing = false, processingMessage = "Processing..." }) => {
  const cursorRef = useRef(null);
  const [cursorState, setCursorState] = useState('default');
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  
  // Motion values for smooth cursor movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Spring animations for smooth movement
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);
  
  // Transform for cursor scale based on state
  const cursorScale = useTransform(
    cursorX,
    [0, window.innerWidth],
    [1, cursorState === 'active' ? 1.5 : 1]
  );

  // Handle mouse movement
  const handleMouseMove = useCallback((e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
    setIsVisible(true);
  }, [mouseX, mouseY]);

  // Handle mouse enter/leave for interactive elements
  const handleMouseEnter = useCallback((e) => {
    const target = e.target;
    const tagName = target.tagName.toLowerCase();
    const className = target.className || '';
    
    // Determine cursor state based on element type
    if (tagName === 'input' || tagName === 'textarea' || className.includes('input')) {
      setCursorState('active');
      setCursorText('Enter staff details...');
    } else if (tagName === 'button' || className.includes('btn') || className.includes('button')) {
      setCursorState('hover');
      setCursorText('Click to submit');
    } else if (tagName === 'select' || className.includes('dropdown')) {
      setCursorState('hover');
      setCursorText('Select option');
    } else if (className.includes('schedule-item') || className.includes('staff-card')) {
      setCursorState('hover');
      setCursorText('Edit schedule');
    } else {
      setCursorState('default');
      setCursorText('');
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setCursorState('default');
    setCursorText('');
  }, []);

  // Handle loading state
  useEffect(() => {
    if (isProcessing) {
      setCursorState('loading');
      setCursorText(processingMessage);
    } else {
      setCursorState('default');
      setCursorText('');
    }
  }, [isProcessing, processingMessage]);

  // Add event listeners
  useEffect(() => {
    const addEventListeners = () => {
      document.addEventListener('mousemove', handleMouseMove);
      
      // Add listeners to interactive elements
      const interactiveElements = document.querySelectorAll(
        'input, textarea, button, select, [class*="btn"], [class*="button"], [class*="dropdown"], [class*="schedule-item"], [class*="staff-card"]'
      );
      
      interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', handleMouseEnter);
        element.addEventListener('mouseleave', handleMouseLeave);
      });
      
      // Handle document visibility changes
      const handleVisibilityChange = () => {
        if (document.hidden) {
          setIsVisible(false);
        }
      };
      
      document.addEventListener('visibilitychange', handleVisibilityChange);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        
        interactiveElements.forEach(element => {
          element.removeEventListener('mouseenter', handleMouseEnter);
          element.removeEventListener('mouseleave', handleMouseLeave);
        });
      };
    };

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(addEventListeners, 100);
    
    return () => clearTimeout(timeoutId);
  }, [handleMouseMove, handleMouseEnter, handleMouseLeave]);

  // Handle touch devices
  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
      // Disable custom cursor on touch devices
      document.body.classList.add('custom-cursor-disabled');
      setIsVisible(false);
    } else {
      document.body.classList.remove('custom-cursor-disabled');
    }
  }, []);

  // Performance optimization: Throttle mouse events
  useEffect(() => {
    let ticking = false;
    
    const updateCursorPosition = (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleMouseMove(e);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    document.addEventListener('mousemove', updateCursorPosition);
    
    return () => {
      document.removeEventListener('mousemove', updateCursorPosition);
    };
  }, [handleMouseMove]);

  if (!isVisible) return null;

  return (
    <>
      <CursorContainer
        ref={cursorRef}
        style={{
          x: cursorX,
          y: cursorY,
          scale: cursorScale,
        }}
        cursorState={cursorState}
        animate={{
          scale: cursorState === 'loading' ? [1, 1.2, 1] : 1,
        }}
        transition={{
          duration: cursorState === 'loading' ? 1.5 : 0.1,
          repeat: cursorState === 'loading' ? Infinity : 0,
        }}
      />
      {cursorText && (
        <CursorText
          style={{
            x: cursorX,
            y: cursorY,
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          {cursorText}
        </CursorText>
      )}
    </>
  );
};

export default CustomCursor; 