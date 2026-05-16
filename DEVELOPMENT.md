# StyleDrive - React Native Mobile Application

A professional React Native/Expo mobile application for on-demand barber services with real-time bidding, location tracking, and service management.

## 📱 Features

### 7 Core Screens

1. **Splash Screen** - App initialization with branding
2. **Welcome/Auth Screen** - User authentication and signup
3. **Client Home** - Browse barbers, view offers, search functionality
4. **Create Request** - Set service preferences and price offer
5. **Live Bidding** - Real-time barber bidding interface
6. **Active Trip/Service** - Real-time tracking and service updates
7. **Profile** - User account management and history

### Key Features

- 🎨 **Dark Theme Design** - Modern UI with emerald green accents
- 📍 **Location Services** - Real-time barber location tracking
- 💰 **Dynamic Pricing** - Price negotiation and bidding system
- ⭐ **Rating System** - User and barber ratings and reviews
- 🔔 **Real-time Notifications** - Live bid updates
- 💳 **Payment Management** - Multiple payment methods
- 📱 **Bottom Tab Navigation** - Easy navigation between Home, Trips, and Profile
- 🏗️ **Redux State Management** - Centralized state management

## 🎨 Design System

### Colors
- **Primary**: `#00C853` (Emerald Green)
- **Background**: `#0A0A0A` (Deep Black)
- **Surface**: `#141414` (Dark Charcoal)
- **Text Primary**: `#FFFFFF` (White)

### Typography
- Heading 1: 32px, Bold (700)
- Heading 2: 24px, Bold (700)
- Heading 3: 20px, Semi-bold (600)
- Body: 16px, Normal (400)
- Caption: 12px, Normal (400)

## 📁 Project Structure

```
StyleDrive/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.js
│   │   ├── Header.js
│   │   ├── Input.js
│   │   ├── Card.js
│   │   ├── Badge.js
│   │   ├── BottomSheet.js
│   │   ├── PriceInput.js
│   │   └── index.js
│   ├── screens/             # App screens
│   │   ├── SplashScreen.js
│   │   ├── WelcomeScreen.js
│   │   ├── ClientHomeScreen.js
│   │   ├── CreateRequestScreen.js
│   │   ├── LiveBiddingScreen.js
│   │   ├── ActiveTripScreen.js
│   │   ├── ProfileScreen.js
│   │   └── index.js
│   ├── navigation/          # Navigation configuration
│   │   ├── AuthNavigator.js
│   │   ├── AppNavigator.js
│   │   └── index.js
│   ├── redux/               # State management
│   │   ├── store.js
│   │   ├── authSlice.js
│   │   ├── tripSlice.js
│   │   └── requestSlice.js
│   ├── theme/               # Design tokens
│   │   ├── colors.js
│   │   ├── typography.js
│   │   ├── spacing.js
│   │   └── index.js
│   ├── utils/               # Utility functions
│   │   ├── helpers.js
│   │   ├── storage.js
│   │   ├── api.js
│   │   └── index.js
│   └── assets/              # Images, fonts, etc.
├── App.js                   # Root component
├── index.js                 # App entry point
├── app.json                 # Expo configuration
├── package.json             # Dependencies
├── babel.config.js          # Babel configuration
├── metro.config.js          # Metro bundler configuration
└── jest.config.js           # Jest testing configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator or Android Emulator

### Installation

1. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

3. **Run on device/simulator**
   - **iOS**: Press `i` in the terminal or `npm run ios`
   - **Android**: Press `a` in the terminal or `npm run android`
   - **Web**: Press `w` in the terminal or `npm run web`

## 📦 Dependencies

### Core
- `react` - UI library
- `react-native` - Cross-platform mobile development
- `expo` - Managed React Native platform

### Navigation
- `@react-navigation/native` - Navigation framework
- `@react-navigation/native-stack` - Stack navigator
- `@react-navigation/bottom-tabs` - Tab navigator
- `react-native-gesture-handler` - Gesture handling
- `react-native-safe-area-context` - Safe area support

### State Management
- `@reduxjs/toolkit` - Redux state management
- `react-redux` - React bindings for Redux

### UI & Icons
- `react-native-vector-icons` - Icon library
- `react-native-screens` - Native screen containers
- `react-native-reanimated` - Animation library
- `@gorhom/bottom-sheet` - Bottom sheet component
- `lottie-react-native` - Animations

### Services & Utils
- `@react-native-async-storage/async-storage` - Persistent storage
- `axios` - HTTP client (for API calls)
- `react-native-maps` - Maps integration
- `zod` - Schema validation
- `i18next` - Internationalization

## 🔄 Navigation Flow

```
Splash
  ↓
Welcome (Auth/SignUp)
  ↓
ClientHome (Tabs)
  ├── Home Stack
  │   ├── ClientHomeScreen
  │   ├── CreateRequestScreen
  │   ├── LiveBiddingScreen
  │   └── ActiveTripScreen
  ├── Active Trip
  └── Profile
```

## 🎯 Component Documentation

### Button Component
```jsx
<Button
  title="Book Now"
  onPress={() => handleBook()}
  variant="primary" // primary, secondary, tertiary
  size="md"         // sm, md, lg
  loading={false}
  disabled={false}
/>
```

### Card Component
```jsx
<Card
  title="Barber Name"
  subtitle="Subtitle text"
  badge="Featured"
  badgeColor={colors.primary}
  rating={4.8}
  distance="0.5 miles"
  price={35}
  onPress={() => handlePress()}
/>
```

### Input Component
```jsx
<Input
  placeholder="Enter text"
  value={text}
  onChangeText={setText}
  icon="search"
  multiline={false}
/>
```

## 🛠️ Development

### Coding Standards
- Follow React and React Native best practices
- Use functional components with hooks
- Implement proper error handling
- Write descriptive variable and function names
- Use TypeScript for type safety (optional)

### State Management
- Use Redux for global state (auth, trips, requests)
- Use local state for component-specific data
- Use Redux Slices with Redux Toolkit

### Styling
- Use StyleSheet from React Native
- Leverage theme tokens (colors, spacing, typography)
- Maintain consistent spacing and sizing

## 📱 Screen Details

### Splash Screen
- 3-second loading animation
- Branding display
- Auto-transition to Welcome

### Welcome Screen
- Email/Password authentication
- Sign-up form with validation
- Social media login options
- Remember me functionality

### Client Home Screen
- Search barbers
- Filter options (Nearby, Top Rated, Affordable)
- View special offers
- Browse available barbers with ratings
- Map view placeholder

### Create Request Screen
- Select service type
- Set price offer
- Add special requests
- Choose time slot
- Request summary

### Live Bidding Screen
- Real-time bid updates
- Barber information cards
- Accept bid functionality
- Bid details expansion

### Active Trip Screen
- Live location tracking map
- ETA countdown
- Barber contact options
- Service progress timeline
- Payment summary

### Profile Screen
- User information
- Account settings
- Payment methods
- Preferences (Notifications, Dark Mode, Location)
- Service history with ratings
- Help & Support links
- Logout/Delete account options

## 🔐 Security Considerations

- Store auth tokens securely with AsyncStorage
- Validate all user inputs
- Use HTTPS for API calls
- Implement proper error handling
- Handle token expiration gracefully

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Generate coverage report
npm test -- --coverage
```

## 📊 Performance Optimization

- Lazy load screens using React Navigation
- Memoize components to prevent unnecessary re-renders
- Use FlatList for large lists
- Optimize images and assets
- Implement code splitting

## 🐛 Troubleshooting

### Build Issues
- Clear cache: `expo start -c`
- Reset node_modules: `rm -rf node_modules && npm install`
- Clear Expo cache: `expo start --clear`

### Navigation Issues
- Ensure all screens are properly registered
- Check navigation params are passed correctly
- Verify Redux store is properly initialized

### Performance Issues
- Use React DevTools Profiler
- Check for unnecessary re-renders
- Monitor memory usage with React Native Debugger

## 📝 API Integration

The app uses Redux for state management and AsyncStorage for persistence. API integration is set up in `src/utils/api.js` with Axios interceptors for:
- Automatic token injection
- Error handling
- Request/response transformation

## 🚀 Deployment

### iOS
```bash
eas build --platform ios
eas submit --platform ios
```

### Android
```bash
eas build --platform android
eas submit --platform android
```

### Web
```bash
npm run web
# Deploy to hosting service
```

## 📄 License

MIT License - Feel free to use this template for your projects.

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request
4. Follow code style guidelines

## 📞 Support

For support, issues, or questions, please contact the development team or create an issue in the repository.

---

**Built with ❤️ using React Native & Expo**
