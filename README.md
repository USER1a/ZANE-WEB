# ZANE Cloud Web - Frontend

Beautiful, responsive frontend for ZANE Cloud Web with Hyperbeam cloud browser integration.

## 🎨 Features

- **Dark Theme with Neon-Blue Accents** - Futuristic design with smooth animations
- **Responsive Layout** - Works seamlessly on desktop, tablet, and mobile
- **Real-time Status Updates** - Clear feedback for all user actions
- **Custom URL Support** - Start your cloud browser at any URL
- **Loading States** - Smooth loading animations while session initializes
- **Error Handling** - User-friendly error messages
- **Analytics Events** - Console logging for session tracking

## 📁 Frontend Files

```
public/
├── index.html       # Main HTML structure
├── styles.css       # Complete styling (dark theme + neon-blue)
└── app.js          # JavaScript application logic
```

## 🚀 Quick Start

### Standalone Frontend (Development)

1. Open `public/index.html` in a browser
2. Make sure backend is running (see backend README)

### Deploy with Backend to Vercel

1. Copy frontend files to backend's `public/` folder:
```bash
cp -r public/* backend/public/
```

2. Deploy backend to Vercel (see backend/README.md)

## 🎨 Design System

### Color Palette

```css
--bg-dark: #0a0a0f           /* Main background */
--bg-card: #151520           /* Card backgrounds */
--neon-blue: #00d4ff         /* Primary accent color */
--neon-blue-glow: rgba(0, 212, 255, 0.4)  /* Glow effects */
--text-primary: #ffffff      /* Main text */
--text-secondary: #b0b0c0    /* Secondary text */
--text-muted: #707080        /* Muted text */
--border-color: #2a2a3a      /* Borders */
--success: #00ff88           /* Success messages */
--error: #ff4466             /* Error messages */
```

### Typography

- Font: System font stack (San Francisco, Segoe UI, Roboto)
- Logo: 3rem (48px), bold 800, gradient text
- Tagline: 1.2rem (19.2px), light 300
- Buttons: 1.1rem (17.6px), semi-bold 600

### Components

- **Logo**: Animated SVG with neon glow effect
- **Buttons**: Gradient primary, outlined secondary with hover effects
- **Input**: Dark background with focus glow
- **Status Messages**: Color-coded (success, error, info)
- **Browser Frame**: Full-screen capable iframe with loading spinner

## 🔧 API Integration

The frontend expects these backend endpoints:

### POST /api/create-session
```javascript
// Request
{
  "url": "https://example.com"  // optional
}

// Response
{
  "sessionId": "abc123...",
  "embedUrl": "https://...",
  "adminToken": "token..."
}
```

### POST /api/destroy-session
```javascript
// Request
{
  "sessionId": "abc123..."
}

// Response
{
  "success": true,
  "message": "Session destroyed successfully"
}
```

## 📱 Responsive Breakpoints

- **Desktop**: > 768px - Full layout with side-by-side buttons
- **Tablet**: 481px - 768px - Stacked buttons, adjusted padding
- **Mobile**: ≤ 480px - Compact layout, smaller logo

## 🎯 User Flow

1. **Landing** → User sees ZANE Cloud Web branding
2. **Optional URL** → User can enter starting URL
3. **Launch** → Click "Launch Cloud Browser"
4. **Loading** → Animated spinner while session creates
5. **Browser** → Hyperbeam iframe loads and displays
6. **Close** → Click "Close Browser" to destroy session

## 🔒 Security Features

- ✅ No API keys in frontend code
- ✅ All sensitive operations on backend
- ✅ CORS handled by backend
- ✅ URL validation before submission
- ✅ Error messages don't expose system details

## 🎨 Customization

### Change Primary Color

Edit `styles.css`:
```css
:root {
    --neon-blue: #your-color-here;
    --neon-blue-glow: rgba(your-rgb-values, 0.4);
}
```

### Change Logo

Replace the SVG in `index.html` at line ~13-19

### Change Tagline

Edit `index.html` at line ~22:
```html
<p class="tagline">Your Custom Tagline</p>
```

## 🐛 Troubleshooting

**Issue: "CORS error" in console**
- Solution: Make sure backend CORS headers are properly configured

**Issue: Browser iframe doesn't load**
- Solution: Check browser console for errors, verify backend is returning valid `embedUrl`

**Issue: "Server configuration error"**
- Solution: Backend API key not set, see backend README

## 📊 Analytics Events

The app logs analytics events to console:

```javascript
// Session creation
{
  event: 'SESSION_CREATED',
  sessionId: 'abc123',
  timestamp: '2025-11-13T...',
  startUrl: 'https://...'
}
```

To add real analytics (Google Analytics, Mixpanel, etc.), modify the `launchBrowser()` method in `app.js`.

## ✨ Nice-to-Have Features Included

✅ URL input toggle before session creation
✅ Loading spinner while preparing session  
✅ Analytics console logging
✅ Responsive mobile design
✅ Error handling with user-friendly messages
✅ Status updates throughout flow

## 🌐 Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Development Notes

- Pure vanilla JavaScript - no frameworks required
- CSS uses modern features (CSS Grid, CSS Variables, Flexbox)
- Progressive enhancement approach
- Accessible keyboard navigation
- Console logging for debugging

---

**Built for ZANE Cloud Web** - Power of Cloud Browsing by ZANE
