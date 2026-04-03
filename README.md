# Homies - Safe Circle for Girls

A Progressive Web App (PWA) designed to create a safe space for girls to find event buddies and stay connected.

## 🌟 Features

### Core Functionality
- **Buddy-Up System**: Join live events and find companions for safe outings
- **Real-time Chat**: Group chat with your buddies
- **Safe Zones Map**: Verified safe locations displayed on an interactive map
- **SOS Emergency Button**: Quick emergency alert with vibration feedback
- **Offline Support**: Full PWA capabilities for offline access

### UI/UX Features
- **Fluid Dark Theme**: Beautiful dark design with Electric Pink (#FF2D55) accents
- **Mobile-First**: Optimized for mobile devices with haptic feedback
- **Responsive Design**: Works on all screen sizes
- **Smooth Animations**: Pulse effects and transitions for premium feel

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **PWA**: Service Worker, Web App Manifest
- **Styling**: CSS Variables, Plus Jakarta Sans font
- **APIs**: Vibration API, Notification API, Background Sync

## 📱 Installation

1. Clone or download the repository
2. Serve the files using a local server (e.g., `python -m http.server`)
3. Open the app in your browser
4. Install as a PWA on your mobile device

## 🎨 Design System

### Color Palette
- **Background**: Absolute Black (#000000)
- **Cards**: Surface Dark (#121212)
- **Primary Accent**: Electric Pink (#FF2D55)
- **Secondary Text**: Muted Gray (#888888)
- **Border Color**: #222222

### Typography
- **Font**: Plus Jakarta Sans
- **Headings**: Letter-spacing -1px
- **Weights**: 400, 600, 800

### Components
- **Cards**: 28px border-radius, 1px solid #222
- **Buttons**: Box-shadow 0 10px 20px rgba(255, 45, 85, 0.3)
- **Navigation**: Fixed bottom bar with notification dots

## 🚀 Usage

### Joining Events
1. Browse live events on the home screen
2. Click "Join" on any event with available slots
3. See real-time updates as slots fill up
4. Access group chat for coordination

### Safety Features
- **SOS Button**: Triggers emergency alert with Morse code vibration pattern
- **Safe Zones**: Tap on green zones to see verified safe locations
- **Offline Mode**: Access chat and SOS even without internet

### Navigation
- **Home**: View and join events
- **Map**: See verified safe zones
- **Chat**: Group messaging with buddies
- **Profile**: User stats and settings

## 🔧 Development

### File Structure
```
homies/
├── index.html          # Main HTML file
├── manifest.json       # PWA manifest
├── sw.js              # Service worker
├── css/
│   └── style.css      # Stylesheets
├── js/
│   └── app.js         # Main JavaScript
└── assets/
    ├── icon-192.svg   # App icon (192x192)
    └── icon-512.svg   # App icon (512x512)
```

### Key Features Implementation

#### PWA Capabilities
- Service worker caching for offline access
- Web app manifest for standalone mode
- Background sync for emergency features
- Push notifications support

#### Interactive Elements
- Haptic feedback on all buttons
- Smooth transitions and animations
- Real-time event slot updates
- Morse code SOS vibration pattern

#### Safety Features
- Emergency SOS button with location sharing
- Verified safe zones map
- Offline access to critical features
- Group chat for coordination

## 📄 License

This project is created for demonstration purposes. Please ensure proper safety measures and legal compliance when implementing similar features in production.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

*Made with ❤️ for creating safer communities*
