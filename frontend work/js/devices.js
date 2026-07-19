/* ----------------------------------------------------
   File Location: js/devices.js (Updated with Clicks)
---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Session Protection Gatekeeper (Temporarily bypassed if no token for demo ease, but structure kept)
    const currentToken = localStorage.getItem('jwt_token');
    // If you want strict login, uncomment the next two lines
    // if (!currentToken) { window.location.href = 'index.html'; return; }

    // 2. Comprehensive Fleet Mock Dataset
    const deviceFleet = [
        { id: "DEV-001", name: "Server B (Database Core)", os: "Ubuntu Server 22.04 LTS", vulns: 14, score: 40, risk: "High Risk" },
        { id: "DEV-002", name: "Finance Department PC", os: "Windows 11 Enterprise", vulns: 8, score: 68, risk: "Medium Risk" },
        { id: "DEV-003", name: "Laptop A (Dev Station)", os: "macOS Sonoma v14", vulns: 2, score: 92, risk: "Safe" },
        { id: "DEV-004", name: "HR Workstation Node", os: "Windows 11 Home", vulns: 0, score: 98, risk: "Safe" },
        { id: "DEV-005", name: "External Gateway Router", os: "Cisco IOS-XE", vulns: 19, score: 25, risk: "High Risk" }
    ];

    const tableBody = document.getElementById('devicesTableBody');

    // 3. Dynamic DOM Generation Function
    function renderFleetTable(data) {
        tableBody.innerHTML = ""; // Clear existing rows

        data.forEach(node => {
            const tr = document.createElement('tr');

            // Dynamic Styling Mapping based on threat level
            let badgeClass = "badge safe-risk";
            if (node.risk === "High Risk") badgeClass = "badge high-risk";
            if (node.risk === "Medium Risk") badgeClass = "badge med-risk";

            tr.innerHTML = `
                <td><strong>${node.name}</strong><br><small style="color:var(--text-secondary);">${node.id}</small></td>
                <td>${node.os}</td>
                <td style="text-align: center; font-weight:600;">${node.vulns}</td>
                <td style="font-weight: 700; color: ${node.score < 50 ? 'var(--color-high)' : node.score < 80 ? 'var(--color-medium)' : 'var(--color-safe)'}">${node.score}/100</td>
                <td><span class="${badgeClass}">${node.risk}</span></td>
                <!-- ADDED href="prediction.html" SO IT CLICKS AND NAVIGATES -->
                <td><a href="prediction.html" class="action-link">Run Diagnostics →</a></td>
            `;
            tableBody.appendChild(tr);
        });
    }

    // Initial Engine Execution
    renderFleetTable(deviceFleet);

    // 4. Client-side Real-time Filter/Search Engine
    document.getElementById('tableSearch').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filteredFleet = deviceFleet.filter(item => 
            item.name.toLowerCase().includes(query) || 
            item.os.toLowerCase().includes(query)
        );
        renderFleetTable(filteredFleet);
    });

    // 5. Register System Node Button Action (Demo Alert)
    document.getElementById('registerNodeBtn').addEventListener('click', () => {
        alert("⚙️ System Node Registration Module\n\nThis feature will be connected to the Python FastAPI backend to register new hardware into the OMEGA Lite ecosystem.");
    });

    // 6. Safe Logout Trigger
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('jwt_token');
        window.location.href = 'index.html';
    });
});