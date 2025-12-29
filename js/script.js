document.getElementById('registrationForm').onsubmit = function(e) {
    e.preventDefault();
    const user = {
        name: document.getElementById('userName').value,
        idNumber: document.getElementById('userIDNumber').value,
        email: document.getElementById('userEmail').value,
        role: document.getElementById('userRole').value
    };
    localStorage.setItem('currentUser', JSON.stringify(user));
    if (user.role === 'admin') {
        window.location.href = 'admin_dashboard.html';
    } else {
        window.location.href = 'competitions.html';
    }
};