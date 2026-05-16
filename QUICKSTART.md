# 🚀 Quick Start Guide

## Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
# or
expo start
```

### 3. Run on Device
- **iOS**: Press `i` or run `npm run ios`
- **Android**: Press `a` or run `npm run android`
- **Web**: Press `w` or run `npm run web`

## Project Overview

### Directory Structure
```
src/
├── components/      # Reusable UI components (Button, Card, etc.)
├── screens/         # 7 core application screens
├── navigation/      # Navigation configuration
├── redux/          # State management (Redux store)
├── theme/          # Design tokens (colors, typography, spacing)
├── utils/          # Helper functions & services
└── assets/         # Images, fonts, etc.
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run ios` | Run on iOS simulator |
| `npm run android` | Run on Android emulator |
| `npm run web` | Run on web browser |
| `npm test` | Run Jest tests |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript check |

## The 7 Core Screens

1. **Splash** → Loading screen (3 seconds)
2. **Welcome** → Auth/SignUp
3. **ClientHome** → Browse barbers, offers
4. **CreateRequest** → Set service preferences
5. **LiveBidding** → View barber bids
6. **ActiveTrip** → Track service in progress
7. **Profile** → Manage account & settings

## Components You Can Use

### Button
```jsx
import { Button } from '@/components';

<Button
  title="Book Now"
  onPress={() => console.log('Pressed')}
  variant="primary"
  loading={false}
/>
```

### Card
```jsx
<Card
  title="John's Barbershop"
  rating={4.8}
  price={35}
  onPress={() => navigate('Details')}
/>
```

### Input
```jsx
<Input
  placeholder="Search..."
  icon="magnify"
  value={text}
  onChangeText={setText}
/>
```

## Theme System

### Access Colors
```javascript
import { colors } from '@/theme';

colors.primary      // #00C853 (Emerald Green)
colors.background   // #0A0A0A (Deep Black)
colors.surface      // #141414 (Dark Charcoal)
colors.text.primary // #FFFFFF (White)
```

### Access Typography
```javascript
import { typography } from '@/theme';

typography.heading1
typography.body
typography.caption
```

## Redux State Management

### Access Redux State
```jsx
import { useSelector, useDispatch } from 'react-redux';

const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
const dispatch = useDispatch();
```

### Available Slices
- `auth` - User authentication
- `trip` - Active trips
- `request` - Service requests

## API Integration

### Update API Endpoint
Edit `src/utils/api.js`:
```javascript
const API_BASE_URL = 'https://your-api.com/v1';
```

### Use API Service
```javascript
import { ApiService } from '@/utils';

const result = await ApiService.login(email, password);
if (result.success) {
  // Handle success
}
```

## Key Features

✅ 7 complete screens with full UI
✅ Dark theme design system
✅ Bottom tab navigation
✅ Real-time bidding interface
✅ Service tracking
✅ User profile management
✅ Redux state management
✅ AsyncStorage persistence
✅ Form validation
✅ Error handling

## Debugging Tips

### Clear Cache
```bash
expo start -c
```

### Reset Everything
```bash
rm -rf node_modules
npm install
expo start -c
```

### View Redux State
Enable Redux DevTools:
```javascript
// In src/redux/store.js (already configured)
```

## Common Tasks

### Add New Screen
1. Create `src/screens/NewScreen.js`
2. Export from `src/screens/index.js`
3. Add to navigation
4. Navigate with `navigation.navigate('NewScreen')`

### Update Colors
1. Edit `src/theme/colors.js`
2. Colors auto-update everywhere

### Add Loading State
```jsx
const [loading, setLoading] = useState(false);

<Button loading={loading} />
```

## Performance Tips

- Use `FlatList` for long lists
- Memoize components: `React.memo(Component)`
- Use `useCallback` for functions
- Lazy load screens via React Navigation

## Deployment

### Build for Production
```bash
# Android
eas build --platform android

# iOS
eas build --platform ios
```

## Need Help?

- Check `DEVELOPMENT.md` for detailed docs
- Read `BUILD_SUMMARY.md` for what was built
- Review component source in `src/components/`
- Check Redux slices in `src/redux/`

---

Happy coding! 🎨✨
