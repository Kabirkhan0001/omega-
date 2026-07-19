/* ----------------------------------------------------
   File Location: js/prediction.js
---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Session Protection Gatekeeper
    const currentToken = localStorage.getItem('jwt_token');
    // if (!currentToken) { window.location.href = 'index.html'; return; }

    // 2. Initial Variables for AI Score
    let currentScore = 91;
    const scoreDisplay = document.getElementById('scoreDisplay');
    const scoreLabel = document.getElementById('scoreLabel');

    // 3. Initialize Gauge Chart
    const ctx = document.getElementById('riskGaugeChart').getContext('2d');
    const gaugeChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Risk Score', 'Safe Level'],
            datasets: [{
                data: [currentScore, 100 - currentScore],
                backgroundColor: ['#ff3333', 'rgba(255,255,255,0.05)'], // Starts High Risk (Red)
                borderWidth: 0,
                circumference: 180,
                rotation: 270
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '80%',
            plugins: { legend: { display: false }, tooltip: { enabled: false } }
        }
    });

    // 4. Update Engine Function
    function updateAIGauge() {
        scoreDisplay.innerText = currentScore;
        
        let newColor = '#00e676'; // Safe Green
        let newLabel = 'SAFE';

        if (currentScore >= 75) {
            newColor = '#ff3333'; // High Red
            newLabel = 'HIGH RISK';
        } else if (currentScore >= 40) {
            newColor = '#ff9900'; // Medium Orange
            newLabel = 'MEDIUM RISK';
        }

        // Apply UI Updates
        scoreDisplay.style.color = newColor;
        scoreDisplay.style.textShadow = `0 0 20px ${newColor}66`;
        scoreLabel.innerText = newLabel;
        scoreLabel.style.color = newColor;

        gaugeChart.data.datasets[0].data = [currentScore, 100 - currentScore];
        gaugeChart.data.datasets[0].backgroundColor[0] = newColor;
        gaugeChart.update();
    }

    // 5. Action: Apply OS Patch Simulation
    const applyPatchBtn = document.getElementById('applyPatchBtn');
    const patchWinElement = document.getElementById('patchWin');

    applyPatchBtn.addEventListener('click', () => {
        if (applyPatchBtn.disabled) return;

        // Visual change to button and list item
        applyPatchBtn.innerText = "PATCH APPLIED ✓";
        applyPatchBtn.style.backgroundColor = "rgba(0, 230, 118, 0.2)";
        applyPatchBtn.style.color = "#00e676";
        applyPatchBtn.style.borderColor = "#00e676";
        applyPatchBtn.disabled = true;

        patchWinElement.classList.remove('urgent');
        patchWinElement.style.animation = "none";
        patchWinElement.style.borderColor = "rgba(255, 255, 255, 0.05)";

        // Drop the score by 35 points
        currentScore -= 35;
        updateAIGauge();
    });

    // 6. Action: Reset Password Action
    const resetPassBtn = document.getElementById('resetPassBtn');
    const patchPassElement = document.getElementById('patchPass');

    resetPassBtn.addEventListener('click', () => {
        if (resetPassBtn.disabled) return;

        // Visual change to button and list item
        resetPassBtn.innerText = "PASSWORD SECURED ✓";
        resetPassBtn.style.backgroundColor = "rgba(0, 210, 255, 0.2)";
        resetPassBtn.style.color = "#00d2ff";
        resetPassBtn.style.borderColor = "#00d2ff";
        resetPassBtn.disabled = true;

        patchPassElement.classList.remove('urgent');
        patchPassElement.style.animation = "none";
        patchPassElement.style.borderColor = "rgba(255, 255, 255, 0.05)";

        // Drop the score by 20 points
        currentScore -= 20;
        updateAIGauge();
    });

    // 7. Secure Logout Trigger
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('jwt_token');
        window.location.href = 'index.html';
    });
});