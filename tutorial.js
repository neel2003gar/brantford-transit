// ===== INTERACTIVE TUTORIAL SYSTEM WITH AUDIO AND SPOTLIGHT =====

const tutorialSteps = [
    // PAGE 1: Language Selection
    {
        page: 'page-lang',
        target: '.p1-header',
        audio: 'Welcome to the Brantford Bus Terminal. Before we start, please choose your preferred language.',
        position: 'center',
        highlight: true
    },
    {
        page: 'page-lang',
        target: '.lang-grid',
        audio: 'Tap one of the options on the screen to select your preferred language and continue',
        position: 'center',
        highlight: true,
        allowChildren: true,
        waitForPage: 'page-search'
    },

    // PAGE 2: Search Page
    {
        page: 'page-search',
        target: '.search-container',
        audio: 'Type your destination here, then click Search Routes button below.',
        position: 'bottom',
        highlight: true,
        allowChildren: true
    },
    {
        page: 'page-search',
        target: '#btn-search',
        audio: 'Click this button to search for your bus route.',
        position: 'bottom',
        highlight: true,
        allowChildren: true,
        waitForPage: 'page-details'
    },

    // PAGE 3: Details Page - Overview
    {
        page: 'page-details',
        target: '#bus-id',
        audio: 'You need to take Bus A for this trip. You can review all route details on this screen',
        position: 'left',
        highlight: true
    },
    {
        page: 'page-details',
        target: '.card-header-row',
        audio: 'At the top, you can switch between Route 1, Route 2, and Route 3 to compare different options',
        position: 'top',
        highlight: true
    },
    {
        page: 'page-details',
        target: '.info-card',
        audio: 'On the left, you can see your trip information — including the duration, arrival time, number of stops, and the stop where you\'ll get off',
        position: 'left',
        highlight: true
    },
    {
        page: 'page-details',
        target: '#panel-right',
        audio: 'On the right, you can view your route on the map. Click anywhere on the map to see it full screen, or click Show Bus Line List to see all stops.',
        position: 'right',
        highlight: true,
        allowChildren: true
    },
    {
        page: 'page-details',
        target: '.btn-print-blue',
        audio: 'If you want a physical copy of your trip details, tap Print',
        position: 'bottom-right',
        highlight: true
    },

    // PAGE 4: Print Screen (simulated)
    {
        page: 'page-details',
        target: null,
        audio: 'Your information card is printing now',
        position: 'center',
        highlight: false
    },
    {
        page: 'page-details',
        target: null,
        audio: 'It includes the bus you need to take, the arrival time, your drop-off stop, and the total number of stops',
        position: 'center',
        highlight: false
    },
    {
        page: 'page-details',
        target: null,
        audio: 'Please note: this is an information card only. It is not a ticket',
        position: 'center',
        highlight: false
    },
    {
        page: 'page-details',
        target: null,
        audio: 'Thank you for choosing Brantford Transit. Have a safe trip',
        position: 'center',
        highlight: false
    }
];

class TutorialSystem {
    constructor() {
        this.currentStep = 0;
        this.isActive = false;
        this.audioEnabled = true;
        this.synth = window.speechSynthesis;
        this.currentUtterance = null;
        this.pageObserver = null;
        this.waitingForPage = null;
        this.inputListener = null;
        this.waitingForInput = false;
        this.spotlight = null;
        this.overlay = null;
        this.controls = null;
        this.progressBar = null;
        
        this.createTutorialUI();
    }

    createTutorialUI() {
        // Create overlay (white-ish transparent background with very light blur)
        this.overlay = document.createElement('div');
        this.overlay.id = 'tutorial-overlay';
        this.overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.1);
            z-index: 9998;
            display: none;
            pointer-events: auto;
        `;
        document.body.appendChild(this.overlay);

        // Create spotlight (yellow box)
        this.spotlight = document.createElement('div');
        this.spotlight.id = 'tutorial-spotlight';
        this.spotlight.style.cssText = `
            position: fixed;
            border: 6px solid #FFCD00;
            box-shadow: 0 0 50px rgba(255, 205, 0, 0.8),
                        inset 0 0 0 2px rgba(255, 255, 255, 0.5);
            border-radius: 15px;
            z-index: 10002;
            pointer-events: none;
            display: none;
            transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
            background: transparent;
        `;
        document.body.appendChild(this.spotlight);

        // Create tutorial controls panel (draggable and resizable)
        this.controls = document.createElement('div');
        this.controls.id = 'tutorial-controls';
        this.controls.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
            z-index: 10003;
            display: none;
            width: 380px;
            min-width: 280px;
            min-height: 150px;
            resize: both;
            overflow: auto;
        `;
        this.controls.innerHTML = `
            <div id="tutorial-header" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 10px 15px; border-radius: 12px 12px 0 0; cursor: move; user-select: none; display: flex; justify-content: space-between; align-items: center;">
                <span style="color: white; font-weight: 600; font-size: 13px;">📚 Tutorial Guide</span>
                <span style="color: rgba(255,255,255,0.8); font-size: 11px;">Drag to move • Resize from corner</span>
            </div>
            <div style="padding: 15px 20px;">
                <div style="margin-bottom: 12px;">
                    <div id="tutorial-text" style="font-size: 14px; line-height: 1.4; color: #333; margin-bottom: 10px; min-height: 40px; max-height: 120px; overflow-y: auto;"></div>
                    <div id="tutorial-progress-bar" style="width: 100%; height: 4px; background: #e0e0e0; border-radius: 2px; overflow: hidden;">
                        <div id="tutorial-progress-fill" style="height: 100%; background: linear-gradient(90deg, #FFCD00, #FFA500); width: 0%; transition: width 0.3s;"></div>
                    </div>
                    <div style="margin-top: 5px; font-size: 11px; color: #666; text-align: center;">
                        Step <span id="tutorial-step-num">1</span> of ${tutorialSteps.length}
                    </div>
                </div>
                <div style="display: flex; gap: 8px; justify-content: space-between; align-items: center; flex-wrap: wrap;">
                    <button id="tutorial-skip" style="padding: 8px 12px; background: #dc3545; color: white; border: none; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; flex: 1; min-width: 60px;">
                        Skip
                    </button>
                    <button id="tutorial-prev" style="padding: 8px 12px; background: #6c757d; color: white; border: none; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; flex: 1; min-width: 60px;">
                        ← Prev
                    </button>
                    <button id="tutorial-next" style="padding: 8px 12px; background: #007bff; color: white; border: none; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; flex: 1; min-width: 60px;">
                        Next →
                    </button>
                    <button id="tutorial-audio-toggle" style="padding: 8px 12px; background: #28a745; color: white; border: none; border-radius: 6px; font-size: 14px; cursor: pointer;" title="Toggle Audio">
                        🔊
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(this.controls);

        // Make draggable
        this.makeDraggable();

        // Add event listeners
        document.getElementById('tutorial-skip').onclick = () => this.stop();
        document.getElementById('tutorial-prev').onclick = () => this.previousStep();
        document.getElementById('tutorial-next').onclick = () => this.nextStep();
        document.getElementById('tutorial-audio-toggle').onclick = () => this.toggleAudio();

        // Create start tutorial button (compact, bottom-center)
        const startButton = document.createElement('button');
        startButton.id = 'tutorial-start-btn';
        startButton.innerHTML = '📚 Tutorial';
        startButton.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            padding: 8px 18px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 20px;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 3px 12px rgba(102, 126, 234, 0.4);
            z-index: 10001;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 5px;
        `;
        startButton.onmouseover = () => {
            startButton.style.transform = 'translateX(-50%) translateY(-3px) scale(1.05)';
            startButton.style.boxShadow = '0 5px 18px rgba(102, 126, 234, 0.6)';
        };
        startButton.onmouseout = () => {
            startButton.style.transform = 'translateX(-50%) translateY(0) scale(1)';
            startButton.style.boxShadow = '0 3px 12px rgba(102, 126, 234, 0.4)';
        };
        startButton.onclick = () => this.start();
        document.body.appendChild(startButton);
    }

    makeDraggable() {
        const header = document.getElementById('tutorial-header');
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;

        header.addEventListener('mousedown', (e) => {
            isDragging = true;
            initialX = e.clientX - this.controls.offsetLeft;
            initialY = e.clientY - this.controls.offsetTop;
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                e.preventDefault();
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;

                // Keep within viewport bounds
                const maxX = window.innerWidth - this.controls.offsetWidth;
                const maxY = window.innerHeight - this.controls.offsetHeight;
                
                currentX = Math.max(0, Math.min(currentX, maxX));
                currentY = Math.max(0, Math.min(currentY, maxY));

                this.controls.style.left = currentX + 'px';
                this.controls.style.top = currentY + 'px';
                this.controls.style.right = 'auto';
            }
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    start() {
        this.isActive = true;
        this.currentStep = 0;
        document.getElementById('tutorial-start-btn').style.display = 'none';
        this.overlay.style.display = 'block';
        this.controls.style.display = 'block';
        
        // Ensure we're on the first page
        show('page-lang');
        
        // Set up page change observer
        this.setupPageObserver();
        this.setupInputListener();
        
        this.showStep(0);
    }

    stop() {
        this.isActive = false;
        this.stopAudio();
        this.stopPageCheck();
        this.overlay.style.display = 'none';
        this.spotlight.style.display = 'none';
        this.controls.style.display = 'none';
        document.getElementById('tutorial-start-btn').style.display = 'block';
        
        // Disconnect observer
        if (this.pageObserver) {
            this.pageObserver.disconnect();
            this.pageObserver = null;
        }
        if (this.inputListener) {
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.removeEventListener('input', this.inputListener);
            }
            this.inputListener = null;
        }
        this.waitingForPage = null;
        this.waitingForInput = false;
        
        // Remove all tutorial effects
        document.querySelectorAll('[data-tutorial-highlighted]').forEach(el => {
            el.style.filter = '';
            el.style.zIndex = '';
            el.style.position = '';
            el.style.backdropFilter = '';
            el.style.webkitBackdropFilter = '';
            el.removeAttribute('data-tutorial-highlighted');
        });
    }

    nextStep() {
        // Don't allow manual next if waiting for user action
        if (this.waitingForPage || this.waitingForInput) {
            return;
        }
        
        if (this.currentStep < tutorialSteps.length - 1) {
            this.currentStep++;
            this.showStep(this.currentStep);
        } else {
            this.stop();
        }
    }

    previousStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.showStep(this.currentStep);
        }
    }

    showStep(stepIndex) {
        const step = tutorialSteps[stepIndex];
        
        // Update progress
        document.getElementById('tutorial-step-num').textContent = stepIndex + 1;
        const progress = ((stepIndex + 1) / tutorialSteps.length) * 100;
        document.getElementById('tutorial-progress-fill').style.width = progress + '%';
        
        // Update text
        document.getElementById('tutorial-text').textContent = step.audio;
        
        // Check if this step waits for user action
        if (step.waitForPage) {
            this.waitingForPage = step.waitForPage;
            this.waitingForInput = false;
            // Disable Next button while waiting
            const nextBtn = document.getElementById('tutorial-next');
            nextBtn.style.opacity = '0.5';
            nextBtn.style.cursor = 'not-allowed';
            
            // Also start checking periodically if page already changed
            this.startPageCheck();
        } else if (step.waitForInput) {
            this.waitingForInput = true;
            this.waitingForPage = null;
            // Disable Next button while waiting for input
            const nextBtn = document.getElementById('tutorial-next');
            nextBtn.style.opacity = '0.5';
            nextBtn.style.cursor = 'not-allowed';
        } else {
            this.waitingForPage = null;
            this.waitingForInput = false;
            this.stopPageCheck();
            // Enable Next button
            const nextBtn = document.getElementById('tutorial-next');
            nextBtn.style.opacity = '1';
            nextBtn.style.cursor = 'pointer';
        }
        
        // Handle spotlight
        if (step.target && step.highlight) {
            setTimeout(() => this.highlightElement(step.target, step.allowChildren || false), step.delay || 100);
        } else {
            this.spotlight.style.display = 'none';
        }
        
        // Play audio
        if (this.audioEnabled) {
            setTimeout(() => this.speak(step.audio), step.delay || 300);
        }

        // Update button states
        document.getElementById('tutorial-prev').disabled = stepIndex === 0;
        document.getElementById('tutorial-prev').style.opacity = stepIndex === 0 ? '0.5' : '1';
        
        const nextBtn = document.getElementById('tutorial-next');
        if (stepIndex === tutorialSteps.length - 1) {
            nextBtn.textContent = 'Finish';
        } else {
            nextBtn.textContent = 'Next →';
        }
    }

    highlightElement(selector, allowChildren = false) {
        // First, clean up any previous highlights
        document.querySelectorAll('[data-tutorial-highlighted]').forEach(el => {
            el.style.filter = '';
            el.style.zIndex = '';
            el.style.position = '';
            el.style.backdropFilter = '';
            el.style.webkitBackdropFilter = '';
            el.style.pointerEvents = '';
            el.removeAttribute('data-tutorial-highlighted');
        });
        
        const element = document.querySelector(selector);
        if (!element) {
            this.spotlight.style.display = 'none';
            return;
        }

        const rect = element.getBoundingClientRect();
        const padding = 25;

        // Position yellow border spotlight
        this.spotlight.style.display = 'block';
        this.spotlight.style.left = (rect.left - padding) + 'px';
        this.spotlight.style.top = (rect.top - padding) + 'px';
        this.spotlight.style.width = (rect.width + padding * 2) + 'px';
        this.spotlight.style.height = (rect.height + padding * 2) + 'px';
        
        // Bring highlighted element to highest z-index and enable interactions
        element.style.position = 'relative';
        element.style.zIndex = '10001';
        element.style.filter = 'none';
        element.style.backdropFilter = 'none';
        element.style.webkitBackdropFilter = 'none';
        element.style.pointerEvents = 'auto';
        element.setAttribute('data-tutorial-highlighted', 'true');
        
        // If allowChildren, enable pointer events on all child elements too
        if (allowChildren) {
            element.querySelectorAll('*').forEach(child => {
                child.style.pointerEvents = 'auto';
                child.setAttribute('data-tutorial-highlighted', 'true');
            });
        }
        
        // Ensure parent elements are also clear and high z-index with pointer events
        let parent = element.parentElement;
        while (parent && parent !== document.body) {
            parent.style.position = 'relative';
            parent.style.zIndex = '10000';
            parent.style.filter = 'none';
            parent.style.backdropFilter = 'none';
            parent.style.webkitBackdropFilter = 'none';
            parent.style.pointerEvents = 'auto';
            parent.setAttribute('data-tutorial-highlighted', 'true');
            parent = parent.parentElement;
        }
    }

    setupInputListener() {
        const searchInput = document.getElementById('search-input');
        if (!searchInput) return;

        this.inputListener = () => {
            if (!this.isActive || !this.waitingForInput) return;
            
            // User started typing - advance tutorial
            if (searchInput.value.length > 0) {
                this.waitingForInput = false;
                setTimeout(() => {
                    if (this.isActive && this.currentStep < tutorialSteps.length - 1) {
                        this.currentStep++;
                        this.showStep(this.currentStep);
                    }
                }, 500);
            }
        };

        searchInput.addEventListener('input', this.inputListener);
    }

    setupPageObserver() {
        // Watch for page changes in the app
        const appElement = document.getElementById('app');
        if (!appElement) return;

        this.pageObserver = new MutationObserver((mutations) => {
            if (!this.isActive || !this.waitingForPage) return;

            this.checkPageTransition();
        });

        this.pageObserver.observe(appElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class']
        });
    }

    checkPageTransition() {
        if (!this.waitingForPage) return;

        // Check if the expected page is now visible
        const targetPage = document.getElementById(this.waitingForPage);
        if (targetPage && !targetPage.classList.contains('hidden')) {
            // User navigated to the expected page - advance tutorial
            this.waitingForPage = null;
            this.stopPageCheck();
            
            setTimeout(() => {
                if (this.isActive && this.currentStep < tutorialSteps.length - 1) {
                    this.currentStep++;
                    this.showStep(this.currentStep);
                }
            }, 800);
        }
    }

    startPageCheck() {
        // Poll every 500ms to check if page changed
        this.pageCheckInterval = setInterval(() => {
            this.checkPageTransition();
        }, 500);
    }

    stopPageCheck() {
        if (this.pageCheckInterval) {
            clearInterval(this.pageCheckInterval);
            this.pageCheckInterval = null;
        }
    }

    speak(text) {
        this.stopAudio();
        
        if (!this.audioEnabled) return;

        this.currentUtterance = new SpeechSynthesisUtterance(text);
        this.currentUtterance.rate = 0.9;
        this.currentUtterance.pitch = 1;
        this.currentUtterance.volume = 1;
        
        // Try to use a good English voice
        const voices = this.synth.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.lang.startsWith('en') && voice.name.includes('Female')
        ) || voices.find(voice => voice.lang.startsWith('en'));
        
        if (preferredVoice) {
            this.currentUtterance.voice = preferredVoice;
        }

        this.synth.speak(this.currentUtterance);
    }

    stopAudio() {
        if (this.synth.speaking) {
            this.synth.cancel();
        }
    }

    toggleAudio() {
        this.audioEnabled = !this.audioEnabled;
        const btn = document.getElementById('tutorial-audio-toggle');
        btn.textContent = this.audioEnabled ? '🔊' : '🔇';
        btn.style.background = this.audioEnabled ? '#28a745' : '#6c757d';
        
        if (!this.audioEnabled) {
            this.stopAudio();
        }
    }
}

// Initialize tutorial system when page loads
let tutorialSystem;
window.addEventListener('load', () => {
    // Wait for voices to load
    if (speechSynthesis.getVoices().length === 0) {
        speechSynthesis.addEventListener('voiceschanged', () => {
            if (!tutorialSystem) {
                tutorialSystem = new TutorialSystem();
            }
        });
    } else {
        tutorialSystem = new TutorialSystem();
    }
});

// Auto-start tutorial on first visit (optional)
window.addEventListener('DOMContentLoaded', () => {
    const hasSeenTutorial = localStorage.getItem('brantford_transit_tutorial_seen');
    if (!hasSeenTutorial) {
        setTimeout(() => {
            if (tutorialSystem) {
                tutorialSystem.start();
                localStorage.setItem('brantford_transit_tutorial_seen', 'true');
            }
        }, 2000);
    }
});
