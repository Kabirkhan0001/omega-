/* ----------------------------------------------------
   File Location: js/vulnerabilities.js
---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Session Protection
    const currentToken = localStorage.getItem('jwt_token');
    // if (!currentToken) { window.location.href = 'index.html'; return; }

    // 2. Mock Vulnerability Data
    const vulnerabilities = [
        { id: "CVE-2024-2138", desc: "Windows Kernel Elevation of Privilege", severity: "Critical", asset: "Finance PC", status: "Unpatched" },
        { id: "POL-001", desc: "Multiple Failed Logins (15 attempts)", severity: "High", asset: "Finance PC", status: "Active Threat" },
        { id: "CVE-2023-3854", desc: "PostgreSQL Authentication Bypass", severity: "High", asset: "Server B", status: "Unpatched" },
        { id: "SYS-044", desc: "Missing Multi-Factor Authentication (MFA)", severity: "Medium", asset: "Admin Portal", status: "Pending" },
        { id: "CVE-2023-1048", desc: "OpenSSH Pre-Auth Double Free", severity: "Low", asset: "Laptop A", status: "Mitigated" }
    ];

    const tableBody = document.getElementById('vulnTableBody');

    // 3. Render Data Function
    function renderVulnTable(data) {
        tableBody.innerHTML = ""; 

        data.forEach(vuln => {
            const tr = document.createElement('tr');

            // Set badge colors based on severity
            let badgeClass = "badge safe-risk";
            if (vuln.severity === "Critical" || vuln.severity === "High") badgeClass = "badge high-risk";
            if (vuln.severity === "Medium") badgeClass = "badge med-risk";

            tr.innerHTML = `
                <td style="font-weight: 600; color: var(--color-accent);">${vuln.id}</td>
                <td>${vuln.desc}</td>
                <td><span class="${badgeClass}">${vuln.severity}</span></td>
                <td>${vuln.asset}</td>
                <td style="color: ${vuln.status === 'Mitigated' ? 'var(--color-safe)' : 'var(--text-secondary)'};">${vuln.status}</td>
            `;
            tableBody.appendChild(tr);
        });
    }

    // Initial load (Show all by default)
    renderVulnTable(vulnerabilities);

    // 4. Live Search Box logic
    document.getElementById('vulnSearch').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = vulnerabilities.filter(v => 
            v.desc.toLowerCase().includes(query) || 
            v.id.toLowerCase().includes(query)
        );
        renderVulnTable(filtered);
    });

    // 5. Button Click: Show CRITICAL ONLY
    document.getElementById('filterCriticalBtn').addEventListener('click', () => {
        // Sirf Critical aur High wale dikhayega
        const criticalData = vulnerabilities.filter(v => v.severity === "Critical" || v.severity === "High");
        renderVulnTable(criticalData);
    });

    // 6. Button Click: SHOW ALL
    document.getElementById('filterAllBtn').addEventListener('click', () => {
        // Wapas pura data dikhayega
        renderVulnTable(vulnerabilities);
    });

    // 7. Secure Logout Trigger
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('jwt_token');
        window.location.href = 'index.html';
    });
});