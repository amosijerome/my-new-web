// Show Dashboard and hide Landing Page
function showDashboard(type) {
    document.getElementById('landingPage').style.display = 'none';
    document.getElementById('dashboardPage').style.display = 'block';
    document.getElementById('userTypeDisplay').innerText = type.charAt(0).toUpperCase() + type.slice(1) + ' Account';
}

// Back to landing page
function backToLanding() {
    document.getElementById('landingPage').style.display = 'block';
    document.getElementById('dashboardPage').style.display = 'none';
}

// Filter businesses (dummy filter for demo)
function filterBusinesses() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.business-card');
    cards.forEach(card => {
        if(card.textContent.toLowerCase().includes(input)) card.style.display = 'block';
        else card.style.display = 'none';
    });
}

// Filter by category (dummy)
function filterByCategory(category) {
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}
