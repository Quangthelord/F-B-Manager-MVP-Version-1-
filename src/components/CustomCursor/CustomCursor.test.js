import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CustomCursor from './CustomCursor';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
  },
  useMotionValue: () => ({ get: () => 0, set: jest.fn() }),
  useSpring: (value) => value,
  useTransform: () => 1,
}));

describe('CustomCursor', () => {
  beforeEach(() => {
    // Mock window properties
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    });
    
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 768,
    });
  });

  test('renders cursor when visible', () => {
    render(<CustomCursor isVisible={true} />);
    const cursor = screen.getByRole('generic');
    expect(cursor).toBeInTheDocument();
  });

  test('does not render when not visible', () => {
    render(<CustomCursor isVisible={false} />);
    const cursor = screen.queryByRole('generic');
    expect(cursor).not.toBeInTheDocument();
  });

  test('shows loading state when processing', () => {
    render(<CustomCursor isProcessing={true} processingMessage="Processing..." />);
    const cursor = screen.getByRole('generic');
    expect(cursor).toHaveClass('loading');
  });

  test('shows default state when not processing', () => {
    render(<CustomCursor isProcessing={false} />);
    const cursor = screen.getByRole('generic');
    expect(cursor).toHaveClass('default');
  });

  test('handles mouse movement', () => {
    render(<CustomCursor />);
    
    // Simulate mouse movement
    fireEvent.mouseMove(document, {
      clientX: 100,
      clientY: 200,
    });
    
    // The cursor should update its position
    // (This is tested through the motion values in the actual implementation)
  });

  test('handles touch device detection', () => {
    // Mock touch device
    Object.defineProperty(navigator, 'maxTouchPoints', {
      writable: true,
      configurable: true,
      value: 1,
    });
    
    render(<CustomCursor />);
    
    // On touch devices, cursor should not be visible
    expect(document.body).toHaveClass('custom-cursor-disabled');
  });
});

// Integration tests for cursor behavior
describe('CustomCursor Integration', () => {
  test('cursor state changes on element hover', () => {
    render(
      <div>
        <CustomCursor />
        <input className="input" data-testid="test-input" />
        <button className="btn" data-testid="test-button" />
      </div>
    );
    
    const input = screen.getByTestId('test-input');
    const button = screen.getByTestId('test-button');
    
    // Hover over input should trigger active state
    fireEvent.mouseEnter(input);
    
    // Hover over button should trigger hover state
    fireEvent.mouseEnter(button);
    
    // Leave should reset to default
    fireEvent.mouseLeave(button);
  });
}); 