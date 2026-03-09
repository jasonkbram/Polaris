/* =============================================
   Polaris - Main JavaScript File
   =============================================
   
   HOW JAVASCRIPT WORKS:
   - JavaScript (JS) makes the website INTERACTIVE
   - HTML = structure, CSS = appearance, JS = behaviour
   - We use JS to respond to clicks, animate things, store data, etc.
   
   KEY CONCEPTS USED IN THIS FILE:
   - Variables (let, const) = store data
   - Functions = reusable blocks of code
   - Event Listeners = respond when things happen (click, scroll, etc.)
   - DOM Manipulation = changing HTML elements with JS
   - localStorage = saving data in the browser (survives page refreshes)
   - Conditionals (if/else) = make decisions in code
   - Arrays & Objects = organise related data
*/


// ===== WAIT FOR PAGE TO LOAD =====
// DOMContentLoaded fires when the HTML is fully parsed
document.addEventListener('DOMContentLoaded', function() {
    
    // Run all our setup functions
    initThemeToggle();
    initNavbar();
    initDropdownNav();
    initHeroAnimations();
    initSignupForm();
    initScrollAnimations();
    initChallenges();
    initProgress();
    initLeaderboard();
    initTimer();
    initDailyQuests();
    initBadgesPage();
    initMood();
    initProfile();
    initTips();
    initClanSystem();
    initWeeklyGoals();
    initWeeklySummary();
    initBackupSection();
    initOnboardingTutorial();
    initAccountPage();
    initAuthPage();
    initSearchAndFilters();
    initHelpPage();
});


// ===== THEME TOGGLE =====
function initThemeToggle() {
    // Apply saved theme immediately (before anything else renders)
    const saved = localStorage.getItem('polaris_theme') || 'light';
    applyTheme(saved);

    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    btn.addEventListener('click', function() {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(current === 'light' ? 'dark' : 'light');
    });
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('polaris_theme', theme);

    const logo = document.getElementById("siteLogo");
    if (logo) {
        logo.src = theme === "dark"
            ? "Polaris-Logo-Dark.png"
            : "Polaris-Logo.png";
    }

    // Update every toggle button
    document.querySelectorAll('.theme-toggle').forEach(function(btn) {
        btn.textContent = theme === 'dark' ? '☀️' : '🌙';
        btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
}


// ===== NAVIGATION BAR =====
function initNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navbar = document.getElementById('navbar');
    
    // Toggle mobile menu when hamburger is clicked
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('open');
        });
    }
    
    // Add shadow to navbar when user scrolls down
    window.addEventListener('scroll', function() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
    
    // Close mobile menu when a real page link is clicked (not a dropdown toggle)
    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                if (!link.classList.contains('dropdown-toggle')) {
                    navLinks.classList.remove('open');
                }
            });
        });
    }
}


// ===== HERO SECTION ANIMATIONS =====
function initHeroAnimations() {
    // Animate the XP bar filling up
    const xpFill = document.getElementById('heroXpFill');
    if (xpFill) {
        // setTimeout delays the animation so it starts after page loads
        setTimeout(function() {
            xpFill.style.width = '70%';  // 350/500 = 70%
        }, 500);
    }
    
    // Animate the stat counters counting up
    animateCounter('statChallenges', 24, 1500);
    animateCounter('statBadges', 15, 1500);
    animateCounter('statMinutes', 10, 1000);
}

/*
   COUNTER ANIMATION FUNCTION
   This makes numbers count up from 0 to a target value.
   
   Parameters:
   - elementId: the HTML element's id
   - target: the number to count up to
   - duration: how long the animation takes (in milliseconds)
*/
function animateCounter(elementId, target, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;  // Exit if element doesn't exist on this page
    
    let current = 0;
    const increment = target / (duration / 16);  // 16ms per frame (60fps)
    
    // setInterval runs code repeatedly at set intervals
    const timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);  // Stop the timer
        }
        element.textContent = Math.round(current);
    }, 16);
}


// ===== SIGNUP FORM =====
function initSignupForm() {
    const form = document.getElementById('signupForm');
    if (!form) return;
    
    form.addEventListener('submit', function(event) {
        // preventDefault stops the form from refreshing the page
        event.preventDefault();
        
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        
        // Save user data to localStorage
        // localStorage stores data as key-value text pairs
        localStorage.setItem('polaris_username', username);
        localStorage.setItem('polaris_email', email);
        
        // Show success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = '🎉 Welcome to Polaris, ' + username + '! Your account has been created.';
        form.appendChild(successDiv);
        
        // Clear the form inputs
        form.reset();
        
        // Remove success message after 3 seconds
        setTimeout(function() {
            successDiv.remove();
        }, 3000);
    });
}


// ===== SCROLL ANIMATIONS =====
/*
   Intersection Observer watches elements and tells us 
   when they scroll into view. We use this to trigger
   fade-in animations.
*/
function initScrollAnimations() {
    // Find all elements with the "fade-in" class
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if (fadeElements.length === 0) return;
    
    // Create an observer
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1  // Trigger when 10% of element is visible
    });
    
    // Tell the observer to watch each fade-in element
    fadeElements.forEach(function(el) {
        observer.observe(el);
    });
}


// ===== CHALLENGES SYSTEM =====
/*
   This is the GAMIFICATION core!
   We store all challenge data in an array of objects.
   Each object has properties like name, difficulty, XP, etc.
*/

// Challenge data - all the exercises available
const challenges = [
    {
        id: 1,
        name: "Morning Stretch",
        icon: "🧘",
        difficulty: "easy",
        duration: 5,
        xp: 50,
        type: "stretching",
        description: "Start your day right with gentle stretches.",
        steps: [
            "Stand tall and reach arms overhead (30 seconds)",
            "Touch your toes - hold for 30 seconds",
            "Neck rolls - 10 each direction",
            "Shoulder circles - 10 each direction",
            "Side stretches - 30 seconds each side"
        ],
        safety: "Move slowly and never force your body into pain. Keep your neck relaxed and avoid fast bouncing movements.",
        easier: "Do all stretches seated on a chair instead of standing, and reduce each hold to 10–15 seconds.",
        warmup: "Shake out your arms and legs gently for 30 seconds before starting.",
        cooldown: "Finish with 3 deep breaths in through the nose and out through the mouth."
    },
    {
        id: 2,
        name: "Power Push-Ups",
        icon: "💪",
        difficulty: "medium",
        duration: 10,
        xp: 100,
        type: "strength",
        description: "Build upper body strength progressively.",
        steps: [
            "Warm up with 10 arm circles",
            "Do 5 wall push-ups (easiest)",
            "Do 5 knee push-ups (medium)",
            "Do 5 standard push-ups (harder)",
            "Rest 30 seconds between each set",
            "Cool down with chest stretch"
        ],
        safety: "Keep your body in a straight line from head to heels. Hands should be under your shoulders, and core tight to protect your lower back.",
        easier: "Do all sets as wall push-ups or incline push-ups on a desk instead of the floor.",
        warmup: "Roll your shoulders and wrists gently for 30–60 seconds before you start.",
        cooldown: "Stretch your chest and shoulders against a wall for 20–30 seconds per side."
    },
    {
        id: 3,
        name: "HIIT Blast",
        icon: "🔥",
        difficulty: "hard",
        duration: 15,
        xp: 200,
        type: "cardio",
        description: "High-intensity intervals for maximum burn!",
        steps: [
            "Warm up: Jog in place for 1 minute",
            "Jumping jacks - 30 seconds ON, 15 seconds REST",
            "Burpees - 30 seconds ON, 15 seconds REST",
            "High knees - 30 seconds ON, 15 seconds REST",
            "Mountain climbers - 30 seconds ON, 15 seconds REST",
            "Repeat circuit 3 times",
            "Cool down: Walk and stretch for 2 minutes"
        ],
        safety: "Only choose this if you feel well, have space, and can land softly. Stop immediately if you feel dizzy, sharp pain, or can’t breathe comfortably.",
        easier: "Replace jumping and burpees with marching on the spot and slow step-back lunges. Reduce each work interval to 20 seconds.",
        warmup: "Spend at least 2–3 minutes marching or jogging on the spot before starting.",
        cooldown: "Walk slowly for 2 minutes, then stretch your calves and quads for 20–30 seconds each."
    },
    {
        id: 4,
        name: "Walk & Talk",
        icon: "🚶",
        difficulty: "easy",
        duration: 10,
        xp: 75,
        type: "cardio",
        description: "A relaxing walk to clear your mind.",
        steps: [
            "Put on comfortable shoes",
            "Walk outside or around your home",
            "Focus on your breathing",
            "Notice 5 things you can see",
            "Walk for 10 minutes at any pace"
        ],
        safety: "Choose a safe route with flat ground and be aware of your surroundings. If outside, avoid busy roads without pavements.",
        easier: "Walk indoors around your home or school corridor at a slower pace.",
        warmup: "Start with a slow walk for 1–2 minutes before speeding up.",
        cooldown: "End with a slower walk and gentle calf stretches against a wall."
    },
    {
        id: 5,
        name: "Core Crusher",
        icon: "🏋️",
        difficulty: "medium",
        duration: 12,
        xp: 120,
        type: "strength",
        description: "Strengthen your core with no equipment!",
        steps: [
            "Plank hold - 20 seconds (rest 10 seconds)",
            "Bicycle crunches - 10 each side",
            "Leg raises - 10 reps",
            "Superman hold - 15 seconds",
            "Repeat circuit 2 times",
            "Stretch your back gently"
        ],
        safety: "Press your lower back gently into the floor during core moves. If you feel strain in your neck, support your head with your hands.",
        easier: "Reduce reps by half and keep one foot on the floor during leg raises.",
        warmup: "Do 10–15 cat–cow movements on the floor to loosen your spine.",
        cooldown: "Finish with a child’s pose stretch and 3 slow breaths."
    },
    {
        id: 6,
        name: "Dance Break",
        icon: "💃",
        difficulty: "easy",
        duration: 5,
        xp: 60,
        type: "cardio",
        description: "Put on your favourite song and MOVE!",
        steps: [
            "Pick your favourite upbeat song",
            "Dance for the entire song!",
            "Try to keep moving the whole time",
            "Bonus: Learn a new dance move",
            "Cool down with slow breathing"
        ],
        safety: "Make sure the floor is not slippery and you have space to move without hitting objects or people.",
        easier: "Dance while seated on a chair, moving your arms, shoulders, and upper body.",
        warmup: "Start with gentle swaying side to side before bigger moves.",
        cooldown: "End with slow side-to-side steps and deep breaths."
    },
    {
        id: 7,
        name: "Squat Challenge",
        icon: "🦵",
        difficulty: "hard",
        duration: 10,
        xp: 150,
        type: "strength",
        description: "How many squats can you do?",
        steps: [
            "Warm up with leg swings (10 each leg)",
            "Set 1: 15 bodyweight squats",
            "Rest 30 seconds",
            "Set 2: 12 jump squats",
            "Rest 30 seconds",
            "Set 3: 10 pulse squats (hold at bottom)",
            "Stretch your quads and hamstrings"
        ],
        safety: "Keep your knees in line with your toes and your heels on the floor. Stop if you feel knee pain or sharp discomfort.",
        easier: "Do chair squats: sit down and stand up from a chair slowly instead of jump squats.",
        warmup: "March on the spot and do 10 slow practice squats before the main sets.",
        cooldown: "Stretch your thighs and glutes while holding onto a wall or chair for balance."
    },
    {
        id: 8,
        name: "Mindful Breathing",
        icon: "🧠",
        difficulty: "easy",
        duration: 5,
        xp: 40,
        type: "mindfulness",
        description: "Calm your mind and reduce stress.",
        steps: [
            "Sit comfortably or lie down",
            "Close your eyes",
            "Breathe in for 4 counts",
            "Hold for 4 counts",
            "Breathe out for 6 counts",
            "Repeat 10 times"
        ],
        safety: "Sit or lie somewhere safe where you won’t be disturbed. If you feel light-headed, return to your normal breathing.",
        easier: "Reduce the number of breath cycles and keep your eyes open, focusing on one spot in front of you.",
        warmup: "Roll your shoulders and gently stretch your neck before starting.",
        cooldown: "Finish by slowly opening your eyes and taking one normal, relaxed breath."
    }
];

// Current difficulty filter for challenges page (used with search and advanced filters)
let currentDifficultyFilter = 'all';

function getChallengeById(id) {
    return challenges.find(function(c) { return c.id === id; }) || null;
}

function initChallenges() {
    const challengeGrid = document.getElementById('challengeGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('challengeSearch');
    const timeFilter = document.getElementById('filterTime');
    const typeFilter = document.getElementById('filterType');
    const sortSelect = document.getElementById('sortBy');
    
    if (!challengeGrid) return;  // Only run on challenges page
    
    // Display all challenges initially
    currentDifficultyFilter = 'all';
    displayChallenges();
    
    // Filter buttons
    filterButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Remove "active" class from all buttons
            filterButtons.forEach(function(b) { b.classList.remove('active'); });
            // Add "active" to the clicked button
            this.classList.add('active');
            currentDifficultyFilter = this.dataset.filter || 'all';
            // Display filtered challenges
            displayChallenges();
        });
    });

    // Search + advanced filters
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            displayChallenges();
        });
    }
    if (timeFilter) {
        timeFilter.addEventListener('change', function() {
            displayChallenges();
        });
    }
    if (typeFilter) {
        typeFilter.addEventListener('change', function() {
            displayChallenges();
        });
    }
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            displayChallenges();
        });
    }
}

function displayChallenges() {
    const grid = document.getElementById('challengeGrid');
    if (!grid) return;
    
    // Filter the challenges array
    let filtered = challenges;
    if (currentDifficultyFilter && currentDifficultyFilter !== 'all') {
        filtered = challenges.filter(function(c) {
            return c.difficulty === currentDifficultyFilter;
        });
    }
    
    // Text search by keyword in name or description
    const searchInput = document.getElementById('challengeSearch');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    if (query) {
        filtered = filtered.filter(function(c) {
            return c.name.toLowerCase().includes(query) ||
                   c.description.toLowerCase().includes(query);
        });
    }

    // Time filter (duration in minutes)
    const timeFilter = document.getElementById('filterTime');
    const timeVal = timeFilter ? timeFilter.value : 'any';
    if (timeVal && timeVal !== 'any') {
        const maxMinutes = parseInt(timeVal, 10);
        filtered = filtered.filter(function(c) {
            return c.duration <= maxMinutes;
        });
    }

    // Type filter (strength, cardio, stretching, mindfulness)
    const typeFilter = document.getElementById('filterType');
    const typeVal = typeFilter ? typeFilter.value : 'any';
    if (typeVal && typeVal !== 'any') {
        filtered = filtered.filter(function(c) {
            return c.type === typeVal;
        });
    }

    // Sorting
    const sortSelect = document.getElementById('sortBy');
    const sortVal = sortSelect ? sortSelect.value : 'xp-high';
    filtered = filtered.slice(); // copy before sort
    if (sortVal === 'xp-low') {
        filtered.sort(function(a, b) { return a.xp - b.xp; });
    } else if (sortVal === 'duration') {
        filtered.sort(function(a, b) { return a.duration - b.duration; });
    } else if (sortVal === 'name') {
        filtered.sort(function(a, b) { return a.name.localeCompare(b.name); });
    } else {
        // Default: XP high to low
        filtered.sort(function(a, b) { return b.xp - a.xp; });
    }
    
    // Get completed challenges from localStorage
    const completed = getCompletedChallenges();
    
    // Build HTML for each challenge
    // We use map() to transform each challenge object into HTML
    grid.innerHTML = filtered.map(function(challenge) {
        const isCompleted = completed.includes(challenge.id);
        
        return '<div class="challenge-detail" data-difficulty="' + challenge.difficulty + '">' +
            '<div class="card-badge">' + challenge.difficulty + '</div>' +
            '<h3>' + challenge.icon + ' ' + challenge.name + '</h3>' +
            '<p>' + challenge.description + '</p>' +
            '<div class="challenge-actions">' +
                '<button type="button" class="link-btn" onclick="openSafetyModal(' + challenge.id + ')">How to do it safely</button>' +
                '<button type="button" class="link-btn" onclick="openAlternativeModal(' + challenge.id + ')">Easier version</button>' +
            '</div>' +
            '<ol class="challenge-steps">' +
                challenge.steps.map(function(step) {
                    return '<li>' + step + '</li>';
                }).join('') +
            '</ol>' +
            '<div class="challenge-footer">' +
                '<span class="challenge-xp">⭐ ' + challenge.xp + ' XP  •  ⏱ ' + challenge.duration + ' min</span>' +
                '<button class="btn-complete' + (isCompleted ? ' completed' : '') + '" ' +
                    'onclick="completeChallenge(' + challenge.id + ', ' + challenge.xp + ')" ' +
                    (isCompleted ? 'disabled' : '') + '>' +
                    (isCompleted ? '✅ Completed!' : 'Mark Complete') +
                '</button>' +
            '</div>' +
        '</div>';
    }).join('');
}


// ===== COMPLETING A CHALLENGE =====
/*
   When a user clicks "Mark Complete":
   1. Add XP to their total
   2. Save the challenge as completed
   3. Check if they earned a new badge
   4. Update the UI
*/
function completeChallenge(challengeId, xpAmount) {
    // Get current data from localStorage
    let totalXP = parseInt(localStorage.getItem('polaris_xp') || '0');
    const oldLevel = getLevelFromXP(totalXP);
    let completed = getCompletedChallenges();
    
    // Don't allow completing the same challenge twice
    if (completed.includes(challengeId)) return;
    
    // Add XP and save
    totalXP += xpAmount;
    completed.push(challengeId);
    
    localStorage.setItem('polaris_xp', totalXP.toString());
    localStorage.setItem('polaris_completed', JSON.stringify(completed));

    const challenge = getChallengeById(challengeId);
    logActivity('challenge', challenge, xpAmount);
    
    // Update streak
    updateStreak();
    
    // Check for level up
    const newLevel = getLevelFromXP(totalXP);
    if (newLevel > oldLevel) {
        showLevelUpPopup(newLevel);
    }
    
    // Check for new badges
    checkBadges(totalXP, completed.length);
    
    // Show celebration animation
    showCelebration(xpAmount);
    
    // Refresh the challenge display
    const activeFilter = document.querySelector('.filter-btn.active');
    if (activeFilter) {
        displayChallenges();
    }
}

function getCompletedChallenges() {
    // JSON.parse converts a JSON string back into an array
    const data = localStorage.getItem('polaris_completed');
    return data ? JSON.parse(data) : [];
}


// ===== CELEBRATION ANIMATION =====
function showCelebration(xp) {
    // Create a floating "+XP" message
    const celebration = document.createElement('div');
    celebration.style.cssText = 
        'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);' +
        'background: #6C63FF; color: white; padding: 2rem 3rem; border-radius: 20px;' +
        'font-family: "Fredoka One", cursive; font-size: 1.5rem; z-index: 9999;' +
        'animation: celebrationPop 0.5s ease; box-shadow: 0 10px 40px rgba(108,99,255,0.5);';
    celebration.textContent = '🎉 +' + xp + ' XP!';
    
    document.body.appendChild(celebration);
    
    // Add the animation keyframes dynamically
    if (!document.getElementById('celebrationStyle')) {
        const style = document.createElement('style');
        style.id = 'celebrationStyle';
        style.textContent = '@keyframes celebrationPop { 0% { transform: translate(-50%, -50%) scale(0); } 50% { transform: translate(-50%, -50%) scale(1.2); } 100% { transform: translate(-50%, -50%) scale(1); } }';
        document.head.appendChild(style);
    }
    
    // Remove after 2 seconds
    setTimeout(function() {
        celebration.remove();
    }, 2000);
}

// ===== GENERIC MODAL (for safety tips, alternatives, tutorial, etc.) =====
function showInfoModal(title, body) {
    const existing = document.getElementById('polarisModal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'polarisModal';
    overlay.className = 'modal-overlay';
    overlay.innerHTML =
        '<div class="modal-card">' +
            '<h3 class="modal-title">' + title + '</h3>' +
            '<div class="modal-body">' + body + '</div>' +
            '<button type="button" class="btn btn-primary modal-close-btn">Got it</button>' +
        '</div>';

    overlay.addEventListener('click', function(e) {
        if (e.target === overlay || e.target.classList.contains('modal-close-btn')) {
            overlay.remove();
        }
    });

    document.body.appendChild(overlay);
}

function openSafetyModal(challengeId) {
    const ch = getChallengeById(challengeId);
    if (!ch) return;
    const content =
        '<p><strong>Safety first:</strong> ' + ch.safety + '</p>' +
        (ch.warmup ? '<p><strong>Warm-up idea:</strong> ' + ch.warmup + '</p>' : '') +
        (ch.cooldown ? '<p><strong>Cool-down idea:</strong> ' + ch.cooldown + '</p>' : '') +
        '<p style="font-size:0.85rem;margin-top:0.75rem;">If you feel pain, dizziness, or discomfort, stop immediately and rest. Talk to a trusted adult or doctor if you’re unsure.</p>';
    showInfoModal(ch.icon + ' ' + ch.name + ' — Safety Tips', content);
}

function openAlternativeModal(challengeId) {
    const ch = getChallengeById(challengeId);
    if (!ch) return;
    const content =
        '<p><strong>Easier / injury-safe option:</strong> ' + ch.easier + '</p>' +
        '<p style="font-size:0.85rem;margin-top:0.75rem;">Choose the version that feels safe for your body. Slow, consistent movement is better than pushing too hard.</p>';
    showInfoModal(ch.icon + ' ' + ch.name + ' — Easier Version', content);
}


// ===== BADGE SYSTEM =====
const badges = [
    { id: 'first_step', name: 'First Step', icon: '👟', requirement: 'Complete 1 challenge', check: function(xp, count) { return count >= 1; } },
    { id: 'getting_started', name: 'Getting Started', icon: '🌱', requirement: 'Earn 100 XP', check: function(xp, count) { return xp >= 100; } },
    { id: 'triple_threat', name: 'Triple Threat', icon: '3️⃣', requirement: 'Complete 3 challenges', check: function(xp, count) { return count >= 3; } },
    { id: 'xp_hunter', name: 'XP Hunter', icon: '⭐', requirement: 'Earn 300 XP', check: function(xp, count) { return xp >= 300; } },
    { id: 'half_way', name: 'Half Way', icon: '🏔️', requirement: 'Complete 4 challenges', check: function(xp, count) { return count >= 4; } },
    { id: 'power_player', name: 'Power Player', icon: '💪', requirement: 'Earn 500 XP', check: function(xp, count) { return xp >= 500; } },
    { id: 'champion', name: 'Champion', icon: '🏆', requirement: 'Complete 6 challenges', check: function(xp, count) { return count >= 6; } },
    { id: 'legend', name: 'Legend', icon: '👑', requirement: 'Earn 1000 XP', check: function(xp, count) { return xp >= 1000; } },
];

function checkBadges(totalXP, completedCount) {
    let earnedBadges = JSON.parse(localStorage.getItem('polaris_badges') || '[]');
    
    badges.forEach(function(badge) {
        if (!earnedBadges.includes(badge.id) && badge.check(totalXP, completedCount)) {
            earnedBadges.push(badge.id);
            // Show notification for new badge
            showBadgeNotification(badge);
        }
    });
    
    localStorage.setItem('polaris_badges', JSON.stringify(earnedBadges));
}

function showBadgeNotification(badge) {
    const notification = document.createElement('div');
    notification.style.cssText = 
        'position: fixed; bottom: 2rem; right: 2rem; background: white; padding: 1.5rem;' +
        'border-radius: 16px; box-shadow: 0 8px 30px rgba(0,0,0,0.2); z-index: 9999;' +
        'font-family: "Nunito", sans-serif; max-width: 300px;' +
        'animation: slideIn 0.3s ease;';
    notification.innerHTML = 
        '<div style="font-size: 2rem; margin-bottom: 0.5rem;">' + badge.icon + '</div>' +
        '<strong style="font-family: \'Fredoka One\', cursive; color: #1A1A2E;">Badge Unlocked!</strong>' +
        '<p style="margin-top: 0.25rem; color: #4A4A6A; font-size: 0.9rem;">' + badge.name + ' — ' + badge.requirement + '</p>';
    
    document.body.appendChild(notification);
    
    setTimeout(function() { notification.remove(); }, 4000);
}

// ===== LEVEL & STREAK POPUPS =====
function getLevelFromXP(xp) {
    return Math.floor(xp / 200) + 1;
}

function showLevelUpPopup(level) {
    const notification = document.createElement('div');
    notification.className = 'toast toast-level';
    notification.innerHTML =
        '<div class="toast-icon">🚀</div>' +
        '<div class="toast-content">' +
            '<strong>Level Up!</strong>' +
            '<p>You reached Level ' + level + '. Nice work!</p>' +
        '</div>';
    document.body.appendChild(notification);
    setTimeout(function() { notification.remove(); }, 4000);
}

function checkStreakMilestones(streak) {
    const milestones = [3, 7, 14];
    let reached = JSON.parse(localStorage.getItem('polaris_streak_milestones') || '[]');
    let changed = false;

    milestones.forEach(function(m) {
        if (streak >= m && !reached.includes(m)) {
            reached.push(m);
            changed = true;
            showStreakPopup(m);
        }
    });

    if (changed) {
        localStorage.setItem('polaris_streak_milestones', JSON.stringify(reached));
    }
}

function showStreakPopup(days) {
    const notification = document.createElement('div');
    notification.className = 'toast toast-streak';
    notification.innerHTML =
        '<div class="toast-icon">🔥</div>' +
        '<div class="toast-content">' +
            '<strong>Streak milestone!</strong>' +
            '<p>You’ve stayed active for ' + days + ' days in a row.</p>' +
        '</div>';
    document.body.appendChild(notification);
    setTimeout(function() { notification.remove(); }, 4000);
}


// ===== PROGRESS PAGE =====
function initProgress() {
    const progressOverview = document.getElementById('progressOverview');
    if (!progressOverview) return;  // Only run on progress page
    
    const totalXP = parseInt(localStorage.getItem('polaris_xp') || '0');
    const completed = getCompletedChallenges();
    const earnedBadges = JSON.parse(localStorage.getItem('polaris_badges') || '[]');
    const streak = parseInt(localStorage.getItem('polaris_streak') || '0');
    
    // Calculate level (every 200 XP = 1 level)
    const level = Math.floor(totalXP / 200) + 1;
    const xpInLevel = totalXP % 200;
    const xpPercent = (xpInLevel / 200) * 100;
    
    // Update overview cards
    document.getElementById('progressXP').textContent = totalXP;
    document.getElementById('progressLevel').textContent = level;
    document.getElementById('progressCompleted').textContent = completed.length;
    document.getElementById('progressStreak').textContent = streak;
    
    // Update XP bar
    const xpFill = document.getElementById('progressXPFill');
    if (xpFill) {
        setTimeout(function() {
            xpFill.style.width = xpPercent + '%';
        }, 300);
    }
    
    document.getElementById('progressXPText').textContent = 
        xpInLevel + ' / 200 XP to Level ' + (level + 1);
    
    // Display badges
    const badgesGrid = document.getElementById('badgesGrid');
    if (badgesGrid) {
        badgesGrid.innerHTML = badges.map(function(badge) {
            const isEarned = earnedBadges.includes(badge.id);
            return '<div class="badge-item' + (isEarned ? '' : ' locked') + '">' +
                '<span class="badge-icon">' + badge.icon + '</span>' +
                '<span class="badge-name">' + badge.name + '</span>' +
                '<span style="font-size: 0.7rem; color: #4A4A6A;">' + badge.requirement + '</span>' +
            '</div>';
        }).join('');
    }
    
    // Display streak calendar
    displayStreakCalendar();
}


// ===== STREAK SYSTEM =====
function updateStreak() {
    const today = new Date().toDateString();
    const lastActive = localStorage.getItem('polaris_lastActive');
    let streak = parseInt(localStorage.getItem('polaris_streak') || '0');
    
    if (lastActive !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastActive === yesterday.toDateString()) {
            // Consecutive day - increase streak!
            streak += 1;
        } else if (lastActive !== today) {
            // Streak broken - reset to 1
            streak = 1;
        }
        
        localStorage.setItem('polaris_streak', streak.toString());
        localStorage.setItem('polaris_lastActive', today);
        
        // Save active dates for calendar
        let activeDates = JSON.parse(localStorage.getItem('polaris_activeDates') || '[]');
        if (!activeDates.includes(today)) {
            activeDates.push(today);
            localStorage.setItem('polaris_activeDates', JSON.stringify(activeDates));
        }
    }
    
    checkStreakMilestones(streak);
}

function displayStreakCalendar() {
    const calendarGrid = document.getElementById('streakCalendar');
    if (!calendarGrid) return;
    
    const activeDates = JSON.parse(localStorage.getItem('polaris_activeDates') || '[]');
    const today = new Date();
    
    // Show last 14 days
    let calendarHTML = '';
    for (let i = 13; i >= 0; i--) {
        const date = new Date();
        date.setDate(today.getDate() - i);
        const dateStr = date.toDateString();
        const isActive = activeDates.includes(dateStr);
        const isToday = i === 0;
        
        calendarHTML += '<div class="streak-day' + 
            (isActive ? ' active' : '') + 
            (isToday ? ' today' : '') + '">' +
            date.getDate() + '</div>';
    }
    
    calendarGrid.innerHTML = calendarHTML;
}

// ===== WEEKLY SUMMARY (XP, challenges, best day, mood trend) =====
function initWeeklySummary() {
    const xpEl = document.getElementById('weeklyXP');
    if (!xpEl) return; // Only on pages that have weekly summary section

    const summary = calculateWeeklySummary();
    const chalEl = document.getElementById('weeklyChallenges');
    const bestDayEl = document.getElementById('weeklyBestDay');
    const moodEl = document.getElementById('weeklyMoodTrend');

    xpEl.textContent = summary.totalXP;
    if (chalEl) chalEl.textContent = summary.totalChallenges;
    if (bestDayEl) bestDayEl.textContent = summary.bestDayLabel;
    if (moodEl) moodEl.textContent = summary.moodTrend;
}

function calculateWeeklySummary() {
    const log = JSON.parse(localStorage.getItem('polaris_activity_log') || '[]');
    const now = new Date();
    const start = new Date();
    start.setDate(now.getDate() - 6); // last 7 days including today
    start.setHours(0, 0, 0, 0);

    let totalXP = 0;
    let totalChallenges = 0;
    const xpByDate = {};

    log.forEach(function(entry) {
        if (!entry.ts) return;
        const ts = new Date(entry.ts);
        if (ts >= start && ts <= now) {
            totalXP += entry.xp || 0;
            totalChallenges += 1;
            const key = ts.toDateString();
            xpByDate[key] = (xpByDate[key] || 0) + (entry.xp || 0);
        }
    });

    // Best day
    let bestDayLabel = 'No activity yet';
    let bestXP = 0;
    Object.keys(xpByDate).forEach(function(dateStr) {
        const xp = xpByDate[dateStr];
        if (xp > bestXP) {
            bestXP = xp;
            const d = new Date(dateStr);
            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            bestDayLabel = dayNames[d.getDay()] + ' (' + xp + ' XP)';
        }
    });

    // Mood trend
    const moodLog = JSON.parse(localStorage.getItem('polaris_mood_log') || '[]');
    let moodSum = 0;
    let moodCount = 0;
    moodLog.forEach(function(entry) {
        const d = new Date(entry.date);
        if (d >= start && d <= now && typeof entry.mood === 'number') {
            moodSum += entry.mood;
            moodCount += 1;
        }
    });
    let moodTrend = 'No mood logs yet';
    if (moodCount > 0) {
        const avg = moodSum / moodCount;
        if (avg < 2) moodTrend = 'Mostly low mood — be kind to yourself 💙';
        else if (avg < 3.5) moodTrend = 'Mixed moods — some ups and downs 🌱';
        else moodTrend = 'Mostly positive mood — great job balancing health 😊';
    }

    return {
        totalXP: totalXP,
        totalChallenges: totalChallenges,
        bestDayLabel: bestDayLabel,
        moodTrend: moodTrend
    };
}


// ===== LEADERBOARD =====
/*
   Since this is a demo website, we generate fake leaderboard data.
   In a real app, this would come from a database/server.
*/
function initLeaderboard() {
    const leaderboardBody = document.getElementById('leaderboardBody');
    if (!leaderboardBody) return;
    
    // Sample leaderboard data
    const leaderboardData = [
        { rank: 1, avatar: '🦁', name: 'FitLion23', xp: 2450, level: 13, streak: 15 },
        { rank: 2, avatar: '🐉', name: 'DragonRunner', xp: 2100, level: 11, streak: 12 },
        { rank: 3, avatar: '🦊', name: 'QuickFox', xp: 1890, level: 10, streak: 9 },
        { rank: 4, avatar: '🐺', name: 'WolfPack99', xp: 1650, level: 9, streak: 7 },
        { rank: 5, avatar: '🦅', name: 'EagleEyes', xp: 1420, level: 8, streak: 11 },
        { rank: 6, avatar: '🐻', name: 'BearStrength', xp: 1200, level: 7, streak: 5 },
        { rank: 7, avatar: '🦈', name: 'SharkMode', xp: 980, level: 5, streak: 4 },
        { rank: 8, avatar: '🐯', name: 'TigerFit', xp: 750, level: 4, streak: 3 },
        { rank: 9, avatar: '🦜', name: 'ParrotPower', xp: 520, level: 3, streak: 2 },
        { rank: 10, avatar: '🐢', name: 'SteadyTurtle', xp: 300, level: 2, streak: 6 },
    ];
    
    // Add the current user if they have XP
    const userXP = parseInt(localStorage.getItem('polaris_xp') || '0');
    const username = localStorage.getItem('polaris_username') || 'You';
    
    if (userXP > 0) {
        leaderboardData.push({
            rank: 0,  // Will be calculated
            avatar: '🌟',
            name: username + ' (You)',
            xp: userXP,
            level: Math.floor(userXP / 200) + 1,
            streak: parseInt(localStorage.getItem('polaris_streak') || '0'),
            isUser: true
        });
        
        // Sort by XP (highest first)
        leaderboardData.sort(function(a, b) { return b.xp - a.xp; });
        
        // Recalculate ranks
        leaderboardData.forEach(function(entry, index) {
            entry.rank = index + 1;
        });
    }
    
    // Build the table rows
    leaderboardBody.innerHTML = leaderboardData.map(function(entry) {
        const rankClass = entry.rank <= 3 ? ' rank-' + entry.rank : '';
        const userHighlight = entry.isUser ? ' style="background: #E8E6FF;"' : '';
        
        return '<tr class="' + rankClass + '"' + userHighlight + '>' +
            '<td>' + (entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : '#' + entry.rank) + '</td>' +
            '<td><span class="leaderboard-avatar">' + entry.avatar + '</span> ' + entry.name + '</td>' +
            '<td>' + entry.xp.toLocaleString() + ' XP</td>' +
            '<td>Level ' + entry.level + '</td>' +
            '<td>🔥 ' + entry.streak + ' days</td>' +
        '</tr>';
    }).join('');
}

// ===== ACTIVITY LOGGING (used for weekly summary & goals) =====
function logActivity(source, challenge, xp) {
    const log = JSON.parse(localStorage.getItem('polaris_activity_log') || '[]');
    const now = new Date();
    log.push({
        ts: now.toISOString(),
        date: now.toDateString(),
        source: source,
        challengeId: challenge ? challenge.id : null,
        minutes: challenge ? challenge.duration : null,
        xp: xp
    });
    // Keep log size reasonable
    if (log.length > 500) {
        log.splice(0, log.length - 500);
    }
    localStorage.setItem('polaris_activity_log', JSON.stringify(log));
}


// ===== WORKOUT TIMER =====
/*
   A simple countdown timer for challenges.
   Uses setInterval to count down every second.
*/
let timerInterval = null;
let timerSeconds = 0;
let timerRunning = false;

function initTimer() {
    const timerDisplay = document.getElementById('timerDisplay');
    if (!timerDisplay) return;
    
    // Default: 5 minutes
    timerSeconds = 5 * 60;
    updateTimerDisplay();
}

function setTimer(minutes) {
    timerSeconds = minutes * 60;
    timerRunning = false;
    if (timerInterval) clearInterval(timerInterval);
    updateTimerDisplay();
}

function startTimer() {
    if (timerRunning) return;
    timerRunning = true;
    
    timerInterval = setInterval(function() {
        timerSeconds--;
        updateTimerDisplay();
        
        if (timerSeconds <= 0) {
            clearInterval(timerInterval);
            timerRunning = false;
            // Timer finished!
            document.getElementById('timerDisplay').textContent = "⏰ Time's Up!";
            document.getElementById('timerDisplay').style.color = '#FF5252';
        }
    }, 1000);  // Run every 1000ms (1 second)
}

function pauseTimer() {
    timerRunning = false;
    if (timerInterval) clearInterval(timerInterval);
}

function resetTimer() {
    pauseTimer();
    timerSeconds = 5 * 60;
    updateTimerDisplay();
    document.getElementById('timerDisplay').style.color = '';
}

function updateTimerDisplay() {
    const display = document.getElementById('timerDisplay');
    if (!display) return;
    
    // Convert seconds to MM:SS format
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    
    // padStart adds a leading zero if needed (e.g., "05" instead of "5")
    display.textContent = 
        String(minutes).padStart(2, '0') + ':' + 
        String(seconds).padStart(2, '0');
}


// ===== DROPDOWN NAVIGATION =====
function initDropdownNav() {
    // On mobile, toggle open on click instead of hover
    document.querySelectorAll('.dropdown-toggle').forEach(function(toggle) {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const li = this.closest('.dropdown');
            const isOpen = li.classList.contains('open');
            // Close all other dropdowns first
            document.querySelectorAll('.dropdown.open').forEach(function(d) { d.classList.remove('open'); });
            if (!isOpen) li.classList.add('open');
        });
    });
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown.open').forEach(function(d) { d.classList.remove('open'); });
        }
    });
}


// ===== DAILY QUESTS =====
/*
  Each day, 3 challenges are chosen using a date-based number seed so
  every user sees the same 3 quests on the same day.
  Progress resets at midnight (detected by comparing today's date string).
*/
function getDailyQuestIds() {
    const d = new Date();
    // Create a seed from the calendar date
    let seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    const ids = [];
    while (ids.length < 3) {
        // Simple LCG (linear congruential generator)
        seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
        const idx = seed % challenges.length;
        const id = challenges[idx].id;
        if (!ids.includes(id)) ids.push(id);
    }
    return ids;
}

function initDailyQuests() {
    const grid = document.getElementById('dailyQuestGrid');
    if (!grid) return;

    // Reset daily progress if it's a new day
    const today = new Date().toDateString();
    if (localStorage.getItem('polaris_daily_date') !== today) {
        localStorage.setItem('polaris_daily_date', today);
        localStorage.setItem('polaris_daily_completed', '[]');
    }

    renderDailyQuests();
    updateDailyCountdown();
    setInterval(updateDailyCountdown, 1000);
}

function renderDailyQuests() {
    const grid = document.getElementById('dailyQuestGrid');
    if (!grid) return;

    const questIds = getDailyQuestIds();
    const completedToday = JSON.parse(localStorage.getItem('polaris_daily_completed') || '[]');
    const doneCount = completedToday.length;

    // Update progress bar
    const fill = document.getElementById('dailyProgressFill');
    const label = document.getElementById('dailyProgressLabel');
    if (fill) fill.style.width = ((doneCount / 3) * 100) + '%';
    if (label) label.textContent = doneCount + ' / 3 Quests Complete';

    // Show bonus banner when all done
    const banner = document.getElementById('dailyBonusBanner');
    if (banner) banner.classList.toggle('visible', doneCount === 3);

    // Build quest cards
    grid.innerHTML = questIds.map(function(id) {
        const ch = challenges.find(function(c) { return c.id === id; });
        if (!ch) return '';
        const done = completedToday.includes(id);
        return '<div class="quest-card' + (done ? ' completed-quest' : '') + '" data-difficulty="' + ch.difficulty + '">' +
            '<div class="quest-card-header">' +
                '<h3>' + ch.icon + ' ' + ch.name + '</h3>' +
                '<div class="card-badge">' + ch.difficulty + '</div>' +
            '</div>' +
            '<p>' + ch.description + '</p>' +
            '<div class="challenge-actions">' +
                '<button type="button" class="link-btn" onclick="openSafetyModal(' + ch.id + ')">How to do it safely</button>' +
                '<button type="button" class="link-btn" onclick="openAlternativeModal(' + ch.id + ')">Easier version</button>' +
            '</div>' +
            '<ol class="challenge-steps">' +
                ch.steps.map(function(s) { return '<li>' + s + '</li>'; }).join('') +
            '</ol>' +
            '<div class="challenge-footer">' +
                '<span class="challenge-xp">⭐ ' + ch.xp + ' XP  •  ⏱ ' + ch.duration + ' min</span>' +
                '<button class="btn-complete' + (done ? ' completed' : '') + '" ' +
                    'onclick="completeDailyQuest(' + ch.id + ',' + ch.xp + ')" ' +
                    (done ? 'disabled' : '') + '>' +
                    (done ? '✅ Done!' : 'Mark Complete') +
                '</button>' +
            '</div>' +
        '</div>';
    }).join('');
}

function completeDailyQuest(id, xp) {
    let completedToday = JSON.parse(localStorage.getItem('polaris_daily_completed') || '[]');
    if (completedToday.includes(id)) return;
    completedToday.push(id);
    localStorage.setItem('polaris_daily_completed', JSON.stringify(completedToday));

    // Award XP and update global stats (same as regular challenges)
    const previousXP = parseInt(localStorage.getItem('polaris_xp') || '0');
    let totalXP = previousXP + xp;
    // Bonus XP for completing all 3
    if (completedToday.length === 3) totalXP += 50;
    localStorage.setItem('polaris_xp', totalXP.toString());

    const ch = getChallengeById(id);
    logActivity('daily', ch, completedToday.length === 3 ? (xp + 50) : xp);

    updateStreak();
    checkBadges(totalXP, getCompletedChallenges().length);

    const oldLevel = getLevelFromXP(previousXP);
    const newLevel = getLevelFromXP(totalXP);
    if (newLevel > oldLevel) {
        showLevelUpPopup(newLevel);
    }

    showCelebration(completedToday.length === 3 ? xp + 50 : xp);
    renderDailyQuests();
}

function updateDailyCountdown() {
    const el = document.getElementById('dailyCountdown');
    if (!el) return;
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const diff = midnight - now;
    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    el.textContent = h + ':' + m + ':' + s;
}


// ===== BADGES PAGE =====
function initBadgesPage() {
    const grid = document.getElementById('badgesPageGrid');
    if (!grid) return;

    const totalXP = parseInt(localStorage.getItem('polaris_xp') || '0');
    const completed = getCompletedChallenges();
    const earned = JSON.parse(localStorage.getItem('polaris_badges') || '[]');
    const level = Math.floor(totalXP / 200) + 1;
    const xpInLevel = totalXP % 200;

    // Summary
    const summary = document.getElementById('badgesSummaryCount');
    if (summary) summary.textContent = earned.length + ' / ' + badges.length + ' badges earned';

    // XP bar
    const xpFill = document.getElementById('badgesXPFill');
    const xpLabel = document.getElementById('badgesXPLabel');
    if (xpFill) setTimeout(function() { xpFill.style.width = ((xpInLevel / 200) * 100) + '%'; }, 300);
    if (xpLabel) xpLabel.textContent = 'Level ' + level + '  —  ' + xpInLevel + ' / 200 XP';

    // Badge cards
    grid.innerHTML = badges.map(function(badge) {
        const isEarned = earned.includes(badge.id);
        return '<div class="badge-full-card ' + (isEarned ? 'earned' : 'locked') + '">' +
            '<span class="badge-full-icon">' + badge.icon + '</span>' +
            '<span class="badge-full-name">' + badge.name + '</span>' +
            '<span class="badge-full-req">' + badge.requirement + '</span>' +
            (isEarned ? '<span class="badge-earned-tag">✓ Earned</span>' : '') +
        '</div>';
    }).join('');
}


// ===== MOOD CHECK-IN =====
function initMood() {
    const logger = document.getElementById('moodLogger');
    if (!logger) return;

    let selectedMood = null;
    let selectedType = 'General';

    // Mood button clicks
    document.querySelectorAll('.mood-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.mood-btn').forEach(function(b) { b.classList.remove('selected'); });
            this.classList.add('selected');
            selectedMood = parseInt(this.dataset.mood);
            updateMoodMessage(selectedMood);
        });
    });

    // Type button clicks
    document.querySelectorAll('.mood-type-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.mood-type-btn').forEach(function(b) { b.classList.remove('selected'); });
            this.classList.add('selected');
            selectedType = this.dataset.type;
        });
    });

    // Submit
    const submitBtn = document.getElementById('moodSubmit');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            if (selectedMood === null) {
                const msg = document.getElementById('moodMessage');
                if (msg) msg.textContent = 'Please pick a mood first! 👆';
                return;
            }
            const note = document.getElementById('moodNote') ? document.getElementById('moodNote').value.trim() : '';
            logMood(selectedMood, selectedType, note);
            // Reset UI
            document.querySelectorAll('.mood-btn').forEach(function(b) { b.classList.remove('selected'); });
            if (document.getElementById('moodNote')) document.getElementById('moodNote').value = '';
            selectedMood = null;
        });
    }

    displayMoodHistory();
}

function logMood(mood, type, note) {
    const log = JSON.parse(localStorage.getItem('polaris_mood_log') || '[]');
    log.push({ date: new Date().toDateString(), mood: mood, type: type, note: note });
    localStorage.setItem('polaris_mood_log', JSON.stringify(log));
    updateMoodMessage(mood, true);
    displayMoodHistory();
}

function updateMoodMessage(mood, saved) {
    const el = document.getElementById('moodMessage');
    if (!el) return;
    const messages = {
        1: "It's okay to have tough days. You showed up — that's what counts! 💙",
        2: "Feeling a bit low? A little movement can help lift your mood. 🌱",
        3: "Neutral is totally fine. Keep going at your own pace! 👍",
        4: "You're doing great! Keep that positive energy going! 😊",
        5: "You're on fire today! Amazing energy — let's crush it! 🔥"
    };
    el.textContent = saved ? ('Logged! ' + messages[mood]) : messages[mood];
}

function displayMoodHistory() {
    const grid = document.getElementById('moodHistoryGrid');
    if (!grid) return;
    const log = JSON.parse(localStorage.getItem('polaris_mood_log') || '[]');
    const emojis = ['', '😢', '😕', '😐', '😊', '😁'];
    const today = new Date();
    let html = '';
    for (let i = 13; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        const ds = d.toDateString();
        // Find most recent log for this day
        const entry = log.slice().reverse().find(function(e) { return e.date === ds; });
        const isToday = i === 0;
        html += '<div class="mood-day' + (isToday ? ' today' : '') + '">' +
            (entry ? '<span class="mood-emoji">' + emojis[entry.mood] + '</span>' : '') +
            '<span>' + d.getDate() + '</span>' +
        '</div>';
    }
    grid.innerHTML = html;
}


// ===== PROFILE PAGE =====
function initProfile() {
    const card = document.getElementById('profileCard');
    if (!card) return;

    const avatarOptions = ['🏃', '🦁', '🐉', '🦊', '🐺', '🦅', '🐻', '🦈', '🐯', '💪', '🌟', '🎯'];
    const savedAvatar = localStorage.getItem('polaris_avatar') || '🏃';
    const username = localStorage.getItem('polaris_username') || 'Adventurer';
    const email = localStorage.getItem('polaris_email') || '';
    const totalXP = parseInt(localStorage.getItem('polaris_xp') || '0');
    const completed = getCompletedChallenges();
    const streak = parseInt(localStorage.getItem('polaris_streak') || '0');
    const level = Math.floor(totalXP / 200) + 1;

    // Populate display
    const avatarEl = document.getElementById('profileAvatarDisplay');
    const usernameEl = document.getElementById('profileUsernameInput');
    const emailEl = document.getElementById('profileEmailDisplay');
    if (avatarEl) avatarEl.textContent = savedAvatar;
    if (usernameEl) usernameEl.value = username;
    if (emailEl) emailEl.textContent = email;

    // Stats
    const statsMap = { profileStatXP: totalXP, profileStatLevel: level, profileStatDone: completed.length, profileStatStreak: streak };
    Object.keys(statsMap).forEach(function(id) {
        const el = document.getElementById(id);
        if (el) el.textContent = statsMap[id];
    });

    // Avatar grid
    const avatarGrid = document.getElementById('avatarGrid');
    if (avatarGrid) {
        avatarGrid.innerHTML = avatarOptions.map(function(emoji) {
            return '<button class="avatar-option' + (emoji === savedAvatar ? ' selected' : '') + '" onclick="selectAvatar(\'' + emoji + '\')">' + emoji + '</button>';
        }).join('');
    }

    // Username save on blur / Enter
    if (usernameEl) {
        usernameEl.addEventListener('blur', function() { saveUsername(this.value); });
        usernameEl.addEventListener('keydown', function(e) { if (e.key === 'Enter') { this.blur(); } });
    }
}

function saveUsername(val) {
    const name = val.trim() || 'Adventurer';
    localStorage.setItem('polaris_username', name);
    const el = document.getElementById('profileUsernameInput');
    if (el) el.value = name;
}

function selectAvatar(emoji) {
    localStorage.setItem('polaris_avatar', emoji);
    const display = document.getElementById('profileAvatarDisplay');
    if (display) display.textContent = emoji;
    document.querySelectorAll('.avatar-option').forEach(function(btn) {
        btn.classList.toggle('selected', btn.textContent === emoji);
    });
}


// ===== TIPS & RESOURCES =====
const tipsData = [
    {
        category: '🏃 Exercise Form Tips',
        tips: [
            { title: 'Squats', body: 'Keep your chest up, feet shoulder-width apart, and push your knees out over your toes. Lower until your thighs are parallel to the floor.' },
            { title: 'Push-Ups', body: 'Keep your body in a straight line from head to heels. Lower your chest to the floor with elbows at 45°, then press back up.' },
            { title: 'Plank', body: 'Engage your core tight, keep hips level — not sagging or raised. Focus on steady breathing throughout.' },
            { title: 'Lunges', body: 'Step forward and lower your back knee toward the floor. Keep your front knee above your ankle, not past your toes.' },
            { title: 'Jumping Jacks', body: 'Land softly on the balls of your feet to protect your joints. Keep arms controlled and fully extended overhead.' }
        ]
    },
    {
        category: '🔥 Warm-Up & Cool-Down',
        tips: [
            { title: 'Always Warm Up First', body: 'Spend 3–5 minutes doing light movement (arm circles, leg swings, jogging on the spot) to raise your heart rate and prepare muscles.' },
            { title: 'Dynamic vs Static Stretching', body: 'Before exercise: use dynamic stretches (moving). After exercise: use static stretches (hold for 20–30 seconds). Never bounce.' },
            { title: 'Cool Down Slowly', body: 'After intense exercise, walk for 2–3 minutes before stopping. Abruptly stopping can make you feel dizzy.' },
            { title: 'Breathing Resets', body: 'After your workout, take 5 deep breaths: inhale 4 counts, hold 2, exhale 6. This activates your rest-and-digest system.' }
        ]
    },
    {
        category: '💧 Hydration & Nutrition',
        tips: [
            { title: 'Water Before Exercise', body: 'Drink about 500ml (2 cups) of water 1–2 hours before exercising. Dehydration reduces performance by up to 20%.' },
            { title: 'Fuel Your Workout', body: 'Eat a light snack with carbs and protein 30–60 minutes before exercise — e.g., a banana with peanut butter or a small bowl of oats.' },
            { title: 'Rehydrate After', body: 'For every hour of exercise, drink an extra 500–750ml of water afterwards. You lose a lot through sweat even if you don\'t feel it!' },
            { title: 'Listen to Hunger Cues', body: 'Teens need enough energy to fuel both growth and exercise. Never skip meals to "perform better" — proper nutrition is essential.' }
        ]
    },
    {
        category: '🧠 Mental Health & Motivation',
        tips: [
            { title: 'Progress, Not Perfection', body: 'Consistency beats intensity. Showing up for 10 minutes every day beats one 2-hour session per week.' },
            { title: 'Celebrate Small Wins', body: 'Did you complete one challenge today? That\'s a win. Notice your progress, no matter how small it seems.' },
            { title: 'Rest Days Are Important', body: 'Muscles repair and grow during rest, not exercise. Schedule at least 1–2 rest days per week for best results.' },
            { title: 'Exercise and Mood', body: 'Physical activity releases endorphins that reduce stress, anxiety, and improve sleep. Even a 5-minute walk can shift your mood.' }
        ]
    }
];

function initTips() {
    const content = document.getElementById('tipsContent');
    if (!content) return;

    // Tip of the Day — date-seeded
    const allTips = tipsData.flatMap(function(cat) {
        return cat.tips.map(function(t) { return { category: cat.category, title: t.title, body: t.body }; });
    });
    const d = new Date();
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    const todayTip = allTips[seed % allTips.length];

    const todEl = document.getElementById('tipOfDayText');
    const todCat = document.getElementById('tipOfDayCat');
    if (todEl) todEl.textContent = todayTip.title + ': ' + todayTip.body;
    if (todCat) todCat.textContent = todayTip.category;

    // Accordion categories
    const accordion = document.getElementById('tipsAccordion');
    if (!accordion) return;
    accordion.innerHTML = tipsData.map(function(cat, catIdx) {
        return '<div class="tips-category">' +
            '<button class="tip-category-header" data-cat="' + catIdx + '">' +
                cat.category + '<span class="tip-chevron">▼</span>' +
            '</button>' +
            '<div class="tip-category-body" id="tipBody' + catIdx + '">' +
                cat.tips.map(function(tip) {
                    return '<div class="tip-item"><strong>' + tip.title + '</strong>' + tip.body + '</div>';
                }).join('') +
            '</div>' +
        '</div>';
    }).join('');

    // Wire accordion buttons
    accordion.querySelectorAll('.tip-category-header').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const catIdx = this.dataset.cat;
            const body = document.getElementById('tipBody' + catIdx);
            const isOpen = body.classList.contains('open');
            // Close all
            accordion.querySelectorAll('.tip-category-body').forEach(function(b) { b.classList.remove('open'); });
            accordion.querySelectorAll('.tip-category-header').forEach(function(h) { h.classList.remove('open'); });
            // Toggle clicked
            if (!isOpen) { body.classList.add('open'); this.classList.add('open'); }
        });
    });
}


// ===== RESET DATA (for testing) =====
/*
   This function clears all saved data.
   Useful during development/testing.
*/
function resetAllData() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone!')) {
        localStorage.removeItem('polaris_xp');
        localStorage.removeItem('polaris_completed');
        localStorage.removeItem('polaris_badges');
        localStorage.removeItem('polaris_streak');
        localStorage.removeItem('polaris_lastActive');
        localStorage.removeItem('polaris_activeDates');
        localStorage.removeItem('polaris_username');
        localStorage.removeItem('polaris_email');
        localStorage.removeItem('polaris_clan');
        localStorage.removeItem('polaris_clan_members');
        localStorage.removeItem('polaris_activity_log');
        localStorage.removeItem('polaris_weekly_goal');
        localStorage.removeItem('polaris_goal_achieved');
        localStorage.removeItem('polaris_streak_milestones');
        localStorage.removeItem('polaris_seenTutorial');
        localStorage.removeItem('polaris_reports');
        localStorage.removeItem('polaris_loggedIn');
        
        // Reload the page
        window.location.reload();
    }
}


// ===== WEEKLY GOAL SETTING =====
function initWeeklyGoals() {
    const section = document.getElementById('weeklyGoalSection');
    if (!section) return;

    const form = document.getElementById('weeklyGoalForm');
    const typeSelect = document.getElementById('goalType');
    const targetInput = document.getElementById('goalTarget');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const type = typeSelect ? typeSelect.value : 'xp';
            const target = parseInt(targetInput.value || '0', 10);
            if (!target || target <= 0) return;

            const now = new Date();
            const goal = {
                type: type,
                target: target,
                startTs: now.toISOString(),
                achieved: false
            };
            localStorage.setItem('polaris_weekly_goal', JSON.stringify(goal));
            localStorage.removeItem('polaris_goal_achieved');
            updateWeeklyGoalProgress();
        });
    }

    updateWeeklyGoalProgress();
}

function updateWeeklyGoalProgress() {
    const bar = document.getElementById('weeklyGoalProgressFill');
    const label = document.getElementById('weeklyGoalProgressLabel');
    const status = document.getElementById('weeklyGoalStatus');
    const raw = localStorage.getItem('polaris_weekly_goal');
    if (!bar || !label || !status) return;

    if (!raw) {
        bar.style.width = '0%';
        label.textContent = 'No goal set yet — choose one above.';
        status.textContent = 'Goal type: —';
        return;
    }

    const goal = JSON.parse(raw);
    const start = new Date(goal.startTs);
    const now = new Date();
    const weekLater = new Date(start);
    weekLater.setDate(start.getDate() + 7);

    if (now > weekLater) {
        bar.style.width = '0%';
        label.textContent = 'Last week\'s goal has ended. Set a new one!';
        status.textContent = 'Goal type: ' + goal.type.toUpperCase();
        return;
    }

    const log = JSON.parse(localStorage.getItem('polaris_activity_log') || '[]');
    let xp = 0;
    let challengesCount = 0;
    let minutes = 0;

    log.forEach(function(entry) {
        if (!entry.ts) return;
        const ts = new Date(entry.ts);
        if (ts >= start && ts <= now) {
            xp += entry.xp || 0;
            challengesCount += 1;
            minutes += entry.minutes || 0;
        }
    });

    let current = 0;
    if (goal.type === 'challenges') current = challengesCount;
    else if (goal.type === 'minutes') current = minutes;
    else current = xp;

    const percent = Math.max(0, Math.min(100, (current / goal.target) * 100));
    bar.style.width = percent + '%';

    let unit = 'XP';
    if (goal.type === 'challenges') unit = 'challenges';
    if (goal.type === 'minutes') unit = 'minutes';

    label.textContent = current + ' / ' + goal.target + ' ' + unit + ' this week';
    status.textContent = 'Goal type: ' + goal.type.toUpperCase();

    if (current >= goal.target && !goal.achieved) {
        goal.achieved = true;
        localStorage.setItem('polaris_weekly_goal', JSON.stringify(goal));
        localStorage.setItem('polaris_goal_achieved', 'true');
        showGoalAchievedPopup(unit);
    }
}

function showGoalAchievedPopup(unit) {
    const notification = document.createElement('div');
    notification.className = 'toast toast-goal';
    notification.innerHTML =
        '<div class="toast-icon">🎯</div>' +
        '<div class="toast-content">' +
            '<strong>Weekly goal achieved!</strong>' +
            '<p>You smashed your ' + unit + ' goal. Amazing consistency!</p>' +
        '</div>';
    document.body.appendChild(notification);
    setTimeout(function() { notification.remove(); }, 5000);
}


// ===== BACKUP (EXPORT / IMPORT) =====
function initBackupSection() {
    const exportBtn = document.getElementById('backupExportBtn');
    const importInput = document.getElementById('backupImportInput');

    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            exportProgress();
        });
    }

    if (importInput) {
        importInput.addEventListener('change', function(event) {
            const file = event.target.files && event.target.files[0];
            if (file) {
                importProgressFromFile(file);
            }
        });
    }
}

function exportProgress() {
    const backup = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.indexOf('polaris_') === 0) {
            backup[key] = localStorage.getItem(key);
        }
    }
    const json = JSON.stringify(backup, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'polaris-progress-backup.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function importProgressFromFile(file) {
    if (!confirm('Importing a backup will overwrite your current Polaris data on this device. Continue?')) {
        return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            Object.keys(data).forEach(function(key) {
                if (key.indexOf('polaris_') === 0) {
                    localStorage.setItem(key, data[key]);
                }
            });
            alert('Backup imported successfully! The page will reload to show your restored progress.');
            window.location.reload();
        } catch (err) {
            alert('Sorry, that file could not be read. Make sure you selected a valid Polaris backup JSON file.');
        }
    };
    reader.readAsText(file);
}


// ===== SIMPLE CLAN / TEAM SYSTEM (local-only concept) =====
function initClanSystem() {
    const container = document.getElementById('clanPage');
    if (!container) return;

    const createForm = document.getElementById('clanCreateForm');
    const joinForm = document.getElementById('clanJoinForm');

    if (createForm) {
        createForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('clanName').value.trim();
            const tag = document.getElementById('clanTag').value.trim().toUpperCase();
            const emblem = document.getElementById('clanEmblem').value || '⭐';
            if (!name || !tag) return;

            const code = generateClanCode(tag);
            const clan = {
                name: name,
                tag: tag,
                emblem: emblem,
                code: code,
                role: 'Leader',
                createdAt: new Date().toISOString()
            };
            localStorage.setItem('polaris_clan', JSON.stringify(clan));
            renderClanSection();
        });
    }

    if (joinForm) {
        joinForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('joinEmail').value.trim();
            const codeInput = document.getElementById('joinCode').value.trim().toUpperCase();
            if (!email || !codeInput) return;

            // For this school project, we simulate joining by checking if a clan
            // already exists locally and the code matches. In a real app this
            // would come from a server/database.
            const existing = localStorage.getItem('polaris_clan');
            if (!existing) {
                alert('No clan with that code exists on this device yet. Try creating one first.');
                return;
            }
            const clan = JSON.parse(existing);
            if (clan.code !== codeInput) {
                alert('Clan code does not match. Please check and try again.');
                return;
            }

            clan.role = 'Member';
            clan.joinedEmail = email;
            localStorage.setItem('polaris_clan', JSON.stringify(clan));
            renderClanSection();
        });
    }

    renderClanSection();
}

function generateClanCode(tag) {
    const random = Math.floor(1000 + Math.random() * 9000);
    return tag.slice(0, 3).toUpperCase() + '-' + random;
}

function renderClanSection() {
    const info = document.getElementById('clanInfo');
    const leaderboardBody = document.getElementById('clanLeaderboardBody');
    if (!info || !leaderboardBody) return;

    const raw = localStorage.getItem('polaris_clan');
    if (!raw) {
        info.innerHTML = '<p>You are not in a clan yet. Create one or join using a code.</p>';
        leaderboardBody.innerHTML = '';
        return;
    }

    const clan = JSON.parse(raw);
    const userXP = parseInt(localStorage.getItem('polaris_xp') || '0');

    // In this demo, clan XP is your XP plus a few example members to show how
    // the concept works without a real database.
    const simulatedMembers = [
        { name: 'Teammate A', xp: Math.floor(userXP * 0.6) },
        { name: 'Teammate B', xp: Math.floor(userXP * 0.4) }
    ];
    const clanXP = userXP + simulatedMembers.reduce(function(sum, m) { return sum + m.xp; }, 0);

    const weekly = calculateWeeklySummary();

    info.innerHTML =
        '<h3>' + clan.emblem + ' ' + clan.name + ' [' + clan.tag + ']</h3>' +
        '<p>Role: <strong>' + clan.role + '</strong></p>' +
        '<p>Invite code: <code>' + clan.code + '</code> (share this with trusted friends only).</p>' +
        '<p>Total Clan XP (concept): <strong>' + clanXP + ' XP</strong></p>' +
        '<div class="clan-missions">' +
            '<h4>Clan Missions (Concept)</h4>' +
            '<ul>' +
                '<li>Daily mission: each member completes at least <strong>1 challenge</strong> today.</li>' +
                '<li>Weekly mission: earn <strong>200+ XP as a clan</strong> this week. You currently have <strong>' + weekly.totalXP + ' XP</strong>.</li>' +
                '<li>Consistency mission: keep a personal streak going for <strong>3+ days</strong>.</li>' +
            '</ul>' +
        '</div>';

    // Simple sample clan leaderboard
    const sampleClans = [
        { rank: 1, name: 'Galaxy Grinders', tag: 'GAL', emblem: '🌌', xp: 6200 },
        { rank: 2, name: 'Cardio Crew', tag: 'CRW', emblem: '🚴', xp: 5100 },
        { rank: 3, name: 'Mindful Meteors', tag: 'MMT', emblem: '☄️', xp: 4300 }
    ];

    sampleClans.push({
        rank: 0,
        name: clan.name,
        tag: clan.tag,
        emblem: clan.emblem,
        xp: clanXP,
        isUserClan: true
    });

    sampleClans.sort(function(a, b) { return b.xp - a.xp; });
    sampleClans.forEach(function(c, index) { c.rank = index + 1; });

    leaderboardBody.innerHTML = sampleClans.map(function(c) {
        const highlight = c.isUserClan ? ' style="background:#E8E6FF;"' : '';
        return '<tr' + highlight + '>' +
            '<td>' + (c.rank <= 3 ? ['🥇','🥈','🥉'][c.rank - 1] : '#' + c.rank) + '</td>' +
            '<td>' + c.emblem + ' ' + c.name + ' [' + c.tag + ']</td>' +
            '<td>' + c.xp.toLocaleString() + ' XP</td>' +
        '</tr>';
    }).join('');
}


// ===== ONBOARDING TUTORIAL (first-time walkthrough) =====
function initOnboardingTutorial() {
    if (localStorage.getItem('polaris_seenTutorial') === 'true') return;
    // Only show on home page to avoid interrupting mid-session flows
    const hero = document.querySelector('.hero');
    if (!hero) return;

    setTimeout(function() {
        showTutorialOverlay();
    }, 800);
}

function showTutorialOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'polarisTutorial';
    overlay.className = 'modal-overlay tutorial-overlay';
    overlay.innerHTML =
        '<div class="modal-card tutorial-card">' +
            '<div class="tutorial-step" data-step="1">' +
                '<h3>This is XP ⭐</h3>' +
                '<p>Every completed challenge gives you XP. XP helps you level up and unlock badges.</p>' +
                '<button type="button" class="btn btn-primary tutorial-next">Next</button>' +
            '</div>' +
            '<div class="tutorial-step" data-step="2" style="display:none;">' +
                '<h3>This is your streak 🔥</h3>' +
                '<p>Completing at least one challenge per day builds a streak. Hit 3, 7, and 14 days for special milestones.</p>' +
                '<button type="button" class="btn btn-primary tutorial-next">Next</button>' +
            '</div>' +
            '<div class="tutorial-step" data-step="3" style="display:none;">' +
                '<h3>These are Daily Quests 🗓️</h3>' +
                '<p>Each day, you get 3 fresh quests. Finish them all for bonus XP and a quick win.</p>' +
                '<button type="button" class="btn btn-primary tutorial-finish">Got it!</button>' +
            '</div>' +
        '</div>';

    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            localStorage.setItem('polaris_seenTutorial', 'true');
            overlay.remove();
        }
    });

    overlay.querySelectorAll('.tutorial-next').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const current = this.closest('.tutorial-step');
            const step = parseInt(current.dataset.step, 10);
            const next = overlay.querySelector('.tutorial-step[data-step="' + (step + 1) + '"]');
            if (next) {
                current.style.display = 'none';
                next.style.display = 'block';
            }
        });
    });

    const finishBtn = overlay.querySelector('.tutorial-finish');
    if (finishBtn) {
        finishBtn.addEventListener('click', function() {
            localStorage.setItem('polaris_seenTutorial', 'true');
            overlay.remove();
        });
    }

    document.body.appendChild(overlay);
}


// ===== SEARCH + ADVANCED FILTERS (challenges page helper) =====
function initSearchAndFilters() {
    // Logic is already wired inside initChallenges/displayChallenges.
    // This function exists to match the init call structure and could be
    // expanded in future if needed.
}


// ===== ACCOUNT / SAFETY PAGE HELPERS =====
function initAccountPage() {
    const account = document.getElementById('accountPage');
    if (!account) return;

    const nameEl = document.getElementById('accountUsername');
    const emailEl = document.getElementById('accountEmail');
    const logoutBtn = document.getElementById('accountLogoutBtn');

    const username = localStorage.getItem('polaris_username') || 'Adventurer';
    const email = localStorage.getItem('polaris_email') || 'Not set';

    if (nameEl) nameEl.textContent = username;
    if (emailEl) emailEl.textContent = email;

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            handleLogout();
        });
    }
}


// ===== SIMPLE LOGIN / LOGOUT =====
function initAuthPage() {
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutPageBtn');
    const statusText = document.getElementById('loginStatusText');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('loginUsername').value.trim();
            const email = document.getElementById('loginEmail').value.trim();
            if (!username || !email) return;
            localStorage.setItem('polaris_username', username);
            localStorage.setItem('polaris_email', email);
            localStorage.setItem('polaris_loggedIn', 'true');
            if (statusText) {
                statusText.textContent = 'Logged in as ' + username + '. You can now close this page or explore challenges.';
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            handleLogout();
            if (statusText) {
                statusText.textContent = 'You have been logged out on this device.';
            }
        });
    }
}

function handleLogout() {
    localStorage.removeItem('polaris_loggedIn');
}


// ===== HELP / FAQ PAGE (report a problem form) =====
function initHelpPage() {
    const form = document.getElementById('reportForm');
    if (!form) return;

    const status = document.getElementById('reportStatus');

    // Show existing count
    const existing = JSON.parse(localStorage.getItem('polaris_reports') || '[]');
    if (status && existing.length > 0) {
        status.textContent = existing.length + ' report(s) saved on this device.';
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const type = document.getElementById('reportType').value;
        const message = document.getElementById('reportMessage').value.trim();
        const email = document.getElementById('reportEmail').value.trim();
        if (!message) return;

        const reports = JSON.parse(localStorage.getItem('polaris_reports') || '[]');
        reports.push({
            type: type,
            message: message,
            email: email,
            date: new Date().toISOString()
        });
        localStorage.setItem('polaris_reports', JSON.stringify(reports));

        form.reset();
        if (status) {
            status.textContent = 'Report saved locally. Total reports on this device: ' + reports.length + '.';
        }
    });
}