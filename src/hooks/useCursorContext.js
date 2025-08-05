import { createContext, useContext, useState, useCallback } from 'react';

const CursorContext = createContext();

export const useCursorContext = () => {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error('useCursorContext must be used within a CursorProvider');
  }
  return context;
};

export const CursorProvider = ({ children }) => {
  const [cursorState, setCursorState] = useState('default');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState('Processing...');
  const [cursorText, setCursorText] = useState('');

  const updateCursorState = useCallback((newState) => {
    setCursorState(newState);
  }, []);

  const startProcessing = useCallback((message = 'Processing...') => {
    setIsProcessing(true);
    setProcessingMessage(message);
    setCursorState('loading');
  }, []);

  const stopProcessing = useCallback(() => {
    setIsProcessing(false);
    setProcessingMessage('Processing...');
    setCursorState('default');
  }, []);

  const setCursorTextMessage = useCallback((text) => {
    setCursorText(text);
  }, []);

  const value = {
    cursorState,
    isProcessing,
    processingMessage,
    cursorText,
    updateCursorState,
    startProcessing,
    stopProcessing,
    setCursorTextMessage,
  };

  return (
    <CursorContext.Provider value={value}>
      {children}
    </CursorContext.Provider>
  );
}; 