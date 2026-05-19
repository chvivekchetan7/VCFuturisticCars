// Car Database
const carData = [
    {
        id: "tata_nexon",
        brand: "tata",
        name: "Tata Nexon EV",
        image: "images/tata_nexon.png",
        tagline: "Compact Urban Dominance",
        price: "₹18,50,000",
        specs: {
            range: "465 KM",
            acceleration: "8.9s",
            topSpeed: "150 KM/H",
            power: "143 PS",
            battery: "40.5 kWh",
            charging: "10-80% in 56 mins"
        },
        safety: "5-Star Global NCAP",
        interior: "Ventilated seats, 10.25-inch HARMAN display, Air Purifier."
    },
    {
        id: "tata_curvv",
        brand: "tata",
        name: "Tata Curvv EV",
        image: "images/curvv_ev_exterior.png",
        tagline: "Aerodynamic Luxury Coupe",
        price: "₹24,00,000",
        specs: {
            range: "500 KM",
            acceleration: "6.5s",
            topSpeed: "180 KM/H",
            power: "200 PS",
            battery: "60 kWh",
            charging: "10-80% in 45 mins"
        },
        safety: "Level 2 ADAS, 360° AI Shield",
        interior: "Vegan leather, Ambient light ribbons, Neural Match HUD."
    },
    {
        id: "tata_harrier",
        brand: "tata",
        name: "Tata Harrier EV",
        image: "images/tata_harrier_ev.png",
        tagline: "Uncompromised Off-Road Power",
        price: "₹30,00,000",
        specs: {
            range: "520 KM",
            acceleration: "7.2s",
            topSpeed: "190 KM/H",
            power: "250 PS",
            battery: "80 kWh",
            charging: "10-80% in 40 mins"
        },
        safety: "Dual Motor AWD, Level 3 Autonomous",
        interior: "Holographic center console, Panoramic roof."
    },
    {
        id: "tata_safari",
        brand: "tata",
        name: "Tata Safari EV",
        image: "images/tata_safari.png",
        tagline: "The Ultimate 7-Seater Prestige",
        price: "₹35,00,000",
        specs: {
            range: "480 KM",
            acceleration: "7.8s",
            topSpeed: "185 KM/H",
            power: "280 PS",
            battery: "90 kWh",
            charging: "10-80% in 42 mins"
        },
        safety: "Titanium reinforced chassis, 9 Airbags",
        interior: "Captain seats, Rear entertainment holograms."
    },
    {
        id: "renault_kiger",
        brand: "renault",
        name: "Renault Kiger EV",
        image: "images/renault_kiger.png",
        tagline: "Sporty Urban Agility",
        price: "₹14,00,000",
        specs: {
            range: "400 KM",
            acceleration: "9.5s",
            topSpeed: "140 KM/H",
            power: "120 PS",
            battery: "35 kWh",
            charging: "10-80% in 60 mins"
        },
        safety: "4-Star NCAP, Smart Collision Avoidance",
        interior: "Minimalist carbon dashboard, wireless charging."
    },
    {
        id: "renault_triber",
        brand: "renault",
        name: "Renault Triber EV",
        image: "images/renault_triber.png",
        tagline: "Modular Space, Zero Emissions",
        price: "₹16,50,000",
        specs: {
            range: "380 KM",
            acceleration: "10.2s",
            topSpeed: "135 KM/H",
            power: "110 PS",
            battery: "40 kWh",
            charging: "10-80% in 55 mins"
        },
        safety: "Advanced Structural Integrity",
        interior: "Ultra-modular seating, Dual-zone climate."
    },
    {
        id: "renault_kwid",
        brand: "renault",
        name: "Renault Kwid E-Tech",
        image: "images/renault_kwid.png",
        tagline: "The Electric Pioneer",
        price: "₹9,99,000",
        specs: {
            range: "300 KM",
            acceleration: "11.5s",
            topSpeed: "120 KM/H",
            power: "85 PS",
            battery: "27 kWh",
            charging: "10-80% in 65 mins"
        },
        safety: "City-safe active braking",
        interior: "Digital cluster, 8-inch smart display."
    },
    {
        id: "renault_duster",
        brand: "renault",
        name: "Renault Duster 4x4 EV",
        image: "images/renault_duster.png",
        tagline: "Rugged Continental Dominance",
        price: "₹25,00,000",
        specs: {
            range: "480 KM",
            acceleration: "7.5s",
            topSpeed: "170 KM/H",
            power: "220 PS",
            battery: "75 kWh",
            charging: "10-80% in 45 mins"
        },
        safety: "Off-road terrain AI mapping",
        interior: "Washable bio-materials, Augmented reality windshield."
    }
];

// App Controller
const app = {
    root: document.getElementById('app-root'),
    
    toggleMobileMenu: function() {
        const nav = document.querySelector('nav ul');
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '70px';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.background = 'rgba(19, 19, 19, 0.95)';
        nav.style.padding = '2rem';
    },

    navigate: function(view, param = null) {
        // Update Nav Active State
        document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
        let navId = view === 'catalog' ? `nav-${param}` : `nav-${view}`;
        if(document.getElementById(navId)) {
            document.getElementById(navId).classList.add('active');
        }

        window.scrollTo(0,0);
        
        // Render View
        switch(view) {
            case 'home':
                this.renderHome();
                break;
            case 'catalog':
                this.renderCatalog(param);
                break;
            case 'details':
                this.renderDetails(param);
                break;
            case 'compare':
                this.renderCompare();
                break;
            case 'tech':
                this.renderTech();
                break;
            case 'contact':
                this.renderContact();
                break;
            default:
                this.renderHome();
        }
    },

    renderHome: function() {
        this.root.innerHTML = `
            <section class="hero spa-section active">
                <div class="hero-bg">
                    <img src="images/zenith_hero_bg.png" alt="Hero Background">
                </div>
                <div class="container hero-content">
                    <span class="label-caps text-neon" style="display:inline-block; margin-bottom: 1rem; border: 1px solid var(--neon-cyan); padding: 5px 15px; border-radius: 20px; background: rgba(0,219,233,0.1)">THE 2035 COLLECTION</span>
                    <h1>Drive the <span class="text-neon">Future</span></h1>
                    <p>Explore premium Tata and Renault vehicles with AI-powered experiences. Precision engineering meets visionary design in every curve.</p>
                    <div class="hero-actions">
                        <button class="btn-primary" onclick="app.navigate('catalog', 'tata')">Explore Tata</button>
                        <button class="btn-secondary" onclick="app.navigate('catalog', 'renault')">Explore Renault</button>
                    </div>
                </div>
            </section>
        `;
    },

    renderCatalog: function(brand) {
        const filteredCars = carData.filter(car => car.brand === brand);
        const title = brand === 'tata' ? 'Tata Motors' : 'Renault Tech';
        const subtitle = brand === 'tata' ? 'Heritage engineering electrified for 2035.' : 'French luxury and high-performance dynamics.';

        let html = `
            <div class="container spa-section active" style="padding-top: 4rem;">
                <div class="section-header">
                    <span class="label-caps text-neon">${brand.toUpperCase()} COLLECTION</span>
                    <h2>${title}</h2>
                    <p style="color: var(--text-secondary);">${subtitle}</p>
                </div>
                <div class="grid-3">
        `;

        filteredCars.forEach(car => {
            html += `
                <div class="car-card glass-card" onclick="app.navigate('details', '${car.id}')">
                    <div class="car-card-img">
                        <img src="${car.image}" alt="${car.name}">
                    </div>
                    <div class="car-card-content">
                        <span class="label-caps text-neon" style="margin-bottom: 5px; display: block;">${car.price}</span>
                        <h3 class="car-card-title">${car.name}</h3>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">${car.tagline}</p>
                        
                        <div class="car-card-specs">
                            <div class="spec-item">
                                <span class="label-caps" style="color: var(--text-secondary); font-size: 0.65rem;">RANGE</span>
                                <span class="spec-val">${car.specs.range}</span>
                            </div>
                            <div class="spec-item" style="text-align: right;">
                                <span class="label-caps" style="color: var(--text-secondary); font-size: 0.65rem;">0-100 KM/H</span>
                                <span class="spec-val">${car.specs.acceleration}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        html += `</div></div>`;
        this.root.innerHTML = html;
    },

    renderDetails: function(carId) {
        const car = carData.find(c => c.id === carId);
        if(!car) return this.renderHome();

        this.root.innerHTML = `
            <section class="details-hero spa-section active">
                <div class="details-hero-bg">
                    <img src="${car.image}" alt="${car.name}">
                </div>
                <div class="container details-title">
                    <span class="label-caps text-neon" style="margin-bottom: 10px; display: block;">${car.tagline}</span>
                    <h1>${car.name.toUpperCase()}</h1>
                    <p>${car.interior} Experience the peak of automotive engineering.</p>
                </div>
            </section>
            
            <div class="container spa-section active details-grid">
                <div>
                    <h3 style="font-size: 2rem; margin-bottom: 2rem;">Technical Specs</h3>
                    <div class="specs-list">
                        <div class="spec-box glass-card">
                            <span class="material-symbols-outlined icon">speed</span>
                            <div>
                                <span class="label-caps" style="color: var(--text-secondary)">TOP SPEED</span>
                                <div style="font-size: 1.5rem; font-weight: 700;">${car.specs.topSpeed}</div>
                            </div>
                        </div>
                        <div class="spec-box glass-card">
                            <span class="material-symbols-outlined icon">battery_charging_full</span>
                            <div>
                                <span class="label-caps" style="color: var(--text-secondary)">BATTERY</span>
                                <div style="font-size: 1.5rem; font-weight: 700;">${car.specs.battery}</div>
                            </div>
                        </div>
                        <div class="spec-box glass-card">
                            <span class="material-symbols-outlined icon">bolt</span>
                            <div>
                                <span class="label-caps" style="color: var(--text-secondary)">POWER</span>
                                <div style="font-size: 1.5rem; font-weight: 700;">${car.specs.power}</div>
                            </div>
                        </div>
                        <div class="spec-box glass-card">
                            <span class="material-symbols-outlined icon">shield</span>
                            <div>
                                <span class="label-caps" style="color: var(--text-secondary)">SAFETY</span>
                                <div style="font-size: 1rem; font-weight: 700;">${car.safety}</div>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 3rem;">
                        <button class="btn-primary" style="width: 100%; padding: 1.5rem; font-size: 1.1rem;">RESERVE NOW - ${car.price}</button>
                    </div>
                </div>

                <div class="performance-analytics glass-card" style="padding: 2rem;">
                    <h4 class="label-caps text-neon" style="margin-bottom: 1.5rem; font-size: 1rem;">Performance Analytics</h4>
                    
                    <div class="bar-container">
                        <div class="bar-label">
                            <span class="label-caps">EV Efficiency</span>
                            <span class="label-caps text-neon">94%</span>
                        </div>
                        <div class="bar-track"><div class="bar-fill" style="width: 94%"></div></div>
                    </div>

                    <div class="bar-container" style="margin-top: 1.5rem;">
                        <div class="bar-label">
                            <span class="label-caps">Regen Braking</span>
                            <span class="label-caps text-neon">78%</span>
                        </div>
                        <div class="bar-track"><div class="bar-fill" style="width: 78%; background: #548dff; box-shadow: 0 0 10px #548dff;"></div></div>
                    </div>

                    <div class="bar-container" style="margin-top: 1.5rem;">
                        <div class="bar-label">
                            <span class="label-caps">Charging Speed</span>
                            <span class="label-caps text-neon">${car.specs.charging}</span>
                        </div>
                        <div class="bar-track"><div class="bar-fill" style="width: 85%; background: #fff; box-shadow: 0 0 10px #fff;"></div></div>
                    </div>
                </div>
            </div>
        `;
    },

    renderCompare: function() {
        let options = carData.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
        
        this.root.innerHTML = `
            <div class="container spa-section active compare-container">
                <div class="section-header">
                    <h2>Compare Models</h2>
                    <p style="color: var(--text-secondary);">Analyze the ultimate engineering marvels side-by-side.</p>
                </div>
                
                <div class="compare-selectors">
                    <select id="car1-select" class="select-style" onchange="app.updateCompare()">
                        ${options}
                    </select>
                    <select id="car2-select" class="select-style" onchange="app.updateCompare()">
                        ${options}
                    </select>
                </div>

                <div id="compare-results" class="compare-results">
                    <!-- Injected by updateCompare -->
                </div>
            </div>
        `;
        
        // Set default selection
        document.getElementById('car1-select').value = carData[1].id; // Curvv
        document.getElementById('car2-select').value = carData[7].id; // Duster
        this.updateCompare();
    },

    updateCompare: function() {
        const id1 = document.getElementById('car1-select').value;
        const id2 = document.getElementById('car2-select').value;
        const c1 = carData.find(c => c.id === id1);
        const c2 = carData.find(c => c.id === id2);

        document.getElementById('compare-results').innerHTML = `
            <div class="compare-card glass-card">
                <img src="${c1.image}" alt="${c1.name}">
                <h3 class="text-neon" style="font-size: 1.8rem; margin-bottom: 0.5rem;">${c1.name}</h3>
                <p class="label-caps">${c1.price}</p>
                <div class="compare-table">
                    <div><span style="color:var(--text-secondary)">Range</span> <span class="spec-val">${c1.specs.range}</span></div>
                    <div><span style="color:var(--text-secondary)">0-100 km/h</span> <span class="spec-val">${c1.specs.acceleration}</span></div>
                    <div><span style="color:var(--text-secondary)">Power</span> <span class="spec-val">${c1.specs.power}</span></div>
                    <div><span style="color:var(--text-secondary)">Battery</span> <span class="spec-val">${c1.specs.battery}</span></div>
                    <div><span style="color:var(--text-secondary)">Safety</span> <span style="font-size: 0.9rem; text-align:right; max-width:60%">${c1.safety}</span></div>
                </div>
                <button class="btn-primary" style="margin-top: 2rem; width: 100%" onclick="app.navigate('details', '${c1.id}')">VIEW DETAILS</button>
            </div>
            
            <div class="compare-card glass-card">
                <img src="${c2.image}" alt="${c2.name}">
                <h3 class="text-neon" style="font-size: 1.8rem; margin-bottom: 0.5rem;">${c2.name}</h3>
                <p class="label-caps">${c2.price}</p>
                <div class="compare-table">
                    <div><span style="color:var(--text-secondary)">Range</span> <span class="spec-val">${c2.specs.range}</span></div>
                    <div><span style="color:var(--text-secondary)">0-100 km/h</span> <span class="spec-val">${c2.specs.acceleration}</span></div>
                    <div><span style="color:var(--text-secondary)">Power</span> <span class="spec-val">${c2.specs.power}</span></div>
                    <div><span style="color:var(--text-secondary)">Battery</span> <span class="spec-val">${c2.specs.battery}</span></div>
                    <div><span style="color:var(--text-secondary)">Safety</span> <span style="font-size: 0.9rem; text-align:right; max-width:60%">${c2.safety}</span></div>
                </div>
                <button class="btn-primary" style="margin-top: 2rem; width: 100%" onclick="app.navigate('details', '${c2.id}')">VIEW DETAILS</button>
            </div>
        `;
    },

    renderTech: function() {
        this.root.innerHTML = `
            <div class="container spa-section active" style="padding: 4rem 0;">
                <div class="section-header">
                    <h2>EV Technology</h2>
                    <p style="color: var(--text-secondary);">The Gen-3 Solid State Powertrain</p>
                </div>
                <div style="text-align: center; max-width: 800px; margin: 0 auto 4rem;">
                    <span class="material-symbols-outlined text-neon" style="font-size: 5rem; margin-bottom: 1rem;">ev_station</span>
                    <h3 style="font-size: 2rem; margin-bottom: 1rem;">Zero Emissions. Infinite Possibilities.</h3>
                    <p style="color: var(--text-secondary); line-height: 1.6;">Our next-generation solid-state batteries offer 40% higher energy density than lithium-ion, providing up to 600km of real-world range on a single charge. Coupled with our advanced thermal management system, battery degradation is virtually eliminated over a 10-year lifespan.</p>
                </div>
                <div class="grid-3">
                    <div class="glass-card" style="padding: 2rem; text-align: center;">
                        <span class="material-symbols-outlined text-neon" style="font-size: 3rem;">battery_charging_full</span>
                        <h4 style="margin: 1rem 0;">HyperCharge™</h4>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">10% to 80% in under 15 minutes utilizing our 800V architecture.</p>
                    </div>
                    <div class="glass-card" style="padding: 2rem; text-align: center;">
                        <span class="material-symbols-outlined text-neon" style="font-size: 3rem;">memory</span>
                        <h4 style="margin: 1rem 0;">Neural Drive AI</h4>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">Predictive terrain mapping and energy allocation in real-time.</p>
                    </div>
                    <div class="glass-card" style="padding: 2rem; text-align: center;">
                        <span class="material-symbols-outlined text-neon" style="font-size: 3rem;">recycling</span>
                        <h4 style="margin: 1rem 0;">Circular Economy</h4>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">98% recyclable battery components and vegan interiors.</p>
                    </div>
                </div>
            </div>
        `;
    },

    renderContact: function() {
        this.root.innerHTML = `
            <div class="container spa-section active" style="padding: 4rem 0;">
                <div class="section-header">
                    <h2>Contact Vivek Automotive</h2>
                    <p style="color: var(--text-secondary);">Your personal concierge is ready.</p>
                </div>
                <div style="max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.5rem;">
                    <div class="glass-card" style="padding: 2rem; text-align: center;">
                        <span class="material-symbols-outlined text-neon" style="font-size: 4rem; margin-bottom: 1rem;">support_agent</span>
                        <h3 style="margin-bottom: 0.5rem;">24/7 AI Concierge</h3>
                        <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Immediate assistance for all your automotive needs.</p>
                        <button class="btn-primary">START CHAT</button>
                    </div>
                    <div class="glass-card" style="padding: 2rem; display: flex; align-items: center; gap: 2rem;">
                        <span class="material-symbols-outlined text-neon" style="font-size: 3rem;">location_on</span>
                        <div>
                            <h4>Global Headquarters</h4>
                            <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 0.5rem;">Vivek Automotive Tower<br>Cyber City, Neo-Mumbai 400101</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    app.navigate('home');
});
