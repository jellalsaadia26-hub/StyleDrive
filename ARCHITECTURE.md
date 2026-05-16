# StyleDrive Architecture Guide

## System Overview

StyleDrive is a React Native mobile application built with Expo for on-demand barber services. The app follows a layered architecture with clear separation of concerns.

```
┌─────────────────────────────────────────────────────┐
│                     UI Layer                         │
│  (Screens & Components)                             │
└──────────────────┬──────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────┐
│                 State Layer                          │
│  (Redux Store, Slices)                              │
└──────────────────┬──────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────┐
│              Services Layer                          │
│  (API, Storage, Helpers)                            │
└──────────────────┬──────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────┐
│            External Services                         │
│  (Backend API, AsyncStorage, Maps)                  │
└─────────────────────────────────────────────────────┘
```

## Layer Breakdown

### 1. UI Layer (Screens & Components)

#### Screens
Located in `src/screens/`, each screen represents a complete user interface:

- **SplashScreen** - App initialization
- **WelcomeScreen** - Authentication
- **ClientHomeScreen** - Main browsing interface
- **CreateRequestScreen** - Service request creation
- **LiveBiddingScreen** - Real-time bidding
- **ActiveTripScreen** - Service tracking
- **ProfileScreen** - User management

#### Components
Located in `src/components/`, reusable UI elements:

- **Button** - Interactive button with variants
- **Header** - Screen header with navigation
- **Input** - Text input field
- **Card** - Content container
- **Badge** - Status indicator
- **BottomSheet** - Modal overlay
- **PriceInput** - Price selector

#### Flow
```
Screens use Components
      ↓
Components dispatch Redux actions
      ↓
Redux updates state
      ↓
Components receive updated state
      ↓
UI re-renders
```

### 2. State Layer (Redux)

Redux manages global application state with three main slices:

#### authSlice
```javascript
{
  user: {
    id: string,
    name: string,
    email: string,
    phone: string,
  },
  isAuthenticated: boolean,
  loading: boolean,
}
```

#### tripSlice
```javascript
{
  activeTrip: {
    id: string,
    barberId: string,
    status: string,
    eta: number,
  },
  previousTrips: Array,
  loading: boolean,
}
```

#### requestSlice
```javascript
{
  activeRequest: {
    id: string,
    serviceType: string,
    price: number,
  },
  bids: Array,
  userLocation: {
    latitude: number,
    longitude: number,
  },
}
```

#### State Flow
```
User Action (button click)
      ↓
Component dispatches action
      ↓
Reducer updates state slice
      ↓
Store notifies subscribers
      ↓
Connected components re-render
```

### 3. Services Layer

#### API Service (`src/utils/api.js`)
Handles all HTTP requests with Axios:

```javascript
// Authentication
login(email, password)
signup(userData)

// Barbers
getNearbyBarbers(lat, lon, radius)
getBarberDetails(barberId)

// Requests
createRequest(requestData)
getActiveBids(requestId)

// Trips
acceptBid(requestId, barberId, bidAmount)
getActiveTrip()
completeTrip(tripId, rating, review)

// Profile
updateProfile(userData)
getTripHistory(page, limit)
```

#### Storage Service (`src/utils/storage.js`)
Persists data locally with AsyncStorage:

```javascript
// User
setUser(user)
getUser()
clearUser()

// Auth Token
setAuthToken(token)
getAuthToken()
clearAuthToken()

// Preferences
setPreferences(prefs)
getPreferences()

// Utilities
clearAll()
```

#### Helpers (`src/utils/helpers.js`)
Utility functions:

- Validation: email, password, phone
- Formatting: price, distance
- Calculations: distance, ETA

### 4. Navigation Layer

#### Navigator Architecture

```
RootNavigator
    ├─ if authenticated
    │   └─ AppNavigator (Tabs)
    │       ├─ HomeStack
    │       │   ├─ ClientHomeScreen
    │       │   ├─ CreateRequestScreen
    │       │   ├─ LiveBiddingScreen
    │       │   └─ ActiveTripScreen
    │       ├─ ActiveTripScreen
    │       └─ ProfileScreen
    │
    └─ if not authenticated
        └─ AuthNavigator (Stack)
            ├─ SplashScreen
            └─ WelcomeScreen
```

#### Navigation Flow
```
App starts
    ↓
Check Redux auth state
    ↓
Display appropriate navigator
    ↓
User logs in
    ↓
Redux updates auth state
    ↓
Switch to AppNavigator
```

### 5. Theme System

Located in `src/theme/`, provides design tokens:

#### Colors
```javascript
colors.primary        // #00C853 (Emerald Green)
colors.background     // #0A0A0A (Deep Black)
colors.surface        // #141414 (Dark Charcoal)
colors.text.primary   // #FFFFFF (White)
colors.text.secondary // #B3B3B3 (Gray)
colors.border         // #2A2A2A (Dark Gray)
```

#### Typography
```javascript
typography.heading1   // 32px, Bold
typography.body       // 16px, Normal
typography.caption    // 12px, Normal
```

#### Spacing
```javascript
spacing.xs   // 4px
spacing.sm   // 8px
spacing.md   // 12px
spacing.lg   // 16px
spacing.xl   // 20px
```

## Data Flow Example: Creating a Service Request

```
1. User fills form in CreateRequestScreen
   ↓
2. User taps "Submit Request" button
   ↓
3. Component dispatches Redux action:
   dispatch(setActiveRequest({ serviceType, price }))
   ↓
4. Redux updates state
   ↓
5. Component calls API:
   ApiService.createRequest(data)
   ↓
6. API stores token from local storage
   ↓
7. Backend receives request
   ↓
8. Response returned to client
   ↓
9. Component stores token/updates Redux
   ↓
10. Navigate to LiveBiddingScreen
   ↓
11. LiveBiddingScreen gets state from Redux
   ↓
12. Display updated UI with request data
```

## Authentication Flow

```
Welcome Screen
    ↓
User enters email/password
    ↓
Submit login form
    ↓
ApiService.login(email, password)
    ↓
Backend validates credentials
    ↓
Returns token & user data
    ↓
StorageService stores token & user
    ↓
Redux updates auth state
    ↓
RootNavigator switches to AppNavigator
    ↓
Display home screen
```

## Component Usage Pattern

```jsx
// 1. Import component and dependencies
import { Button } from '@/components';
import { useDispatch, useSelector } from 'react-redux';
import { colors } from '@/theme';

// 2. Create component
export default function MyScreen() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  
  // 3. Handle interaction
  const handlePress = () => {
    dispatch(someAction());
  };
  
  // 4. Render UI
  return (
    <View>
      <Button title="Click me" onPress={handlePress} />
    </View>
  );
}
```

## Adding Features

### Add New Redux Slice
1. Create `src/redux/featureSlice.js`
2. Define reducers and actions
3. Import in `src/redux/store.js`
4. Add to store configuration

### Add New Screen
1. Create `src/screens/NewScreen.js`
2. Export from `src/screens/index.js`
3. Add to navigator in `src/navigation/`
4. Implement navigation logic

### Add New Component
1. Create `src/components/NewComponent.js`
2. Export from `src/components/index.js`
3. Use in screens

### Add New API Endpoint
1. Add method in `src/utils/api.js`
2. Use in components/Redux actions
3. Handle response with Redux

## Performance Optimization

### Code Splitting
- Each screen lazy loaded via React Navigation
- Components memoized to prevent re-renders

### State Management
- Only necessary data in Redux
- Local state for component-specific data
- Normalization of nested data

### Rendering
- FlatList for long lists
- React.memo for expensive components
- useCallback for function optimization

## Error Handling Strategy

```
API Call
    ↓
Try-catch block
    ↓
If error:
  - Check error status
  - Store error message
  - Update Redux error state
  - Display user-friendly message
    ↓
If success:
  - Parse response
  - Store in Redux
  - Update local state
  - Navigate if needed
```

## Testing Strategy

### Unit Tests
- Component rendering
- Helper functions
- Redux reducers

### Integration Tests
- Navigation flows
- State management
- API integration

### E2E Tests
- Complete user flows
- Cross-screen navigation
- Critical business flows

## Deployment Architecture

```
Development
    ↓
Staging (Test builds)
    ↓
Production (App Store/Play Store)
    ↓
Users download from stores
    ↓
OTA Updates via Expo
```

## Security Considerations

1. **Token Management**
   - Store in AsyncStorage
   - Include in API headers
   - Clear on logout

2. **Input Validation**
   - Validate all user inputs
   - Use Zod for schema validation
   - Sanitize before API calls

3. **API Security**
   - Use HTTPS only
   - Validate responses
   - Handle 401 errors (token refresh)

4. **Data Privacy**
   - Encrypt sensitive data
   - Don't store passwords
   - Implement proper logout

## File Naming Conventions

- **Components**: `CamelCase.js` - `Button.js`, `Header.js`
- **Screens**: `CamelCase.js` - `LoginScreen.js`, `HomeScreen.js`
- **Utilities**: `camelCase.js` - `helpers.js`, `api.js`
- **Redux**: `camelCase.js` - `authSlice.js`, `tripSlice.js`

## Dependencies Overview

- **react-navigation** - Screen navigation
- **redux-toolkit** - State management
- **axios** - HTTP client
- **react-native-gesture-handler** - Gestures
- **react-native-reanimated** - Animations
- **react-native-maps** - Maps integration

---

This architecture ensures maintainability, scalability, and performance while keeping the codebase organized and easy to understand.
