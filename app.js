const app = {
    state: {
        view: 'home',
        user: null,
        role: null, // standard, jury, admin
        concerts: [
            { id: 1, artist: 'Daft Punk', date: '2026-06-15', city: 'Paris', venue: 'Accor Arena', category: 'Arena Class', score: 9.4, status: 'rated' },
            { id: 2, artist: 'The Weeknd', date: '2026-07-20', city: 'London', venue: 'Wembley Stadium', category: 'Stadium Class', score: 8.9, status: 'rated' },
            { id: 5, artist: 'Beyoncé', date: '2026-05-10', city: 'Paris', venue: 'Stade de France', category: 'Stadium Class', score: 9.8, status: 'rated' },
            { id: 6, artist: 'Arctic Monkeys', date: '2026-04-22', city: 'Manchester', venue: 'AO Arena', category: 'Arena Class', score: 8.5, status: 'rated' },
            { id: 3, artist: 'Rosalía', date: '2026-08-05', city: 'Barcelona', venue: 'Palau Sant Jordi', category: 'Arena Class', score: null, status: 'upcoming' },
            { id: 4, artist: 'Kendrick Lamar', date: '2026-09-12', city: 'Berlin', venue: 'Mercedes-Benz Arena', category: 'Arena Class', score: null, status: 'upcoming' }
        ],
        venues: [
            { name: 'Olympia', city: 'Paris', class: 'Olympia Class' },
            { name: 'Zenith', city: 'Paris', class: 'Zenith Class' },
            { name: 'Accor Arena', city: 'Paris', class: 'Arena Class' },
            { name: 'Stade de France', city: 'Paris', class: 'Stadium Class' }
        ],
        juryAssignments: [
            { concertId: 3, juryId: 'jury1', criteria: { performance: 0, stage: 0, interaction: 0, atmosphere: 0, direction: 0 }, comment: '', completed: false }
        ]
    },

    init() {
        console.log('Crowdn Initialized');
        this.navigate('home');
    },

    navigate(view) {
        this.state.view = view;
        const main = document.getElementById('main-view');
        const tpl = document.getElementById(`tpl-${view}`);
        
        if (tpl) {
            main.innerHTML = tpl.innerHTML;
            this.renderView(view);
        } else if (view === 'dashboard-standard' || view === 'dashboard-jury' || view === 'dashboard-admin') {
            const dashboardTpl = document.getElementById('tpl-dashboard');
            main.innerHTML = dashboardTpl.innerHTML;
            this.renderDashboard(view);
        }
        window.scrollTo(0, 0);
    },

    renderView(view) {
        if (view === 'home') {
            this.renderHome();
        } else if (view === 'rankings') {
            this.renderRankings();
        } else if (view.startsWith('concert-')) {
            const id = parseInt(view.split('-')[1]);
            this.renderConcertDetail(id);
        }
    },

    renderConcertDetail(id) {
        const c = this.state.concerts.find(con => con.id === id);
        const main = document.getElementById('main-view');
        main.innerHTML = `
            <section class="content-section" style="padding-top: 120px;">
                <button class="btn-secondary" onclick="app.navigate('home')" style="margin-bottom: 20px;">← Back / Retour</button>
                <div style="display: flex; flex-wrap: wrap; gap: 40px;">
                    <div style="flex: 1; min-width: 300px;">
                        <h1 style="font-size: 3.5rem; margin-bottom: 10px;">${c.artist}</h1>
                        <p class="tagline" style="color: var(--accent-gold); font-size: 1.2rem; margin-bottom: 30px;">${c.venue} • ${c.city}</p>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px;">
                            <div>
                                <label>Date</label>
                                <div style="font-weight: 600;">${c.date}</div>
                            </div>
                            <div>
                                <label>Venue Category</label>
                                <div style="font-weight: 600;">${c.category}</div>
                            </div>
                        </div>

                        <div style="background: var(--bg-secondary); padding: 30px; border: 1px solid var(--accent-gold-dim);">
                            <h3 style="margin-bottom: 20px;">Crowdn Jury Panel</h3>
                            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                                <div style="width: 40px; height: 40px; border-radius: 50%; background: #222; border: 1px solid var(--accent-gold);"></div>
                                <div style="width: 40px; height: 40px; border-radius: 50%; background: #222; border: 1px solid var(--accent-gold);"></div>
                                <div style="width: 40px; height: 40px; border-radius: 50%; background: #222; border: 1px solid var(--accent-gold);"></div>
                            </div>
                            <p style="margin-top: 20px; font-size: 0.8rem; color: var(--text-gray);">Official scores are calculated from 5 independent verified jury members.</p>
                        </div>
                    </div>

                    <div style="width: 300px; text-align: center; border: 1px solid var(--accent-gold); padding: 40px; background: rgba(197, 160, 89, 0.05);">
                        <label>Crowdn Score</label>
                        <div style="font-size: 5rem; font-family: var(--font-heading); color: var(--accent-gold);">${c.score || 'PENDING'}</div>
                        <p style="font-size: 0.7rem; color: var(--text-gray); margin-top: 20px;">CROWNED BY THE CROWD</p>
                    </div>
                </div>
            </section>
        `;
    },

    renderRankings() {
        const list = document.getElementById('rankings-list');
        const sorted = [...this.state.concerts].filter(c => c.score).sort((a,b) => b.score - a.score);
        
        list.innerHTML = sorted.map((c, i) => `
            <div class="ranking-item">
                <div class="ranking-pos">#${i + 1}</div>
                <div class="ranking-info">
                    <div class="card-title">${c.artist}</div>
                    <div class="card-subtitle">${c.venue} • ${c.city}</div>
                </div>
                <div class="score-badge">${c.score}</div>
            </div>
        `).join('');
    },

    renderHome() {
        const upcomingGrid = document.getElementById('upcoming-grid');
        const ratedGrid = document.getElementById('rated-grid');
        const venuesGrid = document.getElementById('venues-grid');

        const upcoming = this.state.concerts.filter(c => c.status === 'upcoming');
        const rated = this.state.concerts.filter(c => c.status === 'rated');

        if (upcomingGrid) {
            upcomingGrid.innerHTML = upcoming.map(c => `
                <div class="card" onclick="app.navigate('concert-${c.id}')" style="cursor: pointer;">
                    <div class="card-content">
                        <div class="card-subtitle">${c.category} • ${c.city}</div>
                        <div class="card-title">${c.artist}</div>
                        <div class="card-subtitle">${c.date}</div>
                    </div>
                </div>
            `).join('');
        }

        if (ratedGrid) {
            ratedGrid.innerHTML = rated.map(c => `
                <div class="card" onclick="app.navigate('concert-${c.id}')" style="cursor: pointer;">
                    <div class="card-content" style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <div class="card-subtitle">${c.category}</div>
                            <div class="card-title">${c.artist}</div>
                        </div>
                        <div class="score-badge">${c.score}</div>
                    </div>
                </div>
            `).join('');
        }

        if (venuesGrid) {
            venuesGrid.innerHTML = this.state.venues.map(v => `
                <div class="card">
                    <div class="card-content">
                        <div class="card-title">${v.name}</div>
                        <div class="card-subtitle">${v.class}</div>
                    </div>
                </div>
            `).join('');
        }
    },

    handleLogin(e) {
        e.preventDefault();
        // For demo purposes, we'll just sign in as a jury member
        this.state.user = 'Joash';
        this.state.role = 'jury';
        this.updateHeader();
        this.navigate('dashboard-jury');
    },

    handleSignup(e) {
        e.preventDefault();
        const role = document.getElementById('signup-role').value;
        this.state.user = 'New User';
        this.state.role = role;
        this.updateHeader();
        this.navigate(`dashboard-${role}`);
    },

    updateHeader() {
        const nav = document.getElementById('header-nav');
        if (this.state.user) {
            nav.innerHTML = `
                <span style="color: var(--accent-gold); align-self: center; margin-right: 15px;">${this.state.user} (${this.state.role})</span>
                <button class="btn-secondary" onclick="app.logout()">Logout</button>
            `;
        } else {
            nav.innerHTML = `
                <button class="btn-secondary" onclick="app.navigate('login')">Login</button>
                <button class="btn-primary" onclick="app.navigate('signup')">Sign Up</button>
            `;
        }
    },

    logout() {
        this.state.user = null;
        this.state.role = null;
        this.updateHeader();
        this.navigate('home');
    },

    renderDashboard(view) {
        const sidebar = document.getElementById('dashboard-sidebar');
        const content = document.getElementById('dashboard-content');
        const role = this.state.role;

        if (role === 'standard') {
            sidebar.innerHTML = `
                <a href="#" class="nav-link active" onclick="app.renderDashboardSub('browse')">Browse Concerts</a>
                <a href="#" class="nav-link" onclick="app.renderDashboardSub('agenda')">Personal Agenda</a>
                <a href="#" class="nav-link" onclick="app.renderDashboardSub('rankings')">Public Rankings</a>
            `;
            this.renderDashboardSub('browse');
        } else if (role === 'jury') {
            sidebar.innerHTML = `
                <a href="#" class="nav-link active">Assignments</a>
                <a href="#" class="nav-link">Rating History</a>
                <a href="#" class="nav-link">Methodology</a>
            `;
            const assignment = this.state.concerts.find(c => c.id === 3);
            content.innerHTML = `
                <h1 class="label-bilingual">
                    <span class="lang-primary">Jury Assessment</span>
                    <span class="lang-secondary">Évaluation du Jury</span>
                </h1>
                <div class="card" style="margin-top: 20px; padding: 20px;">
                    <h3>${assignment.artist}</h3>
                    <p style="color: var(--text-gray); margin-bottom: 20px;">${assignment.venue} • ${assignment.date}</p>
                    
                    <div class="criteria-list">
                        ${['Performance', 'Stage Design', 'Crowd Interaction', 'Atmosphere', 'Artistic Direction'].map(c => `
                            <div class="form-group">
                                <label>${c} (0-10)</label>
                                <input type="number" class="criteria-input" min="0" max="10" step="0.1" value="0">
                            </div>
                        `).join('')}
                        <div class="form-group">
                            <label>Private Comments (Fr: Commentaires Privés)</label>
                            <textarea id="jury-comment" style="width: 100%; background: var(--bg-color); border: 1px solid var(--accent-gold-dim); color: white; padding: 10px;"></textarea>
                        </div>
                        <button class="btn-primary" onclick="app.handleJurySubmit(event)">Submit Evaluation</button>
                    </div>
                </div>
            `;
        } else if (role === 'admin') {
            sidebar.innerHTML = `
                <a href="#" class="nav-link active">Management</a>
                <a href="#" class="nav-link">Jury Panels</a>
                <a href="#" class="nav-link">Venues</a>
                <a href="#" class="nav-link">Users</a>
            `;
            this.renderAdmin();
        }
    },

    renderAdmin() {
        const content = document.getElementById('dashboard-content');
        content.innerHTML = `
                <h1 class="label-bilingual">
                    <span class="lang-primary">Admin Control</span>
                    <span class="lang-secondary">Contrôle Administrateur</span>
                </h1>
                
                <div class="card" style="margin-top: 20px; padding: 20px;">
                    <h3>Add New Concert</h3>
                    <form onsubmit="app.addConcert(event)" style="margin-top: 15px;">
                        <input type="text" id="admin-artist" placeholder="Artist Name" required style="margin-bottom: 10px;">
                        <input type="text" id="admin-city" placeholder="City" required style="margin-bottom: 10px;">
                        <input type="date" id="admin-date" required style="margin-bottom: 10px;">
                        <select id="admin-venue-class" style="margin-bottom: 15px;">
                            <option>Olympia Class</option>
                            <option>Zenith Class</option>
                            <option>Arena Class</option>
                            <option>Stadium Class</option>
                        </select>
                        <button type="submit" class="btn-primary">Publish Concert</button>
                    </form>
                </div>

                <div class="grid" style="margin-top: 40px;">
                    ${this.state.concerts.map(c => `
                        <div class="card">
                            <div class="card-content">
                                <div class="card-title" style="font-size: 1rem;">${c.artist}</div>
                                <div style="font-size: 0.7rem; color: var(--accent-gold); margin-top: 5px;">${c.status.toUpperCase()}</div>
                                <button class="btn-secondary" style="font-size: 0.6rem; margin-top: 10px; width: 100%;">Assign Jury</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
        `;
    },

    addConcert(e) {
        e.preventDefault();
        const artist = document.getElementById('admin-artist').value;
        const city = document.getElementById('admin-city').value;
        const date = document.getElementById('admin-date').value;
        const venueClass = document.getElementById('admin-venue-class').value;

        this.state.concerts.push({
            id: Date.now(),
            artist,
            city,
            date,
            venue: 'TBD',
            category: venueClass,
            score: null,
            status: 'upcoming'
        });

        this.renderAdmin();
    },

    handleJurySubmit(e) {
        e.preventDefault();
        // Simulate calculation
        const inputs = document.querySelectorAll('.criteria-input');
        let total = 0;
        inputs.forEach(i => total += parseFloat(i.value || 0));
        const average = (total / 5).toFixed(1);

        const concertId = 3; // Hardcoded for demo
        const concert = this.state.concerts.find(c => c.id === concertId);
        if (concert) {
            concert.score = parseFloat(average);
            concert.status = 'rated';
        }

        alert(`Evaluation submitted successfully. Calculated Score: ${average}`);
        this.navigate('rankings');
    },

    renderDashboardSub(sub) {
        const content = document.getElementById('dashboard-content');
        const links = document.querySelectorAll('.nav-link');
        links.forEach(l => l.classList.remove('active'));
        
        if (sub === 'browse' || sub === 'rankings') {
            const isRankings = sub === 'rankings';
            content.innerHTML = `
                <h1 class="label-bilingual">
                    <span class="lang-primary">${isRankings ? 'Public Rankings' : 'Browse Concerts'}</span>
                    <span class="lang-secondary">${isRankings ? 'Classements Publics' : 'Explorer les Concerts'}</span>
                </h1>
                <div class="grid">
                    ${this.state.concerts
                        .filter(c => isRankings ? c.score : true)
                        .sort((a,b) => isRankings ? b.score - a.score : 0)
                        .map(c => `
                        <div class="card">
                            <div class="card-content" style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <div class="card-title">${c.artist}</div>
                                    <div class="card-subtitle">${c.venue} • ${c.city}</div>
                                </div>
                                ${c.score ? `<div class="score-badge">${c.score}</div>` : `<div style="font-size: 0.7rem; color: var(--accent-gold); border: 1px solid var(--accent-gold-dim); padding: 2px 5px;">UPCOMING</div>`}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (sub === 'agenda') {
            content.innerHTML = `
                <h1 class="label-bilingual">
                    <span class="lang-primary">Personal Agenda</span>
                    <span class="lang-secondary">Mon Agenda</span>
                </h1>
                <p style="margin-top: 20px; color: var(--text-gray);">You have 0 saved concerts in your agenda.</p>
            `;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
