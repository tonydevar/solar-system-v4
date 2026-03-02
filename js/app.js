document.addEventListener('DOMContentLoaded', () => {
    const sphere = document.getElementById('current-planet-sphere');
    const planetName = document.getElementById('planet-name');
    const planetDesc = document.getElementById('planet-description');
    const navItems = document.querySelectorAll('.nav-item:not(.secondary)');
    const comparisonGrid = document.getElementById('comparison-grid');
    const toggleComparison = document.getElementById('toggle-comparison');
    const explorerView = document.getElementById('explorer-view');
    const comparisonView = document.getElementById('comparison-view');
    const starfields = document.querySelectorAll('.stars');

    function updatePlanet(planetKey) {
        const data = planetsData[planetKey];
        
        // Update UI
        planetName.textContent = data.name;
        planetDesc.textContent = data.description;
        
        // Update Sphere Styling
        sphere.style.backgroundImage = data.texture;
        document.documentElement.style.setProperty('--planet-glow', data.color);
        
        // Update Nav
        navItems.forEach(item => {
            item.classList.toggle('active', item.dataset.planet === planetKey);
        });

        // Switch back to explorer view if needed
        explorerView.classList.add('active');
        comparisonView.classList.remove('active');
        toggleComparison.classList.remove('active');
    }

    function initComparison() {
        comparisonGrid.innerHTML = '';
        Object.entries(planetsData).forEach(([key, planet]) => {
            const card = document.createElement('div');
            card.className = 'comp-card glass';
            card.innerHTML = `
                <h3>${planet.name}</h3>
                <p><strong>Mass:</strong> ${planet.mass}</p>
                <p><strong>Temp:</strong> ${planet.temp}</p>
                <p><strong>Moons:</strong> ${planet.moons}</p>
            `;
            comparisonGrid.appendChild(card);
        });
    }

    // Mouse movement parallax effect for starfields
    function handleMouseMove(e) {
        const x = (window.innerWidth / 2 - e.clientX) / 25;
        const y = (window.innerHeight / 2 - e.clientY) / 25;
        
        starfields.forEach((starfield, index) => {
            const speed = (index + 1) * 0.5;
            starfield.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    }

    // Event Listeners
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            updatePlanet(item.dataset.planet);
        });
    });

    toggleComparison.addEventListener('click', () => {
        const isCompOpen = comparisonView.classList.contains('active');
        
        if (isCompOpen) {
            comparisonView.classList.remove('active');
            explorerView.classList.add('active');
            toggleComparison.classList.remove('active');
        } else {
            initComparison();
            explorerView.classList.remove('active');
            comparisonView.classList.add('active');
            toggleComparison.classList.add('active');
            // Remove active from other nav items
            navItems.forEach(i => i.classList.remove('active'));
        }
    });

    // Add mouse move event listener for parallax effect
    document.addEventListener('mousemove', handleMouseMove);

    // Initialize with Sun
    updatePlanet('sun');
});