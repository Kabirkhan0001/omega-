/* ----------------------------------------------------
   File Location: js/reports.js
---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Session Protection Gatekeeper
    const currentToken = localStorage.getItem('jwt_token');
    // if (!currentToken) { window.location.href = 'index.html'; return; }

    // 2. Set Today's Date Automatically in the Report Preview
    const dateDisplay = document.getElementById('currentDateDisplay');
    const today = new Date();
    
    // Formatting date to DD/MM/YYYY
    const formattedDate = today.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    
    if (dateDisplay) {
        dateDisplay.innerText = formattedDate;
    }

    // Optional: Pre-fill input dates for aesthetics
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    
    if (startDateInput && endDateInput) {
        // Set end date to today (YYYY-MM-DD format for input types)
        const isoToday = today.toISOString().split('T')[0];
        endDateInput.value = isoToday;
        
        // Set start date to 30 days ago
        const lastMonth = new Date(today);
        lastMonth.setDate(lastMonth.getDate() - 30);
        startDateInput.value = lastMonth.toISOString().split('T')[0];
    }

    // 3. Download PDF Action (Triggers Print native API which CSS formats into PDF view)
    const downloadPdfBtn = document.getElementById('downloadPdfBtn');
    if (downloadPdfBtn) {
        downloadPdfBtn.addEventListener('click', () => {
            // Browser's native print function
            // The @media print in style.css will hide the sidebar, buttons, and format it nicely
            window.print();
        });
    }

    // 4. Secure Logout Trigger
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('jwt_token');
            window.location.href = 'index.html';
        });
    }
});