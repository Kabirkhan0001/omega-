/* ----------------------------------------------------
   File Location: js/dashboard.js
---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Session Protection Gatekeeper
    const currentToken = localStorage.getItem('jwt_token');
    // if (!currentToken) { window.location.href = 'index.html'; return; }

    // 2. Secure Logout Trigger
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('jwt_token');
            window.location.href = 'index.html'; // Redirect to login page
        });
    }

    // ------------------------------------------------
    // 3. CHART.JS VISUALIZATION ENGINE
    // ------------------------------------------------

    // A. Risk Categorization Pie Chart
    const pieCtx = document.getElementById('riskPieChart');
    if (pieCtx) {
        new Chart(pieCtx.getContext('2d'), {
            type: 'pie',
            data: {
                labels: ['Critical/High', 'Medium Priority', 'Low/Safe'],
                datasets: [{
                    data: [3, 7, 10], // Mock Data mirroring the top cards
                    backgroundColor: [
                        '#ff3333', // High Risk Red
                        '#ff9900', // Medium Risk Orange
                        '#00e676'  // Safe Green
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            font: { family: 'Rajdhani', size: 14 }
                        }
                    }
                }
            }
        });
    }

    // B. Vulnerability Metric Bar Chart
    const barCtx = document.getElementById('riskBarChart');
    if (barCtx) {
        new Chart(barCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Server Alpha', 'Finance Node', 'Dev Station C', 'HR Workstation', 'Database Core'],
                datasets: [{
                    label: 'Detected Vulnerabilities',
                    data: [5, 12, 2, 0, 8], // Mock Data
                    backgroundColor: '#00d2ff', // Cyber Cyan
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#94a3b8', font: { family: 'Rajdhani' } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8', font: { family: 'Rajdhani' } }
                    }
                },
                plugins: {
                    legend: { display: false } // Hidden to match your UI design
                }
            }
        });
    }
});