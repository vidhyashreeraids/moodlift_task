/* ==========================================================================
   MoodLift – Your Daily Motivation Companion (Core Logic Layer)
   ========================================================================== */

// Comprehensive Structured Motivational Quotes Database Matrix
const quoteRepository = {
    daily: [
        { text: "Write it on your heart that every day is the best day in the year.", author: "Ralph Waldo Emerson" },
        { text: "The miracle is not that we do this work, but that we are happy to do it.", author: "Mother Teresa" }
    ],
    happy: [
        { text: "Happiness is not something ready-made. It comes from your own actions.", author: "Dalai Lama" },
        { text: "The most important thing is to enjoy your life—to be happy—it's all that matters.", author: "Audrey Hepburn" },
        { text: "Joy is a net of love by which you can catch souls.", author: "Mother Teresa" }
    ],
    sad: [
        { text: "Tears are words that need to be written.", author: "Paulo Coelho" },
        { text: "The soul would have no rainbow had the eyes no tears.", author: "John Vance Cheney" },
        { text: "In the middle of a difficulty lies opportunity.", author: "Albert Einstein" }
    ],
    study: [
        { text: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.", author: "Brian Herbert" },
        { text: "Expert in anything was once a beginner.", author: "Helen Hayes" },
        { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" }
    ],
    success: [
        { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
        { text: "Develop success from failures. Discouragement and failure are two of the surest stepping stones to success.", author: "Dale Carnegie" },
        { text: "Action is the foundational key to all success.", author: "Pablo Picasso" }
    ],
    confidence: [
        { text: "With confidence, you have won before you have started.", author: "Marcus Garvey" },
        { text: "No one can make you feel inferior without your consent.", author: "Eleanor Roosevelt" },
        { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" }
    ],
    growth: [
        { text: "Growth begins at the end of your comfort zone.", author: "Neale Donald Walsch" },
        { text: "Be not afraid of growing slowly, be afraid only of standing still.", author: "Chinese Proverb" },
        { text: "We find comfort among those who agree with us, growth among those who don't.", author: "Frank A. Clark" }
    ],
    selflove: [
        { text: "You yourself, as much as anybody in the entire universe, deserve your love and affection.", author: "Buddha" },
        { text: "To love oneself is the beginning of a lifelong romance.", author: "Oscar Wilde" },
        { text: "Self-love is the source of all our other loves.", author: "Pierre Corneille" }
    ],
    motivation: [
        { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
        { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
        { text: "Our greatest weakness lies in giving up.", author: "Thomas A. Edison" }
    ],
    relax: [
        { text: "Quiet the mind and the soul will speak.", author: "Ma Jaya Sati Bhagavati" },
        { text: "Slow down and everything you are chasing will come around and catch you.", author: "John De Paola" },
        { text: "Surrender to what is, let go of what was, have faith in what will be.", author: "Sonia Ricotti" }
    ]
};

// UI State Memory Variables
let currentMood = 'happy';
let totalQuotesViewed = parseInt(localStorage.getItem('moodlift_viewed_count')) || 0;
let lastShownQuote = null;
let activeTheme = localStorage.getItem('moodlift_theme') || 'light';
let relaxModeActive = false;

// Visual Layout Element Selectors
const quoteCard = document.getElementById('quoteCard');
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const quoteSectionHeader = document.getElementById('quoteSectionHeader');
const counterDisplay = document.getElementById('counterDisplay');
const streakDisplay = document.getElementById('streakDisplay');
const progressBar = document.getElementById('progressBar');
const favoritesContainer = document.getElementById('favoritesContainer');
const decorationsContainer = document.getElementById('decorationsContainer');

// Modal Component Targets
const popupModal = document.getElementById('popupModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalEmoji = document.getElementById('modalEmoji');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');

// Dynamic Theme Gradient Mappings
const backgroundMoodsThemes = {
    happy: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    sad: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
    study: "linear-gradient(135deg, #df89b5 0%, #bfd9fe 100%)",
    success: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
    confidence: "linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)",
    growth: "linear-gradient(135deg, #a8ff78 0%, #78ffd6 100%)",
    selflove: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    motivation: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)"
};

// Particle Resource Reference Map
const moodDecorations = {
    happy: ['✨', '🌸', '🌞'],
    sad: ['☁️', '💧', '🍃'],
    study: ['📚', '💡', '✨'],
    success: ['🏆', '🚀', '✨'],
    confidence: ['💪', '⚡', '✨'],
    growth: ['🌱', '🌸', '🦋'],
    selflove: ['💖', '🌸', '✨'],
    motivation: ['🔥', '⚡', '🚀'],
    relax: ['☁️', '🌸', '🦋']
};

// Application Initialization Entry Point
window.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeStreak();
    initializeDailyQuote();
    updateDashboardMetrics();
    renderFavorites();
    generateFloatingParticles();
    
    // Register Interaction Event Listeners
    document.getElementById('themeToggle').addEventListener('click', toggleThemeMode);
    document.getElementById('relaxModeToggle').addEventListener('click', toggleRelaxMode);
    document.getElementById('newQuoteBtn').addEventListener('click', handleNewQuoteRequest);
    document.getElementById('favoriteBtn').addEventListener('click', saveCurrentQuoteToFavorites);
    
    setupMoodGridListeners();
});

// Theme Initial Setup Management
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', activeTheme);
    const themeBtn = document.getElementById('themeToggle');
    themeBtn.innerHTML = activeTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

function toggleThemeMode() {
    activeTheme = activeTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', activeTheme);
    localStorage.setItem('moodlift_theme', activeTheme);
    this.innerHTML = activeTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

// Relax Mode Controller
function toggleRelaxMode() {
    relaxModeActive = !relaxModeActive;
    const btn = document.getElementById('relaxModeToggle');
    
    if (relaxModeActive) {
        document.documentElement.setAttribute('data-mode', 'relax');
        btn.classList.add('active');
        quoteSectionHeader.innerHTML = "🎵 Restful Contemplation";
        handleNewQuoteRequest();
    } else {
        document.documentElement.removeAttribute('data-mode');
        btn.classList.remove('active');
        quoteSectionHeader.innerHTML = "🎯 Mood Specific Motivation";
        updateBackgroundGradientToMood();
        handleNewQuoteRequest();
    }
    generateFloatingParticles();
}

// Streak Management Kernel Engine 
function initializeStreak() {
    const todayStr = new Date().toDateString();
    const lastLogin = localStorage.getItem('moodlift_last_login');
    let currentStreak = parseInt(localStorage.getItem('moodlift_streak_count')) || 0;

    if (lastLogin) {
        const lastLoginDate = new Date(lastLogin);
        const todayDate = new Date(todayStr);
        const dateDifference = (todayDate - lastLoginDate) / (1000 * 60 * 60 * 24);

        if (dateDifference === 1) {
            currentStreak++;
        } else if (dateDifference > 1) {
            currentStreak = 1;
        }
    } else {
        currentStreak = 1;
    }

    localStorage.setItem('moodlift_streak_count', currentStreak);
    localStorage.setItem('moodlift_last_login', todayStr);
    streakDisplay.innerText = `Day ${currentStreak}`;
}

// Daily Lock Static Quote Selector
function initializeDailyQuote() {
    const todayStr = new Date().toDateString();
    const cachedDate = localStorage.getItem('moodlift_daily_date');
    
    if (cachedDate === todayStr) {
        const cachedQuote = JSON.parse(localStorage.getItem('moodlift_daily_quote'));
        displayQuoteObject(cachedQuote);
    } else {
        const pool = quoteRepository.daily;
        const pickedQuote = pool[Math.floor(Math.random() * pool.length)];
        localStorage.setItem('moodlift_daily_date', todayStr);
        localStorage.setItem('moodlift_daily_quote', JSON.stringify(pickedQuote));
        displayQuoteObject(pickedQuote);
    }
}

// Mood Menu Event Handlers
function setupMoodGridListeners() {
    const buttons = document.querySelectorAll('.mood-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            if(relaxModeActive) return; // Block mood changes while running in relax loop mode
            
            buttons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentMood = this.getAttribute('data-mood');
            
            quoteSectionHeader.innerHTML = "🎯 Current Mood Boost";
            updateBackgroundGradientToMood();
            generateFloatingParticles();
            handleNewQuoteRequest();
        });
    });
}

function updateBackgroundGradientToMood() {
    if (activeTheme === 'light' && !relaxModeActive) {
        document.body.style.background = backgroundMoodsThemes[currentMood] || '';
    } else {
        document.body.style.background = ''; // Allow CSS declarations override
    }
}

// Particles Management Generator Engine
function generateFloatingParticles() {
    decorationsContainer.innerHTML = '';
    const activePool = relaxModeActive ? moodDecorations['relax'] : moodDecorations[currentMood];
    const maxParticlesCount = relaxModeActive ? 15 : 8; 
    
    for (let i = 0; i < maxParticlesCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'element';
        particle.innerText = activePool[Math.floor(Math.random() * activePool.length)];
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.fontSize = `${Math.random() * 20 + 20}px`;
        if(relaxModeActive) {
            particle.style.animationDuration = `${Math.random() * 10 + 15}s`; // Slower fallback rate
        }
        decorationsContainer.appendChild(particle);
    }
}

// Custom Transitional Animation Event Loops 
function handleNewQuoteRequest() {
    quoteCard.classList.add('animate-out');
    
    setTimeout(() => {
        const targetCategory = relaxModeActive ? 'relax' : currentMood;
        const pool = quoteRepository[targetCategory];
        let selectedQuote = pool[Math.floor(Math.random() * pool.length)];
        
        // Anti-Repeat Optimization Step
        while (pool.length > 1 && lastShownQuote && selectedQuote.text === lastShownQuote.text) {
            selectedQuote = pool[Math.floor(Math.random() * pool.length)];
        }
        
        lastShownQuote = selectedQuote;
        displayQuoteObject(selectedQuote);
        
        // Metrics Calculations Increment
        totalQuotesViewed++;
        localStorage.setItem('moodlift_viewed_count', totalQuotesViewed);
        updateDashboardMetrics();
        evaluateMilestonesAndTriggers();

        quoteCard.classList.remove('animate-out');
        quoteCard.classList.add('animate-in');
        setTimeout(() => quoteCard.classList.remove('animate-in'), 400);
    }, 400);
}

function displayQuoteObject(quoteObj) {
    quoteText.innerText = `"${quoteObj.text}"`;
    quoteAuthor.innerText = `- ${quoteObj.author}`;
}

// Metrics Tracking Engine Core
function updateDashboardMetrics() {
    counterDisplay.innerText = totalQuotesViewed;
    
    // Calculate Progress dynamically bound against a variable tier threshold scale
    let targets = [10, 25, 50, 100];
    let targetMax = 100;
    let currentPercentage = Math.min((totalQuotesViewed / targetMax) * 100, 100);
    progressBar.style.width = `${currentPercentage}%`;

    // Check Badge Configurations Array States
    targets.forEach(t => {
        if(totalQuotesViewed >= t) {
            document.getElementById(`badge-${t}`).classList.add('unlocked');
        }
    });
}

// Automated Milestone Intervention Middleware Popups
function evaluateMilestonesAndTriggers() {
    const milestoneMilestones = {
        10: { title: "🌱 Beginner Dreamer Unlocked!", msg: "You've unlocked your very first milestone step. Keep growing!" },
        25: { title: "🚀 Goal Chaser Unlocked!", msg: "There is no turning back now. You are speeding towards your dreams!" },
        50: { title: "🏆 Future Millionaire Unlocked!", msg: "Incredible dedication. Your discipline is rewriting your destiny." },
        100: { title: "👑 Legend In Progress Unlocked!", msg: "Absolute mastery achieved. You are an inspiration to all!" }
    };

    if (milestoneMilestones[totalQuotesViewed]) {
        triggerModalWindow("🏆", milestoneMilestones[totalQuotesViewed].title, milestoneMilestones[totalQuotesViewed].msg);
        return; 
    }

    // Standard Encouragement Intercept System
    if (totalQuotesViewed % 5 === 0 && totalQuotesViewed > 0) {
        const standardEncouragements = [
            "🎉 You're doing great!",
            "🌟 Small progress is still progress.",
            "✨ Consistency creates champions!",
            "🌸 Breathe in peace, breathe out self-doubt.",
            "💪 You are becoming stronger with every look."
        ];
        const selectedMsg = standardEncouragements[Math.floor(Math.random() * standardEncouragements.length)];
        triggerModalWindow("✨", "Keep Going!", selectedMsg);
    }
}

function triggerModalWindow(emoji, title, body) {
    modalEmoji.innerText = emoji;
    modalTitle.innerText = title;
    modalMessage.innerText = body;

    popupModal.classList.add('show');
    modalOverlay.classList.add('show');

    // Auto Execution Cleanup Clear Hook
    setTimeout(closeModalWindow, 3500);
}

function closeModalWindow() {
    popupModal.classList.remove('show');
    modalOverlay.classList.remove('show');
}

// Favorites Storage Layer Engine
function fetchSavedFavoritesArray() {
    return JSON.parse(localStorage.getItem('moodlift_favorites')) || [];
}

function saveCurrentQuoteToFavorites() {
    if (!lastShownQuote) return;
    
    let favorites = fetchSavedFavoritesArray();
    const exists = favorites.some(f => f.text === lastShownQuote.text);
    
    if (!exists) {
        favorites.push(lastShownQuote);
        localStorage.setItem('moodlift_favorites', JSON.stringify(favorites));
        renderFavorites();
        triggerModalWindow("💖", "Added to Favorites!", "This inspiration is safely stored forever inside your dashboard.");
    } else {
        triggerModalWindow("🔒", "Already Saved", "This motivational statement is already inside your collection.");
    }
}

function removeQuoteFromFavorites(textHash) {
    let favorites = fetchSavedFavoritesArray();
    favorites = favorites.filter(f => f.text !== textHash);
    localStorage.setItem('moodlift_favorites', JSON.stringify(favorites));
    renderFavorites();
}

function renderFavorites() {
    favoritesContainer.innerHTML = '';
    const favorites = fetchSavedFavoritesArray();

    if (favorites.length === 0) {
        favoritesContainer.innerHTML = `<p style="grid-column: 1/-1; text-align:center; font-weight:600; opacity:0.6; padding: 20px;">No saved quotes inside your gallery yet. Click "Favorite" above to build your list!</p>`;
        return;
    }

    favorites.forEach(fav => {
        const card = document.createElement('div');
        card.className = 'fav-card';
        
        card.innerHTML = `
            <div>
                <p class="fav-text">"${fav.text}"</p>
                <p class="fav-author">- ${fav.author}</p>
            </div>
            <button class="btn-remove">❌ Remove</button>
        `;

        card.querySelector('.btn-remove').addEventListener('click', () => {
            removeQuoteFromFavorites(fav.text);
        });

        favoritesContainer.appendChild(card);
    });
}