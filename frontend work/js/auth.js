/* ----------------------------------------------------
   File Location: js/auth.js
---------------------------------------------------- */

document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault(); // Page reload hone se rokne ke liye
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');

    // Abhi backend connected nahi hai, toh testing ke liye ek temporary validation laga dete hain
    // Jab backend ready hoga, toh is wale fetch block ko uncomment kar dena!
    
    /*
    try {
        const response = await fetch('http://127.0.0.1:8000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: password })
        });

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('jwt_token', data.access_token); // JWT Token ko save kiya
            window.location.href = 'dashboard.html'; // Dashboard par bhej diya
        } else {
            errorDiv.style.display = 'block'; // Error toggle kiya
        }
    } catch (err) {
        console.error("Backend offline:", err);
        errorDiv.innerText = "Cannot connect to security backend.";
        errorDiv.style.display = 'block';
    }
    */

    // FOR CURRENT DEMO/TESTING PURPOSE (Bina backend ke dashboard check karne ke liye):
    if(email === "admin@test.com" && password === "password123") {
        localStorage.setItem('jwt_token', 'mock-token-omega-12345');
        window.location.href = 'dashboard.html';
    } else {
        errorDiv.innerText = "Use admin@test.com & password123 for local demo.";
        errorDiv.style.display = 'block';
    }
});