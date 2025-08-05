# F&B Team Scheduler - Custom Cursor Platform

A sophisticated SaaS platform designed for F&B industry team leaders to manage staff scheduling using Large Language Models (LLM) with an advanced custom cursor functionality.

## 🎯 Features

### Custom Cursor Functionality
- **Real-time mouse tracking** with smooth animations using Framer Motion
- **Dynamic state management** for different interaction types:
  - `active` - Text input fields for staff details
  - `hover` - Buttons, dropdowns, and interactive elements
  - `loading` - LLM processing states with animated feedback
  - `default` - Neutral state for non-interactive areas
- **Performance optimized** with throttled mouse events and requestAnimationFrame
- **Touch device compatibility** - Automatically disables on mobile/tablet devices
- **Contextual tooltips** that provide helpful guidance during interactions

### Scheduling Platform
- **Free-form staff input** - Enter detailed staff descriptions and skills
- **Constraint management** - Specify scheduling requirements and preferences
- **LLM integration** - AI-powered schedule generation
- **Real-time updates** - Instant schedule modifications and adjustments
- **Responsive design** - Works seamlessly across all device sizes

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd f-b-scheduler
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎨 Custom Cursor Implementation

### Core Components

#### `CustomCursor.js`
The main cursor component with the following features:
- **Smooth movement** using Framer Motion springs
- **State-based styling** with different colors and animations
- **Performance optimization** with throttled event handling
- **Touch device detection** and automatic disabling

#### `CursorProvider.js`
Global cursor state management:
- **Context-based state** management across the application
- **Dynamic element detection** for interactive components
- **Mutation observer** for handling dynamic content changes

#### `cursorUtils.js`
Utility functions for cursor behavior:
- **Performance monitoring** with FPS tracking
- **Element detection** for interactive components
- **Smoothing algorithms** for cursor movement
- **Device detection** for touch vs mouse input

### Usage Example

```jsx
import CustomCursor from './components/CustomCursor/CustomCursor';

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  
  return (
    <div>
      <CustomCursor 
        isProcessing={isProcessing}
        processingMessage="Generating optimal schedule..."
      />
      {/* Your application content */}
    </div>
  );
}
```

## 🔧 Technical Specifications

### Performance Optimizations
- **Throttled mouse events** (16ms intervals for ~60fps)
- **RequestAnimationFrame** for smooth animations
- **Debounced state changes** to prevent excessive updates
- **Efficient DOM queries** with cached selectors

### Browser Compatibility
- **Modern browsers** (Chrome, Firefox, Safari, Edge)
- **Touch device support** with automatic fallback
- **Responsive design** for all screen sizes

### State Management
- **React Context** for global cursor state
- **Local state** for component-specific behavior
- **Event-driven updates** for real-time responsiveness

## 🎯 Cursor States

### Default State
- **Color**: Purple gradient (`#667eea` to `#764ba2`)
- **Size**: 20px diameter
- **Behavior**: Smooth following with spring animation

### Active State (Text Input)
- **Color**: Blue gradient (`#667eea` to `#764ba2`)
- **Size**: Scaled to 1.5x
- **Text**: "Enter staff details..."
- **Behavior**: Enhanced focus with larger size

### Hover State (Interactive Elements)
- **Color**: Cyan gradient (`#4facfe` to `#00f2fe`)
- **Size**: Normal size
- **Text**: Context-specific messages
- **Behavior**: Smooth transitions with tooltips

### Loading State (LLM Processing)
- **Color**: Pink gradient (`#f093fb` to `#f5576c`)
- **Size**: Pulsing animation
- **Text**: Custom processing message
- **Behavior**: Animated pulse with loading indicator

## 🛠️ Customization

### Styling Custom Cursor
```jsx
// Modify cursor appearance in CustomCursor.js
const CursorContainer = styled(motion.div)`
  // Custom styles here
  background: ${props => {
    switch (props.cursorState) {
      case 'active':
        return 'your-custom-gradient';
      // ... other states
    }
  }};
`;
```

### Adding New Interactive Elements
```jsx
// Add new element detection in cursorUtils.js
export const getCursorStateForElement = (element) => {
  const className = element.className || '';
  
  if (className.includes('your-new-class')) {
    return 'hover';
  }
  // ... existing logic
};
```

### Performance Tuning
```jsx
// Adjust throttle timing in cursorUtils.js
export const throttle = (func, limit) => {
  // Modify limit for different performance requirements
  // Default: 16ms for 60fps
};
```

## 📱 Mobile Support

The custom cursor automatically detects touch devices and:
- **Disables custom cursor** on touch devices
- **Shows default cursor** for better mobile UX
- **Maintains functionality** without cursor interference
- **Responsive design** for all screen sizes

## 🔍 Debugging

### Performance Monitoring
```javascript
import { createPerformanceMonitor } from './utils/cursorUtils';

const monitor = createPerformanceMonitor();
// FPS will be logged to console
```

### State Debugging
```javascript
import { useCursorContext } from './hooks/useCursorContext';

const { cursorState, isProcessing } = useCursorContext();
console.log('Current cursor state:', cursorState);
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
```bash
# Add to .env file
REACT_APP_API_URL=your-api-endpoint
REACT_APP_LLM_ENDPOINT=your-llm-service
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

---

**Built with ❤️ for the F&B industry** 