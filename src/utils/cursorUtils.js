// Utility functions for cursor behavior and performance optimization

// Throttle function for performance optimization
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Debounce function for cursor state changes
export const debounce = (func, delay) => {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
};

// Detect if element is interactive
export const isInteractiveElement = (element) => {
  if (!element) return false;
  
  const tagName = element.tagName.toLowerCase();
  const className = element.className || '';
  
  // Check by tag name
  const interactiveTags = ['input', 'textarea', 'button', 'select', 'a'];
  if (interactiveTags.includes(tagName)) return true;
  
  // Check by class name
  const interactiveClasses = ['btn', 'button', 'dropdown', 'schedule-item', 'staff-card', 'input'];
  return interactiveClasses.some(cls => className.includes(cls));
};

// Get cursor state based on element
export const getCursorStateForElement = (element) => {
  if (!element) return 'default';
  
  const tagName = element.tagName.toLowerCase();
  const className = element.className || '';
  
  if (tagName === 'input' || tagName === 'textarea' || className.includes('input')) {
    return 'active';
  } else if (tagName === 'button' || className.includes('btn') || className.includes('button')) {
    return 'hover';
  } else if (tagName === 'select' || className.includes('dropdown')) {
    return 'hover';
  } else if (className.includes('schedule-item') || className.includes('staff-card')) {
    return 'hover';
  }
  
  return 'default';
};

// Get cursor text based on element
export const getCursorTextForElement = (element) => {
  if (!element) return '';
  
  const tagName = element.tagName.toLowerCase();
  const className = element.className || '';
  
  if (tagName === 'input' || tagName === 'textarea' || className.includes('input')) {
    return 'Enter staff details...';
  } else if (tagName === 'button' || className.includes('btn') || className.includes('button')) {
    return 'Click to submit';
  } else if (tagName === 'select' || className.includes('dropdown')) {
    return 'Select option';
  } else if (className.includes('schedule-item') || className.includes('staff-card')) {
    return 'Edit schedule';
  }
  
  return '';
};

// Detect touch device
export const isTouchDevice = () => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

// Performance monitoring for cursor updates
export const createPerformanceMonitor = () => {
  let frameCount = 0;
  let lastTime = performance.now();
  
  return {
    trackFrame: () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        console.log(`Cursor FPS: ${fps}`);
        frameCount = 0;
        lastTime = currentTime;
      }
    },
    
    reset: () => {
      frameCount = 0;
      lastTime = performance.now();
    }
  };
};

// Cursor position smoothing
export const smoothCursorPosition = (currentPos, targetPos, smoothingFactor = 0.1) => {
  return {
    x: currentPos.x + (targetPos.x - currentPos.x) * smoothingFactor,
    y: currentPos.y + (targetPos.y - currentPos.y) * smoothingFactor
  };
};

// Check if cursor should be visible
export const shouldShowCursor = (element) => {
  if (!element) return true;
  
  // Hide cursor for certain elements
  const hideCursorClasses = ['no-cursor', 'cursor-hidden'];
  const className = element.className || '';
  
  return !hideCursorClasses.some(cls => className.includes(cls));
}; 