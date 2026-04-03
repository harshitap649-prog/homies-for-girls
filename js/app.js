// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('Service Worker registered: ', registration);
            })
            .catch(registrationError => {
                console.log('Service Worker registration failed: ', registrationError);
            });
    });
}

// Sample Data for Safe Spots (Real NYC Locations)
const safeSpots = [
    {
        id: 1,
        name: "The Coffee Bean",
        type: "cafe",
        address: "1592 2nd Ave, New York, NY",
        description: "24/7 coffee shop with bright lighting and security cameras",
        rating: 4.5,
        vibeChecks: 12,
        lat: 40.7776,
        lng: -73.9511,
        safetyFeatures: ["24/7 open", "Security cameras", "Well-lit"]
    },
    {
        id: 2,
        name: "High Line Walking Path",
        type: "path",
        address: "High Line, New York, NY",
        description: "Elevated park with good lighting and regular security patrols",
        rating: 4.2,
        vibeChecks: 8,
        lat: 40.7480,
        lng: -74.0048,
        safetyFeatures: ["Emergency phones", "Good lighting", "Security patrols"]
    },
    {
        id: 3,
        name: "Joe's Pizza",
        type: "cafe",
        address: "1435 Broadway, New York, NY",
        description: "Late-night pizza spot in Times Square area, always busy and well-lit",
        rating: 4.8,
        vibeChecks: 15,
        lat: 40.7580,
        lng: -73.9855,
        safetyFeatures: ["Open late", "High traffic", "Bright lighting"]
    },
    {
        id: 4,
        name: "Brooklyn Bridge Walkway",
        type: "path",
        address: "Brooklyn Bridge, New York, NY",
        description: "Iconic bridge with dedicated walking path and lighting",
        rating: 3.9,
        vibeChecks: 6,
        lat: 40.7061,
        lng: -73.9969,
        safetyFeatures: ["Well-lit", "Tourist area", "Security presence"]
    },
    {
        id: 5,
        name: "Cafe Grumpy",
        type: "cafe",
        address: "224 W 20th St, New York, NY",
        description: "Cozy coffee shop in Chelsea, open until 11 PM with friendly staff",
        rating: 4.6,
        vibeChecks: 9,
        lat: 40.7461,
        lng: -74.0014,
        safetyFeatures: ["Friendly staff", "Well-lit interior", "Safe neighborhood"]
    },
    {
        id: 6,
        name: "Central Park Loop",
        type: "path",
        address: "Central Park, New York, NY",
        description: "Main loop through Central Park with lighting and regular patrols",
        rating: 4.1,
        vibeChecks: 11,
        lat: 40.7829,
        lng: -73.9654,
        safetyFeatures: ["Park police", "Lighting", "Popular route"]
    }
];

// Dark Street Reports (Real NYC Locations)
const darkStreetReports = [
    {
        id: 1,
        streetName: "W 34th Street",
        description: "Poor lighting between 8th and 9th avenue near Hudson Yards",
        darknessLevel: 4,
        lat: 40.7565,
        lng: -74.0021,
        reports: 3,
        date: "2024-03-15"
    },
    {
        id: 2,
        streetName: "E 116th Street",
        description: "Very dark stretch between Park and Madison avenues",
        darknessLevel: 5,
        lat: 40.7969,
        lng: -73.9493,
        reports: 7,
        date: "2024-03-18"
    },
    {
        id: 3,
        streetName: "South Street",
        description: "Dim lighting near the Seaport District, especially late at night",
        darknessLevel: 3,
        lat: 40.7053,
        lng: -74.0062,
        reports: 2,
        date: "2024-03-20"
    }
];

// Global Variables
let map;
let mapMarkers = [];
let selectedRating = { report: 0, cafe: 0 };

// DOM Elements
const eventsContainer = document.getElementById('events-container');
const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');
const sosButton = document.getElementById('sos-button');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const chatMessages = document.getElementById('chat-messages');

// Map and Modal Elements
const reportBtn = document.getElementById('report-dark-street');
const recommendBtn = document.getElementById('recommend-cafe');
const reportModal = document.getElementById('report-modal');
const cafeModal = document.getElementById('cafe-modal');
const directoryList = document.getElementById('directory-list');
const addSpotBtn = document.getElementById('add-spot-btn');
const addSpotModal = document.getElementById('add-spot-modal');
const spotDetailCard = document.getElementById('spot-detail-card');

// Verified Safe Spots Data
let verifiedSafeSpots = [
    {
        id: 1,
        name: "The Coffee Bean",
        category: "cafe",
        lat: 40.7776,
        lng: -73.9511,
        ratings: {
            lighting: 4.5,
            staff: 4.2,
            washroom: 4.8
        },
        totalReviews: 15,
        verified: true
    },
    {
        id: 2,
        name: "Central Park South",
        category: "park",
        lat: 40.7664,
        lng: -73.9759,
        ratings: {
            lighting: 3.8,
            staff: 3.5,
            washroom: 4.1
        },
        totalReviews: 8,
        verified: false
    },
    {
        id: 3,
        name: "Grand Central Station",
        category: "station",
        lat: 40.7527,
        lng: -73.9772,
        ratings: {
            lighting: 4.2,
            staff: 4.8,
            washroom: 3.9
        },
        totalReviews: 22,
        verified: true
    }
];

// Heart rating state
let currentHeartRatings = {
    lighting: 0,
    staff: 0,
    washroom: 0
};

// Buddy Board Elements
const postBuddyBtn = document.getElementById('post-buddy-btn');
const buddyModal = document.getElementById('buddy-modal');
const buddyCardsContainer = document.getElementById('buddy-cards-container');
const categoryTags = document.querySelectorAll('.category-tag');

// Vibe Profile Elements
const vibeProfileModal = document.getElementById('vibe-profile-modal');

// Safe Circle Chat Elements
const backToBuddyBtn = document.getElementById('back-to-buddy');
const safeCircleView = document.getElementById('safe-circle-chat-view');
const safeCircleMessages = document.getElementById('safe-circle-messages');
const safeCircleMessageInput = document.getElementById('safe-circle-message-input');
const safeCircleSendBtn = document.getElementById('safe-circle-send-btn');
const chatTabs = document.querySelectorAll('.chat-tab');
const locationMapContainer = document.getElementById('location-map-container');
const outfitCoordination = document.getElementById('outfit-coordination');
const shareLocationBtn = document.getElementById('share-location-btn');
const shareOutfitBtn = document.getElementById('share-outfit-btn');
const outfitShareBtn = document.getElementById('outfit-share-btn');
const locationShareBtn = document.getElementById('location-share-btn');

// SOS Elements
const sosSafetyBtn = document.getElementById('sos-safety-btn');
const sosMenu = document.getElementById('sos-menu');
const closeSosMenu = document.querySelector('.close-sos-menu');
const silentAlertBtn = document.getElementById('silent-alert-btn');
const fakeCallBtn = document.getElementById('fake-call-btn');
const fakeCallScreen = document.getElementById('fake-call-screen');
const declineCallBtn = document.getElementById('decline-call');
const acceptCallBtn = document.getElementById('accept-call');

// PWA Install Elements
const pwaInstallUi = document.getElementById('pwa-install-ui');
const pwaInstallBtn = document.getElementById('pwa-install-btn');
const helpToggle = document.getElementById('help-toggle');
const helpContent = document.getElementById('help-content');

// PWA Install State
let deferredPrompt = null;
let isAppInstalled = false;

// Check if app is running in standalone mode
function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || 
           window.navigator.standalone === true || 
           document.referrer.includes('android-app://');
}

// Safe Circle Chat Data
let safeCircleChats = {};
let currentSafeCircle = null;
let locationShareMap = null;
let locationShareTimer = null;

// Sample User Data
const userData = {
    "Priya": {
        name: "Priya Sharma",
        username: "@priya_safety",
        avatar: "👩‍🦰",
        verified: true,
        communityStar: true,
        energyTags: ["early-bird", "introvert-friendly", "student"],
        buddyUps: 8,
        safetyRating: 4.8,
        vibeChecks: 15
    },
    "Sarah": {
        name: "Sarah Johnson",
        username: "@sarah_safe",
        avatar: "👱‍♀️",
        verified: true,
        communityStar: false,
        energyTags: ["foodie", "dancer", "student"],
        buddyUps: 12,
        safetyRating: 4.9,
        vibeChecks: 22
    },
    "Emma": {
        name: "Emma Wilson",
        username: "@emma_vibes",
        avatar: "👩",
        verified: false,
        communityStar: false,
        energyTags: ["introvert-friendly", "foodie"],
        buddyUps: 5,
        safetyRating: 4.6,
        vibeChecks: 8
    },
    "Ananya": {
        name: "Ananya Patel",
        username: "@ananya_cares",
        avatar: "🧕",
        verified: true,
        communityStar: true,
        energyTags: ["early-bird", "student", "foodie"],
        buddyUps: 15,
        safetyRating: 4.9,
        vibeChecks: 18
    },
    "Rachel": {
        name: "Rachel Chen",
        username: "@rachel_walks",
        avatar: "👩",
        verified: false,
        communityStar: false,
        energyTags: ["dancer", "student"],
        buddyUps: 3,
        safetyRating: 4.2,
        vibeChecks: 6
    },
    "Jessica": {
        name: "Jessica Martinez",
        username: "@jessica_cafe",
        avatar: "👩‍🦰",
        verified: true,
        communityStar: false,
        energyTags: ["foodie", "introvert-friendly"],
        buddyUps: 10,
        safetyRating: 4.7,
        vibeChecks: 12
    },
    "Maya": {
        name: "Maya Rodriguez",
        username: "@maya_study",
        avatar: "👩‍🦲",
        verified: false,
        communityStar: false,
        energyTags: ["student", "early-bird"],
        buddyUps: 4,
        safetyRating: 4.5,
        vibeChecks: 7
    },
    "Lily": {
        name: "Lily Wong",
        username: "@lily_dances",
        avatar: "👩",
        verified: false,
        communityStar: false,
        energyTags: ["dancer", "foodie"],
        buddyUps: 6,
        safetyRating: 4.4,
        vibeChecks: 9
    },
    "Nina": {
        name: "Nina Thompson",
        username: "@nina_safe",
        avatar: "👩‍🦰",
        verified: true,
        communityStar: false,
        energyTags: ["introvert-friendly", "student"],
        buddyUps: 9,
        safetyRating: 4.8,
        vibeChecks: 14
    }
};

// Buddy Board Data
let buddyRequests = [
    {
        id: 1,
        eventName: "Arijit Singh Concert",
        location: "Madison Square Garden",
        time: "2024-04-15T19:00",
        category: "concert",
        description: "Looking for concert buddies! Have extra ticket and want to go with safe group.",
        postedBy: "Priya",
        joiners: ["Sarah", "Emma"],
        joined: false
    },
    {
        id: 2,
        eventName: "Late Night Study Session",
        location: "NYU Library",
        time: "2024-04-16T21:00",
        category: "study",
        description: "Group study for finals. Safe, well-lit area with security.",
        postedBy: "Ananya",
        joiners: ["Maya"],
        joined: false
    },
    {
        id: 3,
        eventName: "Central Park Night Walk",
        location: "Central Park South Entrance",
        time: "2024-04-17T20:30",
        category: "walk",
        description: "Evening walk for exercise and safety. Popular route with good lighting.",
        postedBy: "Rachel",
        joiners: [],
        joined: false
    },
    {
        id: 4,
        eventName: "Coffee & Chill",
        location: "The Coffee Bean",
        time: "2024-04-18T18:00",
        category: "cafe",
        description: "Casual cafe hangout. Great lighting, friendly staff, safe neighborhood.",
        postedBy: "Jessica",
        joiners: ["Lily", "Nina"],
        joined: false
    }
];

let currentCategory = 'all';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderEvents();
    setupNavigation();
    setupSOSButton();
    setupChat();
    setupEventChat();
    setupHapticFeedback();
    setupMapFeatures();
    setupBuddyBoard();
    setupVibeProfiles();
    setupSafeCircleChat();
    setupVerifiedSpots();
    setupPWAInstall();
});

// Verified Safe Spots Setup
function setupVerifiedSpots() {
    // Add spot button
    if (addSpotBtn) {
        addSpotBtn.addEventListener('click', () => {
            openModal('add-spot-modal');
        });
    }

    // Add spot form
    const addSpotForm = document.getElementById('add-spot-form');
    if (addSpotForm) {
        addSpotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleAddSpotSubmit();
        });
    }

    // Heart rating interactions
    setupHeartRatings();

    // Spot detail card close
    const closeSpotDetail = document.querySelector('.close-spot-detail');
    if (closeSpotDetail) {
        closeSpotDetail.addEventListener('click', closeSpotDetailCard);
    }

    // Close detail card on background click
    if (spotDetailCard) {
        spotDetailCard.addEventListener('click', (e) => {
            if (e.target === spotDetailCard) {
                closeSpotDetailCard();
            }
        });
    }
}

// Setup Heart Ratings
function setupHeartRatings() {
    document.querySelectorAll('.heart-rating').forEach(rating => {
        const category = rating.dataset.category;
        const hearts = rating.querySelectorAll('.heart');

        hearts.forEach((heart, index) => {
            heart.addEventListener('click', () => {
                const value = index + 1;
                currentHeartRatings[category] = value;
                updateHeartDisplay(category, value);
            });

            heart.addEventListener('mouseenter', () => {
                updateHeartDisplay(category, index + 1);
            });
        });

        rating.addEventListener('mouseleave', () => {
            updateHeartDisplay(category, currentHeartRatings[category]);
        });
    });
}

// Update Heart Display
function updateHeartDisplay(category, value) {
    const rating = document.querySelector(`.heart-rating[data-category="${category}"]`);
    if (!rating) return;

    const hearts = rating.querySelectorAll('.heart');
    hearts.forEach((heart, index) => {
        if (index < value) {
            heart.textContent = '❤️';
            heart.classList.add('filled');
        } else {
            heart.textContent = '🤍';
            heart.classList.remove('filled');
        }
    });
}

// Handle Add Spot Submit
function handleAddSpotSubmit() {
    const name = document.getElementById('spot-name').value;
    const category = document.getElementById('spot-category').value;

    if (!name || !category) {
        showNotification('Please fill all required fields ⚠️');
        return;
    }

    if (currentHeartRatings.lighting === 0 || currentHeartRatings.staff === 0 || currentHeartRatings.washroom === 0) {
        showNotification('Please provide ratings for all categories ⚠️');
        return;
    }

    // Create new verified spot
    const newSpot = {
        id: verifiedSafeSpots.length + 1,
        name,
        category,
        lat: 40.7580 + (Math.random() - 0.5) * 0.1, // Random location near center
        lng: -73.9855 + (Math.random() - 0.5) * 0.1,
        ratings: { ...currentHeartRatings },
        totalReviews: 1,
        verified: false
    };

    verifiedSafeSpots.push(newSpot);

    // Add marker to map if it exists
    if (map) {
        addVerifiedSpotMarker(newSpot);
    }

    // Reset form and close modal
    document.getElementById('add-spot-form').reset();
    currentHeartRatings = { lighting: 0, staff: 0, washroom: 0 };
    
    // Reset heart displays
    ['lighting', 'staff', 'washroom'].forEach(category => {
        updateHeartDisplay(category, 0);
    });

    closeModal('add-spot-modal');

    showNotification('Safe spot added successfully! ✨');
    triggerHapticFeedback();
}

// Add Verified Spot Marker
function addVerifiedSpotMarker(spot) {
    const iconHtml = spot.verified ? '✨' : getCategoryIcon(spot.category);
    
    const marker = L.divIcon({
        className: 'verified-spot-marker',
        html: iconHtml,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });

    const mapMarker = L.marker([spot.lat, spot.lng], { icon }).addTo(map);

    mapMarker.bindPopup(`
        <div style="text-align: center; color: #333;">
            <strong>${spot.name}</strong><br>
            <span>${getCategoryIcon(spot.category)} ${spot.category}</span><br>
            <span style="color: #FF69B4;">${'❤️'.repeat(Math.round(spot.ratings.lighting))}</span> Lighting<br>
            <small>Click for details</small>
        </div>
    `);

    mapMarker.on('click', () => {
        showSpotDetailCard(spot);
    });

    mapMarkers.push(mapMarker);
}

// Get Category Icon
function getCategoryIcon(category) {
    const icons = {
        cafe: '☕',
        park: '🌳',
        station: '🚇'
    };
    return icons[category] || '📍';
}

// Show Spot Detail Card
function showSpotDetailCard(spot) {
    // Update content
    document.getElementById('spot-detail-name').textContent = spot.name;
    document.getElementById('spot-detail-category').textContent = `${getCategoryIcon(spot.category)} ${spot.category}`;
    
    // Update verified badge
    const verifiedBadge = document.getElementById('spot-detail-verified');
    if (spot.verified) {
        verifiedBadge.style.display = 'flex';
    } else {
        verifiedBadge.style.display = 'none';
    }

    // Update ratings
    updateSpotDetailRatings('lighting', spot.ratings.lighting);
    updateSpotDetailRatings('staff', spot.ratings.staff);
    updateSpotDetailRatings('washroom', spot.ratings.washroom);

    // Show card
    spotDetailCard.classList.add('active');
}

// Update Spot Detail Ratings
function updateSpotDetailRatings(category, rating) {
    const heartsContainer = document.getElementById(`spot-detail-${category}`);
    const scoreElement = document.getElementById(`spot-${category}-score`);
    
    if (heartsContainer) {
        const hearts = heartsContainer.querySelectorAll('.heart');
        const filledHearts = Math.round(rating);
        
        hearts.forEach((heart, index) => {
            heart.textContent = index < filledHearts ? '❤️' : '🤍';
        });
    }
    
    if (scoreElement) {
        scoreElement.textContent = rating.toFixed(1);
    }
}

// Close Spot Detail Card
function closeSpotDetailCard() {
    spotDetailCard.classList.remove('active');
}

// SOS Functions
function showSOSMenu() {
    if (sosMenu) {
        sosMenu.classList.add('active');
        triggerHapticFeedback();
    }
}

function hideSOSMenu() {
    if (sosMenu) {
        sosMenu.classList.remove('active');
    }
}

function sendSilentAlert() {
    if (!currentSafeCircle) return;

    hideSOSMenu();

    // Create silent alert message
    const alertMessage = {
        type: 'sos-alert',
        user: 'You',
        message: 'Safety Check: You feels uncomfortable. Stay close.',
        timestamp: new Date().toISOString(),
        priority: 'high'
    };

    // Add to chat
    addSafeCircleMessage(alertMessage);

    // Simulate sending to other members (in real app, this would send to actual users)
    simulateSilentAlertToOthers();

    showNotification('Silent alert sent to your group 🛡️');
    triggerHapticFeedback();
}

function simulateSilentAlertToOthers() {
    // Simulate other members receiving the alert
    // In real app, this would send push notifications with vibration
    if ('vibrate' in navigator) {
        // Vibrate pattern for emergency
        navigator.vibrate([200, 100, 200, 100, 200]);
    }

    // Show notification for other members (simulation)
    setTimeout(() => {
        showNotification('🛡️ Safety Alert: Your friend needs help nearby');
    }, 1000);
}

function triggerFakeCall() {
    if (!currentSafeCircle) return;

    hideSOSMenu();

    // Clear any existing timer
    if (fakeCallTimer) {
        clearTimeout(fakeCallTimer);
    }

    showNotification('Fake call will arrive in 10 seconds... 📞');
    triggerHapticFeedback();

    // Start 10-second countdown
    fakeCallTimer = setTimeout(() => {
        showFakeCallScreen();
    }, 10000);
}

function showFakeCallScreen() {
    if (!fakeCallScreen) return;

    // Update call time
    updateCallTime();

    // Random caller selection
    const callers = [
        { name: 'Mom', avatar: '👩', number: '+1 (555) 123-4567' },
        { name: 'Home', avatar: '🏠', number: '+1 (555) 987-6543' },
        { name: 'Sister', avatar: '👩‍🦰', number: '+1 (555) 246-8135' }
    ];
    
    const selectedCaller = callers[Math.floor(Math.random() * callers.length)];
    
    document.getElementById('caller-name').textContent = selectedCaller.name;
    document.getElementById('caller-number').textContent = selectedCaller.number;
    document.querySelector('.caller-avatar').textContent = selectedCaller.avatar;

    // Show call screen
    fakeCallScreen.classList.add('active');

    // Trigger vibration for incoming call
    if ('vibrate' in navigator) {
        // Vibrate pattern for incoming call
        navigator.vibrate([0, 500, 500, 500, 500]);
    }

    // Play ringtone sound (if available)
    playRingtone();
}

function updateCallTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });
    const dateString = now.toLocaleDateString('en-US', { 
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });

    const callTimeElement = document.getElementById('call-time');
    const callDateElement = document.getElementById('call-date');
    
    if (callTimeElement) callTimeElement.textContent = timeString;
    if (callDateElement) callDateElement.textContent = dateString;
}

function endFakeCall() {
    if (fakeCallScreen) {
        fakeCallScreen.classList.remove('active');
    }

    if (fakeCallTimer) {
        clearTimeout(fakeCallTimer);
        fakeCallTimer = null;
    }

    // Stop vibration
    if ('vibrate' in navigator) {
        navigator.vibrate(0);
    }

    // Stop ringtone
    stopRingtone();

    showNotification('Call ended 📞');
    triggerHapticFeedback();
}

function playRingtone() {
    // In a real app, this would play an actual ringtone sound
    // For now, we'll use visual feedback only
    document.body.style.animation = 'pulse 0.5s ease-in-out infinite';
}

function stopRingtone() {
    document.body.style.animation = '';
}

// PWA Install Setup
function setupPWAInstall() {
    // Check if app is already installed
    isAppInstalled = isStandalone();
    
    // Show install UI only if not installed
    if (!isAppInstalled && pwaInstallUi) {
        // Show install UI after a delay
        setTimeout(() => {
            pwaInstallUi.style.display = 'flex';
        }, 2000);
    }

    // Install button click handler
    if (pwaInstallBtn) {
        pwaInstallBtn.addEventListener('click', () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User accepted the install prompt');
                        hideInstallUI();
                    }
                });
                deferredPrompt = null;
            } else {
                // Fallback for browsers that don't support install prompt
                showFallbackInstallMessage();
            }
            triggerHapticFeedback();
        });
    }

    // Help toggle
    if (helpToggle && helpContent) {
        helpToggle.addEventListener('click', () => {
            const isHidden = helpContent.style.display === 'none';
            helpContent.style.display = isHidden ? 'block' : 'none';
            helpToggle.querySelector('span').textContent = isHidden ? 'ℹ️ Hide Instructions' : 'ℹ️ How to Install';
            triggerHapticFeedback();
        });
    }

    // Listen for beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        // Update button text based on platform
        if (pwaInstallBtn) {
            const userAgent = navigator.userAgent.toLowerCase();
            if (userAgent.includes('android')) {
                pwaInstallBtn.querySelector('.install-text').textContent = 'Add to Home Screen';
            } else if (userAgent.includes('iphone') || userAgent.includes('ipad')) {
                pwaInstallBtn.querySelector('.install-text').textContent = 'Add to Home Screen';
            } else {
                pwaInstallBtn.querySelector('.install-text').textContent = 'Install App';
            }
        }
    });

    // Listen for app installed event
    window.addEventListener('appinstalled', () => {
        console.log('PWA installed successfully');
        hideInstallUI();
        isAppInstalled = true;
        
        showNotification('Homies installed successfully! 🎉');
        triggerHapticFeedback();
    });

    // Close install UI on background click
    if (pwaInstallUi) {
        pwaInstallUi.addEventListener('click', (e) => {
            if (e.target === pwaInstallUi) {
                hideInstallUI();
            }
        });
    }
}

function hideInstallUI() {
    if (pwaInstallUi) {
        pwaInstallUi.classList.remove('active');
        setTimeout(() => {
            pwaInstallUi.style.display = 'none';
        }, 300);
    }
}

function showFallbackInstallMessage() {
    showNotification('📱 For Android: Tap menu → "Add to Home Screen"\n🍎 For iPhone: Tap Share → "Add to Home Screen"');
}

// Safe Circle Chat Setup
function setupSafeCircleChat() {
    // Back to buddy button
    if (backToBuddyBtn) {
        backToBuddyBtn.addEventListener('click', () => {
            showView('buddy-view');
        });
    }

    // SOS Safety Button
    if (sosSafetyBtn) {
        sosSafetyBtn.addEventListener('click', () => {
            showSOSMenu();
        });
    }

    // Close SOS Menu
    if (closeSosMenu) {
        closeSosMenu.addEventListener('click', () => {
            hideSOSMenu();
        });
    }

    // Silent Alert Button
    if (silentAlertBtn) {
        silentAlertBtn.addEventListener('click', () => {
            sendSilentAlert();
        });
    }

    // Fake Call Button
    if (fakeCallBtn) {
        fakeCallBtn.addEventListener('click', () => {
            triggerFakeCall();
        });
    }

    // Fake Call Actions
    if (declineCallBtn) {
        declineCallBtn.addEventListener('click', () => {
            endFakeCall();
        });
    }

    if (acceptCallBtn) {
        acceptCallBtn.addEventListener('click', () => {
            endFakeCall();
        });
    }

    // Close SOS menu on background click
    if (sosMenu) {
        sosMenu.addEventListener('click', (e) => {
            if (e.target === sosMenu) {
                hideSOSMenu();
            }
        });
    }

    // Chat tabs
    chatTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const tabName = e.target.dataset.tab;
            switchChatTab(tabName);
        });
    });

    // Chat input
    if (safeCircleSendBtn) {
        safeCircleSendBtn.addEventListener('click', () => {
            sendSafeCircleMessage();
        });
    }

    if (safeCircleMessageInput) {
        safeCircleMessageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendSafeCircleMessage();
            }
        });
    }

    // Share location button
    if (shareLocationBtn) {
        shareLocationBtn.addEventListener('click', () => {
            shareLocation();
        });
    }

    // Share outfit button
    if (shareOutfitBtn) {
        shareOutfitBtn.addEventListener('click', () => {
            shareOutfitPhoto();
        });
    }

    // Input buttons
    if (locationShareBtn) {
        locationShareBtn.addEventListener('click', () => {
            switchChatTab('location');
        });
    }

    if (outfitShareBtn) {
        outfitShareBtn.addEventListener('click', () => {
            switchChatTab('outfit');
        });
    }
}

// Switch Chat Tab
function switchChatTab(tabName) {
    // Update tab states
    chatTabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === tabName) {
            tab.classList.add('active');
        }
    });

    // Show/hide content
    safeCircleMessages.style.display = tabName === 'chat' ? 'flex' : 'none';
    locationMapContainer.style.display = tabName === 'location' ? 'flex' : 'none';
    outfitCoordination.style.display = tabName === 'outfit' ? 'flex' : 'none';

    // Initialize map if location tab
    if (tabName === 'location' && !locationShareMap) {
        initializeLocationMap();
    }
}

// Initialize Location Map
function initializeLocationMap() {
    const mapContainer = document.getElementById('safe-circle-map');
    if (!mapContainer || !L) return;

    locationShareMap = L.map('safe-circle-map').setView([40.7580, -73.9855], 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(locationShareMap);

    // Try to get user location
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                locationShareMap.setView([lat, lng], 16);
                
                L.marker([lat, lng], {
                    icon: L.divIcon({
                        className: 'user-location-marker',
                        html: '📍',
                        iconSize: [20, 20]
                    })
                }).addTo(locationShareMap).bindPopup('Your Location');
            },
            (error) => {
                console.log('Location error:', error);
            }
        );
    }
}

// Share Location
function shareLocation() {
    if (!currentSafeCircle) return;

    const locationData = {
        type: 'location',
        user: 'You',
        timestamp: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString() // 1 hour
    };

    // Add location message to chat
    addSafeCircleMessage(locationData);

    // Start location share timer
    startLocationShareTimer();

    showNotification('Location shared for 1 hour 📍');
    triggerHapticFeedback();
}

// Start Location Share Timer
function startLocationShareTimer() {
    if (locationShareTimer) {
        clearInterval(locationShareTimer);
    }

    let timeLeft = 60 * 60; // 1 hour in seconds
    
    locationShareTimer = setInterval(() => {
        timeLeft--;
        
        if (timeLeft <= 0) {
            clearInterval(locationShareTimer);
            showNotification('Location sharing stopped 📍');
            return;
        }

        const hours = Math.floor(timeLeft / 3600);
        const minutes = Math.floor((timeLeft % 3600) / 60);
        const timeStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
        
        // Update button text
        if (shareLocationBtn) {
            shareLocationBtn.textContent = `📍 Location Active (${timeStr})`;
        }
    }, 1000);
}

// Share Outfit Photo
function shareOutfitPhoto() {
    if (!currentSafeCircle) return;

    // Simulate photo sharing
    const outfitData = {
        type: 'outfit',
        user: 'You',
        photo: 'assets/icon-192.png', // In real app, this would be actual photo
        timestamp: new Date().toISOString()
    };

    addSafeCircleMessage(outfitData);
    addOutfitPhoto(outfitData);

    showNotification('Outfit photo shared 👗');
    triggerHapticFeedback();
}

// Add Outfit Photo to Grid
function addOutfitPhoto(outfitData) {
    const outfitGrid = document.getElementById('outfit-grid');
    if (!outfitGrid) return;

    const photoDiv = document.createElement('div');
    photoDiv.className = 'outfit-photo haptic-click';
    photoDiv.innerHTML = `
        <img src="${outfitData.photo}" alt="Outfit">
        <div class="outfit-photo-info">${outfitData.user}</div>
    `;

    outfitGrid.appendChild(photoDiv);
}

// Send Safe Circle Message
function sendSafeCircleMessage() {
    if (!currentSafeCircle || !safeCircleMessageInput) return;

    const messageText = safeCircleMessageInput.value.trim();
    if (!messageText) return;

    const messageData = {
        type: 'text',
        user: 'You',
        message: messageText,
        timestamp: new Date().toISOString()
    };

    addSafeCircleMessage(messageData);
    safeCircleMessageInput.value = '';
    triggerHapticFeedback();
}

// Add Safe Circle Message
function addSafeCircleMessage(messageData) {
    if (!currentSafeCircle || !safeCircleMessages) return;

    // Initialize chat if it doesn't exist
    if (!safeCircleChats[currentSafeCircle]) {
        safeCircleChats[currentSafeCircle] = [];
    }

    // Add message to chat
    safeCircleChats[currentSafeCircle].push(messageData);

    // Render message
    renderSafeCircleMessage(messageData);
}

// Render Safe Circle Message
function renderSafeCircleMessage(messageData) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `safe-circle-message ${messageData.user === 'You' ? 'sent' : 'received'}`;

    let messageContent = '';

    if (messageData.type === 'text') {
        messageContent = `
            <div class="message-bubble">${messageData.message}</div>
            <div class="message-info">${messageData.user} • ${formatTime(messageData.timestamp)}</div>
        `;
    } else if (messageData.type === 'location') {
        messageContent = `
            <div class="message-bubble">📍 Shared Location</div>
            <div class="message-info">${messageData.user} • ${formatTime(messageData.timestamp)}</div>
        `;
    } else if (messageData.type === 'outfit') {
        messageContent = `
            <div class="message-bubble">👗 Shared Outfit Photo</div>
            <div class="message-info">${messageData.user} • ${formatTime(messageData.timestamp)}</div>
        `;
    }

    messageDiv.innerHTML = messageContent;
    safeCircleMessages.appendChild(messageDiv);

    // Scroll to bottom
    safeCircleMessages.scrollTop = safeCircleMessages.scrollHeight;
}

// Format Time
function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// Create Safe Circle Chat
function createSafeCircleChat(buddyRequestId) {
    const request = buddyRequests.find(req => req.id === buddyRequestId);
    if (!request) return;

    const chatId = `safe-circle-${buddyRequestId}`;
    currentSafeCircle = chatId;

    // Initialize chat
    safeCircleChats[chatId] = [];

    // Add welcome message
    const welcomeMessage = {
        type: 'text',
        user: 'System',
        message: `Safe Circle created for "${request.eventName}"! This chat will disappear 24 hours after the event.`,
        timestamp: new Date().toISOString()
    };

    addSafeCircleMessage(welcomeMessage);

    // Update UI
    updateSafeCircleHeader(request);

    // Show chat view
    showView('safe-circle-chat-view');

    showNotification(`Safe Circle chat created for "${request.eventName}"! 🎉`);
    triggerHapticFeedback();
}

// Update Safe Circle Header
function updateSafeCircleHeader(request) {
    const title = document.getElementById('safe-circle-title');
    const members = document.getElementById('safe-circle-members');
    const timer = document.getElementById('chat-timer');

    if (title) title.textContent = `Safe Circle: ${request.eventName}`;
    if (members) members.textContent = `${request.joiners.length + 1} members`;
    
    // Calculate time until event
    const eventTime = new Date(request.time);
    const now = new Date();
    const timeUntilEvent = eventTime - now;
    
    if (timer && timeUntilEvent > 0) {
        const hours = Math.floor(timeUntilEvent / (1000 * 60 * 60));
        const minutes = Math.floor((timeUntilEvent % (1000 * 60 * 60)) / (1000 * 60));
        timer.textContent = `${hours}h ${minutes}m`;
    }
}

// Show Vibe Profile Modal
function showVibeProfile(userName) {
    const user = userData[userName];
    if (!user) return;

    // Update modal content with user data
    document.getElementById('vibe-profile-name').textContent = user.name;
    document.getElementById('vibe-profile-username').textContent = user.username;
    document.getElementById('vibe-profile-img').src = `assets/icon-192.png`; // Use user avatar in real app

    // Update badges
    const verifiedBadge = document.getElementById('vibe-verified-badge');
    const communityBadge = document.getElementById('vibe-community-badge');
    
    if (user.verified) {
        verifiedBadge.style.display = 'flex';
    } else {
        verifiedBadge.style.display = 'none';
    }
    
    if (user.communityStar) {
        communityBadge.style.display = 'flex';
    } else {
        communityBadge.style.display = 'none';
    }

    // Update energy tags
    const energyTagsContainer = document.querySelector('.vibe-energy-tags');
    energyTagsContainer.innerHTML = '';
    
    const allEnergyTags = {
        'early-bird': '🌅 Early Bird',
        'introvert-friendly': '🤫 Introvert Friendly',
        'foodie': '🍕 Foodie',
        'student': '📚 Student',
        'dancer': '💃 Love to Dance'
    };

    user.energyTags.forEach(tag => {
        if (allEnergyTags[tag]) {
            const tagElement = document.createElement('div');
            tagElement.className = `energy-tag ${tag}`;
            tagElement.textContent = allEnergyTags[tag];
            energyTagsContainer.appendChild(tagElement);
        }
    });

    // Update stats
    const statsContainer = document.querySelector('.vibe-profile-stats');
    statsContainer.innerHTML = `
        <div class="vibe-stat">
            <div class="vibe-stat-number">${user.buddyUps}</div>
            <div class="vibe-stat-label">Buddy Ups</div>
        </div>
        <div class="vibe-stat">
            <div class="vibe-stat-number">${user.safetyRating}</div>
            <div class="vibe-stat-label">Safety Rating</div>
        </div>
        <div class="vibe-stat">
            <div class="vibe-stat-number">${user.vibeChecks}</div>
            <div class="vibe-stat-label">Vibe Checks</div>
        </div>
    `;

    // Show modal
    openModal('vibe-profile-modal');
}

// Buddy Board Setup
function setupBuddyBoard() {
    setupBuddyModals();
    setupCategoryTags();
    setupBuddyForm();
    renderBuddyCards();
}

// Setup Buddy Modals
function setupBuddyModals() {
    // Post buddy request button
    if (postBuddyBtn) {
        postBuddyBtn.addEventListener('click', () => {
            openModal('buddy-modal');
        });
    }

    // Close modal events are handled in setupModals()
}

// Setup Category Tags
function setupCategoryTags() {
    categoryTags.forEach(tag => {
        tag.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            currentCategory = category;
            
            // Update active state
            categoryTags.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            
            // Re-render cards with filter
            renderBuddyCards();
        });
    });
}

// Setup Buddy Form
function setupBuddyForm() {
    const buddyForm = document.getElementById('buddy-form');
    if (buddyForm) {
        buddyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleBuddySubmit();
        });
    }
}

// Handle Buddy Form Submit
function handleBuddySubmit() {
    const eventName = document.getElementById('buddy-event').value;
    const location = document.getElementById('buddy-location').value;
    const time = document.getElementById('buddy-time').value;
    const category = document.getElementById('buddy-category').value;
    const description = document.getElementById('buddy-description').value;

    if (!eventName || !location || !time || !category) {
        showNotification('Please fill all required fields ⚠️');
        return;
    }

    // Create new buddy request
    const newRequest = {
        id: buddyRequests.length + 1,
        eventName,
        location,
        time,
        category,
        description: description || `Looking for buddies for ${eventName}`,
        postedBy: "You",
        joiners: [],
        joined: false
    };

    // Add to beginning of array
    buddyRequests.unshift(newRequest);

    // Reset form and close modal
    document.getElementById('buddy-form').reset();
    closeModal('buddy-modal');

    // Re-render cards
    renderBuddyCards();

    showNotification('Buddy request posted successfully! 🎉');
    triggerHapticFeedback();
}

// Render Buddy Cards
function renderBuddyCards() {
    if (!buddyCardsContainer) return;

    buddyCardsContainer.innerHTML = '';

    // Filter by category
    const filteredRequests = currentCategory === 'all' 
        ? buddyRequests 
        : buddyRequests.filter(req => req.category === currentCategory);

    filteredRequests.forEach(request => {
        const card = createBuddyCard(request);
        buddyCardsContainer.appendChild(card);
    });
}

// Create Buddy Card Element
function createBuddyCard(request) {
    const card = document.createElement('div');
    card.className = 'buddy-card haptic-click';
    
    const categoryIcons = {
        concert: '🎵',
        study: '📚',
        walk: '🚶',
        cafe: '☕'
    };

    const categoryLabels = {
        concert: 'Concert',
        study: 'Study',
        walk: 'Night Walk',
        cafe: 'Cafe'
    };

    const formattedTime = new Date(request.time).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const maxAvatars = 3;
    const displayJoiners = request.joiners.slice(0, maxAvatars);
    const remainingCount = Math.max(0, request.joiners.length - maxAvatars);

    // Build joiner avatars HTML
    let avatarsHtml = '';
    displayJoiners.forEach((joiner, index) => {
        avatarsHtml += `<div class="joiner-avatar" style="z-index: ${maxAvatars - index}">${joiner[0]}</div>`;
    });
    if (remainingCount > 0) {
        avatarsHtml += `<div class="joiner-avatar">+${remainingCount}</div>`;
    }

    // Build card HTML
    card.innerHTML = `
        <div class="buddy-card-header">
            <div class="buddy-card-title">
                <h4>${request.eventName}</h4>
            </div>
            <span class="buddy-category-badge">${categoryIcons[request.category]} ${categoryLabels[request.category]}</span>
        </div>
        <div class="buddy-card-info">
            <div class="buddy-info-item">
                📍 <span>${request.location}</span>
            </div>
            <div class="buddy-info-item">
                🕐 <span>${formattedTime}</span>
            </div>
            <div class="buddy-info-item">
                👤 <span>Posted by <a href="#" class="user-profile-link haptic-click" data-user="${request.postedBy}">${request.postedBy}</a></span>
            </div>
        </div>
        ${request.description ? `<div class="buddy-card-description">${request.description}</div>` : ''}
        <div class="buddy-card-footer">
            <div class="buddy-joiners">
                <div class="joiner-avatars">
                    ${avatarsHtml}
                </div>
                <span class="joiner-count">${request.joiners.length} joined</span>
            </div>
            <button class="count-me-in-btn ${request.joined ? 'joined' : ''} haptic-click" 
                    data-request-id="${request.id}"
                    ${request.joined ? 'disabled' : ''}>
                ${request.joined ? '✅ Joined' : 'Count Me In'}
            </button>
        </div>
    `;

    // Add click handler for join button
    const joinBtn = card.querySelector('.count-me-in-btn');
    if (joinBtn && !request.joined) {
        joinBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            handleJoinRequest(request.id);
        });
    }

    // Add click handler for user profile links
    const userLink = card.querySelector('.user-profile-link');
    if (userLink) {
        userLink.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const userName = e.target.dataset.user;
            showVibeProfile(userName);
        });
    }

    return card;
}

// Handle Join Request
function handleJoinRequest(requestId) {
    const request = buddyRequests.find(req => req.id === requestId);
    if (!request || request.joined) return;

    // Add current user to joiners
    request.joiners.push("You");
    request.joined = true;

    // Re-render cards
    renderBuddyCards();

    showNotification(`You joined "${request.eventName}"! 🎉`);
    triggerHapticFeedback();

    // Check if group is full (4 members) and create Safe Circle Chat
    if (request.joiners.length >= 4) {
        setTimeout(() => {
            createSafeCircleChat(requestId);
        }, 1000);
        
        showNotification(`Safe Circle chat created for "${request.eventName}"! 🔒`);
    }
}

// Map Features Setup
function setupMapFeatures() {
    setupModals();
    setupRatingButtons();
    setupForms();
    
    // Initialize map when map view is first opened
    document.querySelector('[data-view="map-view"]').addEventListener('click', () => {
        setTimeout(() => {
            if (!map) {
                initializeMap();
            }
            renderDirectory();
        }, 100);
    });
}

// Initialize Leaflet Map
function initializeMap() {
    const mapContainer = document.getElementById('leaflet-map');
    if (!mapContainer) return;

    // Create map centered on NYC
    map = L.map('leaflet-map').setView([40.7580, -73.9855], 13);

    // Add OpenStreetMap tiles (real map)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Try to get user's current location
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                
                // Center map on user's location
                map.setView([userLat, userLng], 14);
                
                // Add user location marker
                const userMarker = L.marker([userLat, userLng], {
                    icon: L.divIcon({
                        className: 'user-location-marker',
                        html: '📍',
                        iconSize: [20, 20]
                    })
                }).addTo(map);
                
                userMarker.bindPopup('<strong>Your Location</strong>').openPopup();
                
                showNotification('Map centered on your location! 📍');
            },
            (error) => {
                console.log('Geolocation error:', error);
                showNotification('Using default NYC location 🗽');
            }
        );
    }

    // Add markers for verified safe spots
    verifiedSafeSpots.forEach(spot => {
        addVerifiedSpotMarker(spot);
    });

    // Add markers for safe spots
    safeSpots.forEach(spot => {
        const markerColor = spot.type === 'cafe' ? '#4CAF50' : '#2196F3';
        const marker = L.circleMarker([spot.lat, spot.lng], {
            radius: 8,
            fillColor: markerColor,
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(map);

        marker.bindPopup(`
            <div style="text-align: center; color: #333;">
                <strong>${spot.name}</strong><br>
                <span style="color: #666;">${spot.type === 'cafe' ? '☕' : '🚶'}</span><br>
                <small>${spot.address}</small><br>
                <span style="color: #FFD700;">${'⭐'.repeat(Math.floor(spot.rating))}</span> ${spot.rating}<br>
                <small>${spot.vibeChecks} vibe checks</small>
            </div>
        `);

        mapMarkers.push(marker);
    });

    // Add markers for dark streets
    darkStreetReports.forEach(report => {
        const marker = L.circleMarker([report.lat, report.lng], {
            radius: 6,
            fillColor: '#ff4444',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.7
        }).addTo(map);

        marker.bindPopup(`
            <div style="text-align: center; color: #333;">
                <strong>⚠️ Dark Street</strong><br>
                <em>${report.streetName}</em><br>
                <small>Darkness: ${'🌙'.repeat(report.darknessLevel)}</small><br>
                <small>${report.reports} reports</small>
            </div>
        `);

        mapMarkers.push(marker);
    });

    // Add scale control
    L.control.scale().addTo(map);
}

// Render Directory List
function renderDirectory() {
    if (!directoryList) return;

    directoryList.innerHTML = '';

    safeSpots.forEach(spot => {
        const item = document.createElement('div');
        item.className = 'directory-item haptic-click';
        item.innerHTML = `
            <div class="directory-item-header">
                <h4>${spot.name}</h4>
                <span class="directory-type">${spot.type === 'cafe' ? '☕ Cafe' : '🚶 Path'}</span>
            </div>
            <p>${spot.description}</p>
            <div class="directory-rating">
                <span class="stars">${'⭐'.repeat(Math.floor(spot.rating))}</span>
                <span class="vibe-count">${spot.vibeChecks} vibe checks</span>
            </div>
        `;

        item.addEventListener('click', () => {
            if (map) {
                map.setView([spot.lat, spot.lng], 16);
                // Find and open the popup for this marker
                mapMarkers.forEach(marker => {
                    const latlng = marker.getLatLng();
                    if (Math.abs(latlng.lat - spot.lat) < 0.0001 && Math.abs(latlng.lng - spot.lng) < 0.0001) {
                        marker.openPopup();
                    }
                });
            }
            showNotification(`Showing ${spot.name} on map 📍`);
        });

        directoryList.appendChild(item);
    });
}

// Modal Setup
function setupModals() {
    // Report Dark Street Modal
    if (reportBtn) {
        reportBtn.addEventListener('click', () => {
            openModal('report-modal');
        });
    }

    // Recommend Cafe Modal
    if (recommendBtn) {
        recommendBtn.addEventListener('click', () => {
            openModal('cafe-modal');
        });
    }

    // Close modals
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            closeModal(modal.id);
        });
    });

    // Close modal on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
}

// Rating Buttons Setup
function setupRatingButtons() {
    document.querySelectorAll('#report-modal .rating-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const rating = parseInt(e.target.dataset.rating);
            selectedRating.report = rating;
            updateRatingButtons('#report-modal .rating-btn', rating);
        });
    });

    document.querySelectorAll('#cafe-modal .rating-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const rating = parseInt(e.target.dataset.rating);
            selectedRating.cafe = rating;
            updateRatingButtons('#cafe-modal .rating-btn', rating);
        });
    });
}

// Update Rating Buttons Visual State
function updateRatingButtons(selector, selectedRating) {
    document.querySelectorAll(selector).forEach((btn, index) => {
        if (index < selectedRating) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
}

// Form Setup
function setupForms() {
    // Report Dark Street Form
    const reportForm = document.getElementById('report-form');
    if (reportForm) {
        reportForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleReportSubmit();
        });
    }

    // Recommend Cafe Form
    const cafeForm = document.getElementById('cafe-form');
    if (cafeForm) {
        cafeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleCafeSubmit();
        });
    }
}

// Handle Report Submit
function handleReportSubmit() {
    const streetName = document.getElementById('street-name').value;
    const description = document.getElementById('location-description').value;

    if (!streetName || !description || selectedRating.report === 0) {
        showNotification('Please fill all fields and select a darkness level ⚠️');
        return;
    }

    // Add to reports (in real app, this would save to backend)
    const newReport = {
        id: darkStreetReports.length + 1,
        streetName,
        description,
        darknessLevel: selectedRating.report,
        lat: 40.7128 + (Math.random() - 0.5) * 0.1, // Random location near center
        lng: -74.0060 + (Math.random() - 0.5) * 0.1,
        reports: 1,
        date: new Date().toISOString().split('T')[0]
    };

    darkStreetReports.push(newReport);

    // Add marker to map if it exists
    if (map) {
        const marker = L.circleMarker([newReport.lat, newReport.lng], {
            radius: 6,
            fillColor: '#ff4444',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.7
        }).addTo(map);

        marker.bindPopup(`
            <div style="text-align: center; color: #333;">
                <strong>⚠️ Dark Street</strong><br>
                <em>${newReport.streetName}</em><br>
                <small>Darkness: ${'🌙'.repeat(newReport.darknessLevel)}</small><br>
                <small>${newReport.reports} reports</small>
            </div>
        `);

        mapMarkers.push(marker);
    }

    // Reset form and close modal
    document.getElementById('report-form').reset();
    selectedRating.report = 0;
    updateRatingButtons('#report-modal .rating-btn', 0);
    closeModal('report-modal');

    showNotification('Dark street reported successfully! Thank you 🙏');
    triggerHapticFeedback();
}

// Handle Cafe Submit
function handleCafeSubmit() {
    const cafeName = document.getElementById('cafe-name').value;
    const cafeAddress = document.getElementById('cafe-address').value;
    const cafeDescription = document.getElementById('cafe-description').value;

    if (!cafeName || !cafeAddress || !cafeDescription || selectedRating.cafe === 0) {
        showNotification('Please fill all fields and select a safety rating ⚠️');
        return;
    }

    // Add to safe spots (in real app, this would save to backend)
    const newCafe = {
        id: safeSpots.length + 1,
        name: cafeName,
        type: "cafe",
        address: cafeAddress,
        description: cafeDescription,
        rating: selectedRating.cafe,
        vibeChecks: 1,
        lat: 40.7128 + (Math.random() - 0.5) * 0.1, // Random location near center
        lng: -74.0060 + (Math.random() - 0.5) * 0.1,
        safetyFeatures: ["User recommended"]
    };

    safeSpots.push(newCafe);

    // Add marker to map if it exists
    if (map) {
        const marker = L.circleMarker([newCafe.lat, newCafe.lng], {
            radius: 8,
            fillColor: '#4CAF50',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(map);

        marker.bindPopup(`
            <div style="text-align: center; color: #333;">
                <strong>${newCafe.name}</strong><br>
                <span style="color: #666;">☕</span><br>
                <small>${newCafe.address}</small><br>
                <span style="color: #FFD700;">${'⭐'.repeat(newCafe.rating)}</span> ${newCafe.rating}
            </div>
        `);

        mapMarkers.push(marker);
    }

    // Reset form and close modal
    document.getElementById('cafe-form').reset();
    selectedRating.cafe = 0;
    updateRatingButtons('#cafe-modal .rating-btn', 0);
    closeModal('cafe-modal');

    // Refresh directory
    renderDirectory();

    showNotification('Cafe recommended successfully! Thank you ☕');
    triggerHapticFeedback();
}

// Modal Helper Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.classList.remove('active');
            modal.style.display = 'none';
        }, 300);
    }
}

// Live Events Data
const liveEvents = [
    {
        id: 1,
        title: "Arijit Singh Concert",
        location: "📍 Mumbai",
        slots_filled: 2,
        total_slots: 4,
        avatars: ["🌸", "🦄"],
        joined: false
    },
    {
        id: 2,
        title: "Girls Night Out",
        location: "📍 Delhi",
        slots_filled: 3,
        total_slots: 6,
        avatars: ["🎀", "💄", "👠"],
        joined: false
    },
    {
        id: 3,
        title: "Beach Volleyball",
        location: "📍 Goa",
        slots_filled: 1,
        total_slots: 3,
        avatars: ["🏐"],
        joined: false
    },
    {
        id: 4,
        title: "Shopping Spree",
        location: "📍 Bangalore",
        slots_filled: 4,
        total_slots: 5,
        avatars: ["🛍️", "💳", "👜", "🎒"],
        joined: false
    }
];

// Event Chat Elements
const backToHomeBtn = document.getElementById('back-to-home');
const eventChatTitle = document.getElementById('event-chat-title');
const eventChatMessages = document.getElementById('event-chat-messages');
const eventMessageInput = document.getElementById('event-message-input');
const eventSendBtn = document.getElementById('event-send-btn');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderEvents();
    setupNavigation();
    setupSOSButton();
    setupChat();
    setupEventChat();
    setupHapticFeedback();
});

// Render Live Events
function renderEvents() {
    eventsContainer.innerHTML = '';
    
    liveEvents.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'card event-card';
        eventCard.innerHTML = `
            <h4>${event.title}</h4>
            <p>${event.location}</p>
            <div class="avatars">${event.avatars.join(' ')}</div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <span style="color: var(--secondary-text); font-size: 0.9rem;">
                    ${event.slots_filled}/${event.total_slots} spots filled
                </span>
                <div style="width: 100px; height: 6px; background: var(--border-color); border-radius: 3px; overflow: hidden;">
                    <div style="width: ${(event.slots_filled / event.total_slots) * 100}%; height: 100%; background: var(--primary-accent); transition: width 0.3s ease;"></div>
                </div>
            </div>
            <button class="btn-pink join-btn haptic-click" data-event-id="${event.id}" style="width: 100%;">
                ${event.joined ? 'Joined ✅' : 'Join'}
            </button>
        `;
        eventsContainer.appendChild(eventCard);
    });
    
    // Add event listeners to join buttons
    document.querySelectorAll('.join-btn').forEach(btn => {
        btn.addEventListener('click', handleJoinEvent);
    });
}

// Handle Join Event
function handleJoinEvent(e) {
    const eventId = parseInt(e.target.dataset.eventId);
    const event = liveEvents.find(ev => ev.id === eventId);
    
    if (event && !event.joined) {
        // Update event data
        event.joined = true;
        event.slots_filled++;
        event.avatars.push("👤"); // Add current user avatar
        
        // Show event chat view
        showEventChat(event);
        
        // Show success feedback
        showNotification('Successfully joined the event! 🎉');
        
        // Trigger haptic feedback
        triggerHapticFeedback();
    } else if (event && event.joined) {
        // If already joined, show the event chat
        showEventChat(event);
    }
}

// Show Event Chat
function showEventChat(event) {
    // Update event chat title
    eventChatTitle.textContent = `${event.title} Chat`;
    
    // Clear and populate event chat messages
    eventChatMessages.innerHTML = `
        <div class="message system">
            <em>Welcome to ${event.title} chat! 👋</em>
        </div>
        <div class="message">
            <strong>Event Buddy:</strong> Hey! Excited for ${event.title}! 🎉
        </div>
        <div class="message">
            <strong>Event Buddy:</strong> Who else is joining? Let's coordinate!
        </div>
    `;
    
    // Hide all views
    views.forEach(view => view.classList.remove('active'));
    
    // Show event chat view
    document.getElementById('event-chat-view').classList.add('active');
    
    // Hide bottom navigation for event chat
    document.querySelector('.bottom-nav').style.display = 'none';
    
    // Focus on input
    eventMessageInput.focus();
}

// Navigation Setup
function setupNavigation() {







    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const targetView = e.currentTarget.dataset.view;
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            e.currentTarget.classList.add('active');
            
            // Smooth transition between views
            switchViewWithAnimation(targetView);
            
            // Remove notification dot when chat is viewed
            if (targetView === 'chat-view') {
                e.currentTarget.classList.remove('notification');
            }
        });
    });
}

// Smooth View Switching with Animation
function switchViewWithAnimation(targetViewId) {
    const currentView = document.querySelector('.view.active');
    const targetView = document.getElementById(targetViewId);
    
    if (currentView && targetView) {
        // Fade out current view
        currentView.style.opacity = '0';
        currentView.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            // Hide current view
            currentView.classList.remove('active');
            currentView.style.opacity = '';
            currentView.style.transform = '';
            
            // Show target view with fade-in
            targetView.classList.add('active');
            targetView.style.opacity = '0';
            targetView.style.transform = 'translateY(10px)';
            
            // Trigger reflow for animation
            targetView.offsetHeight;
            
            // Fade in target view
            targetView.style.opacity = '1';
            targetView.style.transform = 'translateY(0)';
        }, 150);
    }
}

// SOS Button Setup
function setupSOSButton() {
    sosButton.addEventListener('click', handleSOS);
}

function handleSOS() {
    // Add emergency class for animation
    sosButton.classList.add('emergency');
    
    // Trigger vibration pattern [500, 200, 500]
    if ('vibrate' in navigator) {
        navigator.vibrate([500, 200, 500]);
    }
    
    // Show emergency contact overlay
    showEmergencyOverlay();
    
    // Log emergency (in real app, this would send to server)
    console.log('SOS Emergency triggered at:', new Date().toISOString());
    
    // Remove emergency class after animation
    setTimeout(() => {
        sosButton.classList.remove('emergency');
    }, 3000);
    
    // In a real app, this would:
    // 1. Send location to emergency contacts
    // 2. Alert nearby buddies
    // 3. Call emergency services if needed
}

// Emergency Contact Overlay
function showEmergencyOverlay() {
    // Create overlay element
    const overlay = document.createElement('div');
    overlay.id = 'emergency-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10000;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        padding: 20px;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    overlay.innerHTML = `
        <div style="text-align: center; max-width: 400px;">
            <div style="font-size: 4rem; margin-bottom: 20px;">🚨</div>
            <h2 style="color: var(--primary-accent); margin-bottom: 15px;">Emergency Alert</h2>
            <p style="color: white; margin-bottom: 30px; line-height: 1.5;">
                Your location has been shared with your emergency contacts and nearby buddies.
            </p>
            
            <div style="background: var(--surface-dark); padding: 20px; border-radius: 20px; margin-bottom: 20px;">
                <h3 style="color: var(--primary-accent); margin-bottom: 15px;">Emergency Contacts</h3>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                    <button class="emergency-contact-btn" data-contact="911" style="background: #ff4444; color: white; border: none; padding: 15px; border-radius: 15px; font-size: 1.1rem; cursor: pointer;">
                        🚑 Call 911
                    </button>
                    <button class="emergency-contact-btn" data-contact="mom" style="background: var(--primary-accent); color: white; border: none; padding: 15px; border-radius: 15px; font-size: 1.1rem; cursor: pointer;">
                        👩 Call Mom
                    </button>
                    <button class="emergency-contact-btn" data-contact="buddy" style="background: var(--border-color); color: white; border: none; padding: 15px; border-radius: 15px; font-size: 1.1rem; cursor: pointer;">
                        👭 Alert Nearby Buddies
                    </button>
                </div>
            </div>
            
            <button id="close-emergency" style="background: transparent; color: var(--secondary-text); border: 1px solid var(--secondary-text); padding: 12px 24px; border-radius: 15px; cursor: pointer;">
                Close
            </button>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Fade in overlay
    setTimeout(() => {
        overlay.style.opacity = '1';
    }, 10);
    
    // Add event listeners
    document.querySelectorAll('.emergency-contact-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const contact = e.target.dataset.contact;
            showNotification(`Contacting ${contact}... 📞`);
            
            // In real app, this would actually make calls/send alerts
            if (contact === '911') {
                console.log('Emergency: Calling 911');
            } else if (contact === 'mom') {
                console.log('Emergency: Calling Mom');
            } else if (contact === 'buddy') {
                console.log('Emergency: Alerting nearby buddies');
            }
        });
    });
    
    document.getElementById('close-emergency').addEventListener('click', () => {
        overlay.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(overlay);
        }, 300);
    });
}

// Vibration API
function triggerVibration() {
    if ('vibrate' in navigator) {
        // Vibrate pattern: SOS in Morse code (··· ——— ···)
        navigator.vibrate([200, 200, 200, 500, 500, 500, 200, 200, 200]);
    }
}

// Chat Setup
function setupChat() {
    sendBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

function sendMessage() {
    const message = messageInput.value.trim();
    if (message) {
        // Add message to chat
        const messageElement = document.createElement('div');
        messageElement.className = 'message own';
        messageElement.innerHTML = `<strong>You:</strong> ${message}`;
        chatMessages.appendChild(messageElement);
        
        // Clear input
        messageInput.value = '';
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Simulate response after delay
        setTimeout(() => {
            simulateResponse();
        }, 1500);
    }
}

function simulateResponse() {
    const responses = [
        "That sounds great! Count me in! 🎉",
        "Awesome! See you there! 👋",
        "Perfect! Let's meet up! 📍",
        "Can't wait! This will be fun! 🌟"
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    const names = ["Sarah", "Emma", "Priya", "Ananya"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    
    const responseElement = document.createElement('div');
    responseElement.className = 'message';
    responseElement.innerHTML = `<strong>${randomName}:</strong> ${randomResponse}`;
    chatMessages.appendChild(responseElement);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Show notification for new message
    if (document.getElementById('chat-view').classList.contains('active') === false) {
        document.querySelector('[data-view="chat-view"]').classList.add('notification');
        showNotification(`New message from ${randomName}`);
    }
}

// Event Chat Setup
function setupEventChat() {
    // Back to home button
    backToHomeBtn.addEventListener('click', () => {
        // Hide event chat view
        document.getElementById('event-chat-view').classList.remove('active');
        
        // Show home view
        document.getElementById('home-view').classList.add('active');
        
        // Show bottom navigation
        document.querySelector('.bottom-nav').style.display = 'flex';
        
        // Update nav items
        navItems.forEach(nav => nav.classList.remove('active'));
        document.querySelector('[data-view="home-view"]').classList.add('active');
        
        // Re-render events to update joined status
        renderEvents();
        
        // Trigger haptic feedback
        triggerHapticFeedback();
    });
    
    // Event chat send button
    eventSendBtn.addEventListener('click', sendEventMessage);
    
    // Event chat input enter key
    eventMessageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendEventMessage();
        }
    });
}

// Send Event Message
function sendEventMessage() {
    const message = eventMessageInput.value.trim();
    if (message) {
        // Add message to event chat
        const messageElement = document.createElement('div');
        messageElement.className = 'message own';
        messageElement.innerHTML = `<strong>You:</strong> ${message}`;
        eventChatMessages.appendChild(messageElement);
        
        // Clear input
        eventMessageInput.value = '';
        
        // Scroll to bottom
        eventChatMessages.scrollTop = eventChatMessages.scrollHeight;
        
        // Simulate response after delay
        setTimeout(() => {
            simulateEventResponse();
        }, 1500);
    }
}

// Simulate Event Response
function simulateEventResponse() {
    const responses = [
        "Sounds perfect! See you there! 👋",
        "Great idea! What time works for everyone? ⏰",
        "Awesome! Should we meet at the entrance? 📍",
        "Perfect! Can't wait for this event! 🎉"
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    const names = ["Event Buddy", "Another Buddy", "Group Member"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    
    const responseElement = document.createElement('div');
    responseElement.className = 'message';
    responseElement.innerHTML = `<strong>${randomName}:</strong> ${randomResponse}`;
    eventChatMessages.appendChild(responseElement);
    
    // Scroll to bottom
    eventChatMessages.scrollTop = eventChatMessages.scrollHeight;
}

// Haptic Feedback Setup
function setupHapticFeedback() {
    document.querySelectorAll('.haptic-click').forEach(element => {
        element.addEventListener('click', () => {
            triggerHapticFeedback();
        });
    });
}

function triggerHapticFeedback() {
    if ('vibrate' in navigator) {
        navigator.vibrate(50); // Short vibration for haptic feedback
    }
}

// Notification System
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--primary-accent);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(255, 45, 85, 0.3);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Plus Icon - Add New Event
document.querySelector('.plus-icon').addEventListener('click', () => {
    showNotification('Event creation coming soon! 📝');
});

// Menu Icon - Settings
document.querySelector('.menu-icon').addEventListener('click', () => {
    showNotification('Settings menu coming soon! ⚙️');
});

// Profile Pic - User Profile
document.querySelector('.profile-pic').addEventListener('click', () => {
    // Navigate to profile view
    navItems.forEach(nav => nav.classList.remove('active'));
    document.querySelector('[data-view="profile-view"]').classList.add('active');
    views.forEach(view => view.classList.remove('active'));
    document.getElementById('profile-view').classList.add('active');
});

// Safe Zone Interactions
document.querySelectorAll('.safe-zone').forEach(zone => {
    zone.addEventListener('click', (e) => {
        const zoneInfo = e.target.getAttribute('title');
        showNotification(zoneInfo);
    });
});

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from { transform: translateX(-50%) translateY(0); opacity: 1; }
        to { transform: translateX(-50%) translateY(-20px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Offline Detection
window.addEventListener('online', () => {
    showNotification('Back online! 🌐');
});

window.addEventListener('offline', () => {
    showNotification('Offline mode - Some features may be limited 📴');
});

// Request Notification Permission
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}

// Background Sync Registration (for PWA)
async function registerBackgroundSync() {
    if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
        try {
            const registration = await navigator.serviceWorker.ready;
            return registration;
        } catch (error) {
            console.log('Background sync not supported');
        }
    }
}

// Initialize background sync
registerBackgroundSync();
