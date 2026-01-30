// ===== SEARCH.JS - Search Functionality =====

// Sample Data
const searchData = {
    communities: [
        {
            id: 1,
            type: 'community',
            title: 'Tech Pioneers Myanmar',
            description: 'Innovate & build the future with code. Join the largest tech community in Myanmar.',
            icon: '💻',
            members: 1247,
            tags: ['Coding', 'AI', 'Startup', 'Web Dev'],
            url: 'community.html'
        },
        {
            id: 2,
            type: 'community',
            title: 'Creative Artists Hub',
            description: 'Express, collaborate, and showcase art. Connect with designers, artists, and musicians.',
            icon: '🎨',
            members: 850,
            tags: ['Design', 'Art', 'Music', 'UI/UX'],
            url: 'community.html'
        },
        {
            id: 3,
            type: 'community',
            title: 'Startup Founders',
            description: 'Launch your vision, find co-founders. Network with entrepreneurs and investors.',
            icon: '🚀',
            members: 500,
            tags: ['Business', 'Pitch', 'Funding', 'Entrepreneurship'],
            url: 'community.html'
        },
        {
            id: 4,
            type: 'community',
            title: 'Career Builders',
            description: 'Network, upskill, and land jobs. Get career advice and job opportunities.',
            icon: '💼',
            members: 2500,
            tags: ['Jobs', 'Resume', 'Interview', 'Career'],
            url: 'community.html'
        },
        {
            id: 5,
            type: 'community',
            title: 'Python Developers Myanmar',
            description: 'Everything Python - from basics to advanced. Data science, web dev, and automation.',
            icon: '🐍',
            members: 780,
            tags: ['Python', 'Data Science', 'Django', 'Flask'],
            url: 'community.html'
        },
        {
            id: 6,
            type: 'community',
            title: 'Digital Marketing Pros',
            description: 'Learn and share digital marketing strategies. SEO, social media, and content.',
            icon: '📈',
            members: 620,
            tags: ['Marketing', 'SEO', 'Social Media', 'Content'],
            url: 'community.html'
        }
    ],
    events: [
        {
            id: 1,
            type: 'event',
            title: 'AI & Machine Learning Basics',
            description: 'Learn the fundamentals of AI and ML with hands-on Python exercises.',
            icon: '🤖',
            date: 'Feb 15, 2026',
            eventType: 'Workshop',
            location: 'Online',
            url: 'event.html'
        },
        {
            id: 2,
            type: 'event',
            title: 'Yangon Youth Networking Night',
            description: 'Connect with young professionals and entrepreneurs in Yangon.',
            icon: '🌃',
            date: 'Feb 20, 2026',
            eventType: 'Meetup',
            location: 'Yangon',
            url: 'event.html'
        },
        {
            id: 3,
            type: 'event',
            title: 'Build Myanmar Hackathon 2026',
            description: 'Build solutions for Myanmar challenges and win prizes!',
            icon: '💻',
            date: 'Mar 1-2, 2026',
            eventType: 'Hackathon',
            location: 'Hybrid',
            url: 'event.html'
        },
        {
            id: 4,
            type: 'event',
            title: 'Web Development Workshop',
            description: 'Learn HTML, CSS, and JavaScript from scratch.',
            icon: '🌐',
            date: 'Mar 10, 2026',
            eventType: 'Workshop',
            location: 'Online',
            url: 'event.html'
        },
        {
            id: 5,
            type: 'event',
            title: 'Startup Pitch Night',
            description: 'Pitch your startup idea to investors and mentors.',
            icon: '🎤',
            date: 'Mar 15, 2026',
            eventType: 'Pitch',
            location: 'Yangon',
            url: 'event.html'
        },
        {
            id: 6,
            type: 'event',
            title: 'UI/UX Design Masterclass',
            description: 'Learn design thinking and prototyping with Figma.',
            icon: '🎨',
            date: 'Mar 22, 2026',
            eventType: 'Workshop',
            location: 'Online',
            url: 'event.html'
        }
    ],
    members: [
        {
            id: 1,
            type: 'member',
            title: 'Aung Kyaw',
            description: 'Software Engineer @ Google | Tech Enthusiast | Open Source Contributor',
            icon: '👨‍💻',
            role: 'Admin',
            communities: 4,
            url: 'profile.html'
        },
        {
            id: 2,
            type: 'member',
            title: 'Su Su Win',
            description: 'Freelance UI/UX Designer | Creative Director | Design Mentor',
            icon: '👩‍💻',
            role: 'Moderator',
            communities: 3,
            url: 'profile.html'
        },
        {
            id: 3,
            type: 'member',
            title: 'Min Thura',
            description: 'Founder & CEO @ TechMM | Startup Advisor | Angel Investor',
            icon: '🧑‍💻',
            role: 'Member',
            communities: 5,
            url: 'profile.html'
        },
        {
            id: 4,
            type: 'member',
            title: 'Thiri Zaw',
            description: 'Senior Data Scientist | AI Researcher | Python Expert',
            icon: '👩‍🔬',
            role: 'Member',
            communities: 2,
            url: 'profile.html'
        },
        {
            id: 5,
            type: 'member',
            title: 'Kyaw Zin Htet',
            description: 'Mobile App Developer | Flutter Expert | Tech Speaker',
            icon: '👨‍🔬',
            role: 'Member',
            communities: 3,
            url: 'profile.html'
        },
        {
            id: 6,
            type: 'member',
            title: 'May Thu Aung',
            description: 'Digital Marketing Manager | Content Creator | Growth Hacker',
            icon: '👩‍💼',
            role: 'Member',
            communities: 2,
            url: 'profile.html'
        }
    ]
};

// DOM Elements
const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');
const filterBtns = document.querySelectorAll('.filter-btn');
const quickSuggestions = document.getElementById('quick-suggestions');
const resultsContainer = document.getElementById('results-container');
const resultsList = document.getElementById('results-list');
const resultsCount = document.getElementById('results-count');
const noResults = document.getElementById('no-results');
const sortSelect = document.getElementById('sort-select');
const suggestionTags = document.querySelectorAll('.suggestion-tag');

let currentFilter = 'all';
let debounceTimer;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initSearch();
});

function initSearch() {
    // Search input handler with debounce
    searchInput?.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            performSearch(e.target.value);
        }, 300);
    });

    // Clear button
    searchClear?.addEventListener('click', () => {
        searchInput.value = '';
        showSuggestions();
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            if (searchInput.value.trim()) {
                performSearch(searchInput.value);
            }
        });
    });

    // Suggestion tags
    suggestionTags.forEach(tag => {
        tag.addEventListener('click', () => {
            const query = tag.dataset.query;
            searchInput.value = query;
            performSearch(query);
        });
    });

    // Sort select
    sortSelect?.addEventListener('change', () => {
        if (searchInput.value.trim()) {
            performSearch(searchInput.value);
        }
    });

    // Focus search on page load
    searchInput?.focus();

    // Keyboard shortcut (Cmd/Ctrl + K)
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            searchInput?.focus();
        }
        // Escape to clear
        if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            showSuggestions();
        }
    });
}

function performSearch(query) {
    query = query.trim().toLowerCase();

    if (!query) {
        showSuggestions();
        return;
    }

    showResults();

    // Show loading briefly
    resultsList.innerHTML = '<div class="search-loading"></div>';

    setTimeout(() => {
        let results = [];

        // Search in all categories based on filter
        if (currentFilter === 'all' || currentFilter === 'communities') {
            results = results.concat(
                searchData.communities.filter(item => matchesQuery(item, query))
            );
        }
        if (currentFilter === 'all' || currentFilter === 'events') {
            results = results.concat(
                searchData.events.filter(item => matchesQuery(item, query))
            );
        }
        if (currentFilter === 'all' || currentFilter === 'members') {
            results = results.concat(
                searchData.members.filter(item => matchesQuery(item, query))
            );
        }

        // Sort results
        results = sortResults(results);

        // Display results
        displayResults(results, query);
    }, 300);
}

function matchesQuery(item, query) {
    const searchFields = [
        item.title,
        item.description,
        ...(item.tags || [])
    ].join(' ').toLowerCase();

    return searchFields.includes(query);
}

function sortResults(results) {
    const sortBy = sortSelect?.value || 'relevance';

    switch (sortBy) {
        case 'newest':
            // For demo, just reverse the order
            return results.reverse();
        case 'popular':
            return results.sort((a, b) => {
                const aScore = a.members || a.communities || 0;
                const bScore = b.members || b.communities || 0;
                return bScore - aScore;
            });
        default:
            return results;
    }
}

function displayResults(results, query) {
    // Update count
    resultsCount.textContent = `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`;

    if (results.length === 0) {
        resultsList.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    resultsList.innerHTML = results.map(item => createResultCard(item, query)).join('');

    // Add click handlers
    document.querySelectorAll('.result-card').forEach(card => {
        card.addEventListener('click', () => {
            const url = card.dataset.url;
            if (url) window.location.href = url;
        });
    });
}

function createResultCard(item, query) {
    const highlightedTitle = highlightText(item.title, query);

    let metaHtml = '';
    let actionText = 'View';

    switch (item.type) {
        case 'community':
            metaHtml = `
                <span>👥 ${item.members.toLocaleString()} members</span>
                <span>🏷️ ${item.tags.slice(0, 3).join(', ')}</span>
            `;
            actionText = 'Join';
            break;
        case 'event':
            metaHtml = `
                <span>📅 ${item.date}</span>
                <span>🎯 ${item.eventType}</span>
                <span>📍 ${item.location}</span>
            `;
            actionText = 'Register';
            break;
        case 'member':
            metaHtml = `
                <span>🏆 ${item.role}</span>
                <span>🌐 ${item.communities} communities</span>
            `;
            actionText = 'Connect';
            break;
    }

    return `
        <article class="result-card" data-url="${item.url}">
            <div class="result-icon ${item.type}">${item.icon}</div>
            <div class="result-content">
                <span class="result-type ${item.type}">${item.type}</span>
                <h3 class="result-title">${highlightedTitle}</h3>
                <p class="result-description">${item.description}</p>
                <div class="result-meta">${metaHtml}</div>
            </div>
            <span class="result-action">${actionText}</span>
        </article>
    `;
}

function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function showSuggestions() {
    quickSuggestions.style.display = 'block';
    resultsContainer.style.display = 'none';
}

function showResults() {
    quickSuggestions.style.display = 'none';
    resultsContainer.style.display = 'block';
}

// Export for global access
window.performSearch = performSearch;

console.log('🔍 Myanma Youth Search - Loaded');
