document.addEventListener('DOMContentLoaded', () => {

    // Theme Toggle Logic
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.icon');
    const htmlElement = document.documentElement;

    // Check for saved user preference, if any, on load of the website
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        htmlElement.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        if (htmlElement.getAttribute('data-theme') === 'dark') {
            htmlElement.removeAttribute('data-theme');
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        }
    });

    // Mobile Menu
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Excerpt Switch
    const switchBtns = document.querySelectorAll('.btn-switch');
    const excerpts = document.querySelectorAll('.excerpt-content');

    switchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            switchBtns.forEach(b => b.classList.remove('active'));
            excerpts.forEach(e => e.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show target content
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Quiz Logic
    const quizData = [
        {
            question: "Tu trouves une bouteille à la mer avec un message codé...",
            options: [
                { text: "Je l'ouvre tout de suite !", type: "Luna" },
                { text: "Je l'observe sous toutes les coutures avant de toucher.", type: "Theo" },
                { text: "Je cherche un livre sur les codes secrets.", type: "Archimede" }
            ]
        },
        {
            question: "Ton endroit préféré pour réfléchir ?",
            options: [
                { text: "Le sommet d'une falaise, face au vent.", type: "Luna" },
                { text: "Ma chambre, au calme avec mes outils.", type: "Theo" },
                { text: "Un vieux laboratoire plein de souvenirs.", type: "Archimede" }
            ]
        },
        {
            question: "Face à une injustice...",
            options: [
                { text: "Je proteste immédiatement !", type: "Luna" },
                { text: "Je rassemble des preuves irréfutables.", type: "Theo" },
                { text: "J'explique calmement pourquoi c'est faux.", type: "Archimede" }
            ]
        }
    ];

    let currentQuestion = 0;
    let scores = { Luna: 0, Theo: 0, Archimede: 0 };

    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const resultEl = document.getElementById('quiz-result');
    const questionContainer = document.getElementById('quiz-question-container');

    function loadQuestion() {
        const q = quizData[currentQuestion];
        questionEl.textContent = q.question;
        optionsEl.innerHTML = '';

        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.classList.add('quiz-btn');
            btn.textContent = opt.text;
            btn.addEventListener('click', () => handleAnswer(opt.type));
            optionsEl.appendChild(btn);
        });
    }

    function handleAnswer(type) {
        scores[type]++;
        currentQuestion++;

        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }

    function showResult() {
        questionContainer.classList.add('hidden');
        resultEl.classList.remove('hidden');

        // Determine winner
        let winner = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

        const profiles = {
            Luna: { name: "Luna", desc: "Tu es fonceur(se) et intuitif(ve). Comme Luna, tu apprends en faisant, mais n'oublie pas de vérifier tes hypothèses !" },
            Theo: { name: "Théo", desc: "Tu es observateur(trice) et logique. Comme Théo, tu vois ce que les autres ratent. Ton calme est ta force." },
            Archimede: { name: "Dr Archimède", desc: "Tu es curieux(se) et sage. Tu aimes comprendre le 'pourquoi' des choses et partager tes découvertes." }
        };

        document.getElementById('profile-name').textContent = profiles[winner].name;
        document.getElementById('profile-desc').textContent = profiles[winner].desc;
    }

    document.getElementById('restart-quiz').addEventListener('click', () => {
        currentQuestion = 0;
        scores = { Luna: 0, Theo: 0, Archimede: 0 };
        questionContainer.classList.remove('hidden');
        resultEl.classList.add('hidden');
        loadQuestion();
    });

    // Initialize Quiz
    loadQuestion();

    // Poll Logic
    const pollBtns = document.querySelectorAll('.poll-btn');
    const pollResults = document.getElementById('poll-results');

    // Check if already voted
    const savedVote = localStorage.getItem('portMystralVote');
    if (savedVote) {
        showPollResults(savedVote);
    }

    pollBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const vote = btn.getAttribute('data-option');
            localStorage.setItem('portMystralVote', vote);
            showPollResults(vote);
        });
    });

    function showPollResults(userVote) {
        // Hide buttons
        document.querySelector('.poll-options').classList.add('hidden');
        pollResults.classList.remove('hidden');

        // Simulate results (randomized a bit but consistent-ish)
        const results = {
            mystere: 35,
            science: 25,
            village: 15,
            equipe: 25
        };

        // Boost the user's choice slightly visually
        if (results[userVote]) results[userVote] += 5;

        let html = '';
        const labels = {
            mystere: "Le mystère de l'eau",
            science: "Les expériences",
            village: "Le village",
            equipe: "L'équipe"
        };

        for (const [key, val] of Object.entries(results)) {
            html += `
                <div class="poll-bar-container">
                    <div style="display:flex; justify-content:space-between; font-size:0.9rem;">
                        <span>${labels[key]}</span>
                        <span>${val}%</span>
                    </div>
                    <div class="poll-bar-bg">
                        <div class="poll-bar-fill" style="width: ${val}%"></div>
                    </div>
                </div>
            `;
        }

        html += `<p style="margin-top:1rem; font-size:0.9rem; color:#666;">Merci d'avoir voté !</p>`;
        pollResults.innerHTML = html;
    }

    // Service Worker Registration
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js')
                .then(registration => {
                    console.log('Service Worker registered with scope:', registration.scope);
                })
                .catch(error => {
                    console.log('Service Worker registration failed:', error);
                });
        });
    }
});
