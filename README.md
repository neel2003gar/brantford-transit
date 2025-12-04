# Brantford Transit Kiosk - Interactive Tutorial Guide

## 🎓 Complete Tutorial System with Audio & Spotlight Effects

A fully-featured transit kiosk with an **interactive tutorial system** that includes:
- 🔊 **Text-to-Speech audio explanations** for each step
- 💛 **Yellow box spotlight** that highlights elements
- 🌫️ **Blur effect** on background (non-focused areas)
- ✨ **Smooth animations** as spotlight moves between elements
- 🎮 **Full navigation controls** (Next, Previous, Skip)
- 📊 **Progress tracking** with visual progress bar

---

## 🚀 Quick Start

1. **Open `index.html`** in any modern web browser
2. Click the **"🎓 Start Tutorial"** button (top-right corner)
3. Follow along with the **audio narration** and **visual highlights**
4. Use controls at the bottom to navigate through steps

---

## ✨ Tutorial Features

### 🎯 Spotlight System
- **Yellow box border** (5px solid #FFCD00) highlights the current element
- **Blur overlay** (backdrop-filter: blur(5px)) darkens non-focused areas
- **Smooth transitions** (0.6s cubic-bezier) as spotlight moves
- **Glowing effect** with shadows for visibility

### 🔊 Audio Narration
- **Text-to-Speech (TTS)** engine reads each step aloud
- **Toggle audio** on/off with 🔊/🔇 button
- **Natural voice** with adjustable rate and pitch
- **Automatic playback** synced with visual highlights

### 🎮 Navigation Controls
- **Next →** - Move to next tutorial step
- **← Previous** - Go back to previous step
- **Skip Tutorial** - Exit tutorial anytime
- **🔊 Audio Toggle** - Mute/unmute narration
- **Progress Bar** - Visual indicator of tutorial progress

### 📋 Tutorial Steps Coverage

#### **Page 1: Language Selection (Steps 1-9)**
1. Welcome message and system introduction
2. Explanation of language selection screen
3. Highlights **English** button with narration
4. Highlights **Français** button with narration
5. Highlights **中文** button with narration
6. Highlights **Español** button with narration
7. Highlights **ਪੰਜਾਬੀ** button with narration
8. Highlights **Tagalog** button with narration
9. Overall language grid explanation → Auto-advances to search page

#### **Page 2: Search Screen (Steps 10-15)**
10. Brantford Transit logo introduction
11. Language change button (top-right)
12. Main subtitle explanation
13. Search box functionality
14. On-screen keyboard tutorial
15. Search button → Auto-advances to details page

#### **Page 3: Route Details (Steps 16-32)**
16. Route tabs overview
17. Route 1 tab explanation
18. Route 2 tab explanation
19. Route 3 tab explanation
20. Language button on details page
21. Bus identifier (Bus A, etc.)
22. Trip duration and arrival times
23. Route journey overview (From → To)
24. "Your stop is after" information
25. Destination confirmation
26. Back button functionality
27. Print button feature
28. Right panel overview
29. Interactive map explanation
30. Map expand icon
31. "Show Bus Line List" button
32. Tutorial completion message

---

## 🎨 Visual Design

### Spotlight Effect
```css
#tutorial-spotlight {
    position: fixed;
    border: 5px solid #FFCD00;  /* Yellow border */
    box-shadow: 
        0 0 0 9999px rgba(0, 0, 0, 0.7),  /* Dark overlay */
        0 0 30px rgba(255, 205, 0, 0.8),  /* Outer glow */
        inset 0 0 20px rgba(255, 205, 0, 0.3);  /* Inner glow */
    border-radius: 15px;
    transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Overlay Blur
```css
#tutorial-overlay {
    backdrop-filter: blur(5px);
    background: rgba(0, 0, 0, 0.7);
}
```

### Control Panel
- **White background** with rounded corners
- **Shadow elevation** for depth
- **Responsive width** (max 800px)
- **Centered positioning** at bottom of screen

---

## 🔧 Technical Implementation

### Files Structure
```
brantford-transit-kiosk-project/
├── index.html          # Main kiosk interface
├── tutorial.js         # Tutorial system (NEW!)
├── logo.png           # Transit logo
├── search_icon.png    # Search icon
├── expand_icon.png    # Map expand icon
├── map_route1.jpg     # Route 1 map (small)
├── map_route1_big.jpg # Route 1 map (large)
├── map_route2.jpg     # Route 2 map (small)
├── map_route2_big.jpg # Route 2 map (large)
├── map_route3.jpg     # Route 3 map (small)
├── map_route3_big.jpg # Route 3 map (large)
└── README.md          # This file
```

### Key Technologies
- **Vanilla JavaScript** - No dependencies
- **Web Speech API** - Text-to-speech narration
- **CSS3 Animations** - Smooth transitions
- **LocalStorage** - Remember if user has seen tutorial
- **Responsive Design** - Works on all screen sizes

---

## 📖 How the Tutorial Works

### 1. Tutorial Initialization
```javascript
// Auto-creates UI elements on page load
tutorialSystem = new TutorialSystem();
```

### 2. Starting Tutorial
- **Manual**: Click "Start Tutorial" button
- **Automatic**: First-time visitors see tutorial after 2 seconds
- **LocalStorage** tracks if tutorial has been shown

### 3. Step Progression
Each step contains:
```javascript
{
    page: 'page-lang',           // Which page to show
    target: '.lang-btn:nth-child(1)',  // Element to highlight
    audio: 'English - for English speakers',  // Narration text
    position: 'center',          // Spotlight position hint
    highlight: true,             // Whether to show spotlight
    delay: 500                   // Optional delay before showing
}
```

### 4. Spotlight Movement
- Calculates element's **bounding rectangle**
- Adds **15px padding** around element
- Smoothly **transitions** to new position
- Applies **yellow border** with glow effects
- **Z-index manipulation** ensures element is clickable

### 5. Audio Playback
```javascript
speak(text) {
    this.currentUtterance = new SpeechSynthesisUtterance(text);
    this.currentUtterance.rate = 0.9;  // Slightly slower
    this.currentUtterance.pitch = 1;    // Normal pitch
    this.synth.speak(this.currentUtterance);
}
```

### 6. Auto-Navigation
Some steps automatically trigger page transitions:
- **Step 9**: Auto-clicks English and moves to search page
- **Step 15**: Auto-fills search and navigates to details page

---

## 🎛️ Customization Guide

### Adding New Tutorial Steps

Edit `tutorial.js` and add to `tutorialSteps` array:

```javascript
{
    page: 'page-search',                    // Target page ID
    target: '.search-container',            // CSS selector to highlight
    audio: 'This is the search box...',    // Audio narration text
    position: 'center',                     // Position hint
    highlight: true,                        // Show yellow spotlight
    delay: 300                              // Wait 300ms before showing
}
```

### Changing Spotlight Colors

In `tutorial.js`, modify spotlight creation:

```javascript
this.spotlight.style.cssText = `
    border: 5px solid #00FF00;  /* Change to green */
    box-shadow: 0 0 30px rgba(0, 255, 0, 0.8);  /* Green glow */
`;
```

### Adjusting Audio Settings

```javascript
this.currentUtterance.rate = 1.2;   // Faster speech (default: 0.9)
this.currentUtterance.pitch = 1.2;  // Higher pitch (default: 1)
this.currentUtterance.volume = 0.8; // Quieter (default: 1)
```

### Disabling Auto-Start

Comment out in `tutorial.js`:

```javascript
// window.addEventListener('DOMContentLoaded', () => {
//     const hasSeenTutorial = localStorage.getItem('brantford_transit_tutorial_seen');
//     if (!hasSeenTutorial) {
//         setTimeout(() => tutorialSystem.start(), 2000);
//     }
// });
```

### Changing Transition Speed

Modify spotlight CSS in `tutorial.js`:

```javascript
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);  // Faster (default: 0.6s)
```

---

## 🎬 Tutorial Flow Visualization

```
┌─────────────────────────────────────┐
│  🎓 START TUTORIAL (Button Click)  │
└──────────────┬──────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│   PAGE 1: Language Selection         │
│   ├─ Welcome message                 │
│   ├─ Language prompt                 │
│   ├─ English (spotlight)             │
│   ├─ Français (spotlight moves)      │
│   ├─ 中文 (spotlight moves)          │
│   ├─ Español (spotlight moves)       │
│   ├─ ਪੰਜਾਬੀ (spotlight moves)         │
│   ├─ Tagalog (spotlight moves)       │
│   └─ Auto-select English → NEXT PAGE │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│   PAGE 2: Search Screen              │
│   ├─ Logo highlight                  │
│   ├─ Language button                 │
│   ├─ Subtitle                        │
│   ├─ Search box                      │
│   ├─ Keyboard                        │
│   └─ Auto-search → NEXT PAGE         │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│   PAGE 3: Route Details              │
│   ├─ Route tabs (1, 2, 3)           │
│   ├─ Bus ID                          │
│   ├─ Trip info                       │
│   ├─ Route overview                  │
│   ├─ Important stops                 │
│   ├─ Back button                     │
│   ├─ Print button                    │
│   ├─ Map view                        │
│   ├─ Expand icon                     │
│   ├─ List button                     │
│   └─ Completion message              │
└──────────────┬───────────────────────┘
               │
               ▼
         [ TUTORIAL ENDS ]
```

---

## 🌟 Key Features Summary

### Visual Effects
✅ **Yellow spotlight** highlights active elements  
✅ **Blur background** focuses attention  
✅ **Smooth animations** between steps  
✅ **Glowing borders** for visibility  
✅ **Progress indicator** shows completion  

### Audio Experience
✅ **Text-to-Speech** narration  
✅ **Toggle audio** on/off  
✅ **Natural voice** selection  
✅ **Synced with visuals**  
✅ **Adjustable speed/pitch**  

### User Controls
✅ **Next/Previous** navigation  
✅ **Skip tutorial** option  
✅ **Manual start** button  
✅ **Auto-start** for first-time users  
✅ **Progress tracking**  

### Page Coverage
✅ **Language selection** (6 languages)  
✅ **Search screen** (input + keyboard)  
✅ **Route details** (3 routes, maps, lists)  
✅ **All interactive elements** explained  
✅ **32 detailed steps** total  

---

## 🐛 Troubleshooting

### Audio Not Playing
- **Check browser permissions** (some browsers block autoplay)
- **Enable audio** with the 🔊 button
- **Try different browser** (Chrome/Edge recommended)
- **Check volume** settings on device

### Spotlight Not Showing
- **Refresh page** and restart tutorial
- **Check console** for JavaScript errors (F12)
- **Verify element exists** on current page

### Tutorial Won't Start
- **Clear localStorage**: `localStorage.removeItem('brantford_transit_tutorial_seen')`
- **Reload page** completely (Ctrl+Shift+R)
- **Check browser console** for errors

### Spotlight Misaligned
- **Wait for page load** - Don't start tutorial too early
- **Check window size** - Tutorial optimized for 1920x1200
- **Refresh and try again**

---

## 📱 Browser Compatibility

| Browser | Version | Support | Notes |
|---------|---------|---------|-------|
| Chrome  | 90+     | ✅ Full | Best performance |
| Edge    | 90+     | ✅ Full | Best performance |
| Firefox | 88+     | ✅ Full | Good support |
| Safari  | 14+     | ⚠️ Partial | TTS may vary |
| Opera   | 76+     | ✅ Full | Good support |

**Note**: Safari may have limited Text-to-Speech voices. For best experience, use Chrome or Edge.

---

## 🎯 Use Cases

### Public Transit Kiosks
- Deploy in **bus terminals** and **stations**
- Help **first-time riders** learn the system
- Reduce **staff questions** and wait times

### Educational Settings
- **Training tool** for transit employees
- **Demonstration** for accessibility programs
- **Language learning** resource

### Web Deployment
- **Tourist information** websites
- **Municipal transit** portals
- **Mobile-responsive** for smartphones

---

## 📊 Tutorial Statistics

- **Total Steps**: 32
- **Pages Covered**: 3
- **Languages Highlighted**: 6
- **Interactive Elements**: 20+
- **Average Duration**: 5-7 minutes
- **Audio Duration**: ~4 minutes

---

## 🚀 Future Enhancements

### Planned Features
- [ ] **Multi-language audio** (6 language options)
- [ ] **Video demonstrations** alongside audio
- [ ] **Interactive quiz** at end of tutorial
- [ ] **Keyboard shortcuts** for navigation
- [ ] **Mobile gesture** support
- [ ] **Analytics tracking** for step completion
- [ ] **Custom tutorial** creation tool
- [ ] **Skip to specific section** option

### Advanced Features
- [ ] **AR wayfinding** integration
- [ ] **Voice commands** for navigation
- [ ] **Accessibility mode** (screen readers)
- [ ] **Offline mode** with pre-recorded audio
- [ ] **Progress save/resume** functionality

---

## 📞 Support & Documentation

### Quick Links
- **Tutorial Script**: `tutorial.js`
- **Main Interface**: `index.html`
- **Assets Folder**: All images and icons

### Getting Help
1. Check the **Troubleshooting** section above
2. Review **browser console** for errors (F12)
3. Verify all **files are present** in project folder
4. Test in **different browser** if issues persist

---

## 🎓 Educational Value

This tutorial system demonstrates:
- **Progressive disclosure** of information
- **Multi-modal learning** (visual + audio)
- **User-paced** navigation
- **Clear feedback** mechanisms
- **Accessibility considerations**

Perfect for:
- **UX/UI students** learning tutorial design
- **Web developers** studying interactive systems
- **Transit agencies** implementing self-service kiosks
- **Accessibility advocates** promoting inclusive design

---

## 📄 License & Credits

**Brantford Transit Kiosk Tutorial System**  
Version: 2.0  
Date: December 2025  
Status: Production Ready

**Features**:
- ✅ Complete interactive tutorial
- ✅ Text-to-speech narration
- ✅ Yellow spotlight with blur effect
- ✅ Smooth animations
- ✅ Full navigation controls
- ✅ Progress tracking
- ✅ Multi-language support (interface)
- ✅ Responsive design
- ✅ No external dependencies

---

**Ready to explore? Click "🎓 Start Tutorial" and enjoy the journey!** 🚌✨
