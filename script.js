let workers = [
    { id: 'WF-123', name: 'Worker 1', present: false },
    { id: 'WF-124', name: 'Worker 2', present: false }
];

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.add('d-none'));
    document.getElementById(screenId).classList.remove('d-none');
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    showScreen('dashboard');
});

document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    showScreen('admin');
});

document.getElementById('onboardForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('success').classList.remove('d-none');
    this.reset();
});

document.querySelectorAll('#attendance .btn').forEach(btn => {
    btn.addEventListener('click', function() {
        alert('Attendance marked!');
    });
});

showScreen('home');
