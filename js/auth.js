document.getElementById('registrationForm').onsubmit = function(e) {
    e.preventDefault();
    const user = {
        name: document.getElementById('userName').value,
        email: safeB64Encode(document.getElementById('userEmail').value),
        role: document.getElementById('userRole').value
    };
    localStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = (user.role === 'admin') ? 'admin_dashboard.html' : 'competitions.html';
};