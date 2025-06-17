// History Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Vanta.js background
    if (document.querySelector('.history-section')) {
        initVantaBackground();
        setupHistoryPage();
    }
});

function initVantaBackground() {
    VANTA.NET({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x00f0ff,
        backgroundColor: 0x0a0a1a,
        points: 12.00,
        maxDistance: 22.00,
        spacing: 17.00
    });
}

function setupHistoryPage() {
    // DOM Elements
    const historyTableBody = document.getElementById('history-table-body');
    const reportViewer = document.getElementById('report-viewer');
    const reportContent = document.getElementById('report-content');
    const closeReportBtn = document.getElementById('close-report');
    const downloadReportBtn = document.getElementById('download-report');
    const applyFiltersBtn = document.getElementById('apply-filters');
    const clearFiltersBtn = document.getElementById('clear-filters');
    
    // Sample scan history data
    const scanHistory = [
        {
            id: 'scan-1',
            date: '2023-05-15T14:30:00Z',
            url: 'https://example.com',
            engine: 'zap',
            status: 'completed',
            findings: {
                high: 3,
                medium: 7,
                low: 12,
                info: 5
            },
            vulnerabilities: [
                {
                    id: 'xss-1',
                    title: 'Cross-Site Scripting (Reflected)',
                    severity: 'high',
                    description: 'The application appears to be vulnerable to reflected Cross-Site Scripting (XSS). Attackers may be able to execute arbitrary JavaScript code in the context of the victim\'s browser session.',
                    solution: 'Implement proper input validation and output encoding. Consider using Content Security Policy (CSP) headers.',
                    reference: 'https://owasp.org/www-community/attacks/xss/',
                    cwe: 'CWE-79',
                    cvss: '7.5 (High)'
                },
                {
                    id: 'sqli-1',
                    title: 'SQL Injection',
                    severity: 'high',
                    description: 'The application is vulnerable to SQL injection attacks. Attackers may be able to manipulate database queries to access or modify sensitive data.',
                    solution: 'Use prepared statements with parameterized queries. Implement proper input validation.',
                    reference: 'https://owasp.org/www-community/attacks/SQL_Injection',
                    cwe: 'CWE-89',
                    cvss: '8.8 (High)'
                },
                {
                    id: 'csrf-1',
                    title: 'Missing Anti-CSRF Tokens',
                    severity: 'medium',
                    description: 'The application does not implement anti-CSRF tokens, making it vulnerable to Cross-Site Request Forgery attacks.',
                    solution: 'Implement anti-CSRF tokens for all state-changing requests.',
                    reference: 'https://owasp.org/www-community/attacks/csrf',
                    cwe: 'CWE-352',
                    cvss: '6.5 (Medium)'
                }
            ],
            technologies: ['Apache/2.4.41', 'PHP/7.4.3', 'jQuery/3.5.1'],
            duration: '10m 45s'
        },
        {
            id: 'scan-2',
            date: '2023-05-10T09:15:00Z',
            url: 'https://test-site.org',
            engine: 'openvas',
            status: 'completed',
            findings: {
                high: 1,
                medium: 4,
                low: 8,
                info: 3
            },
            vulnerabilities: [
                {
                    id: 'vuln-1',
                    title: 'Outdated Software Version',
                    severity: 'medium',
                    description: 'The server is running an outdated version of Apache with known vulnerabilities.',
                    solution: 'Upgrade to the latest stable version of Apache.',
                    reference: 'https://httpd.apache.org/security/vulnerabilities_24.html',
                    cwe: 'CWE-937',
                    cvss: '5.3 (Medium)'
                }
            ],
            technologies: ['Apache/2.4.29', 'OpenSSL/1.1.1'],
            duration: '8m 22s'
        },
        {
            id: 'scan-3',
            date: '2023-05-05T16:45:00Z',
            url: 'https://demo-app.io',
            engine: 'nmap',
            status: 'completed',
            findings: {
                high: 0,
                medium: 2,
                low: 5,
                info: 7
            },
            vulnerabilities: [
                {
                    id: 'vuln-1',
                    title: 'Open Ports Detected',
                    severity: 'medium',
                    description: 'Unnecessary open ports were detected which could be exploited.',
                    solution: 'Close all unnecessary ports and implement proper firewall rules.',
                    reference: 'https://nmap.org/book/man-port-scanning.html',
                    cwe: 'CWE-200',
                    cvss: '4.0 (Medium)'
                }
            ],
            technologies: ['Node.js/14.17.0', 'Express/4.17.1'],
            duration: '5m 18s'
        },
        {
            id: 'scan-4',
            date: '2023-04-28T11:20:00Z',
            url: 'https://old-site.net',
            engine: 'zap',
            status: 'failed',
            findings: {
                high: 0,
                medium: 0,
                low: 0,
                info: 0
            },
            error: 'Connection timeout',
            duration: '2m 10s'
        }
    ];

    // Load scan history
    loadScanHistory(scanHistory);

    // Apply filters
    applyFiltersBtn.addEventListener('click', () => {
        const engineFilter = document.getElementById('engine-filter').value;
        const dateFilter = document.getElementById('date-filter').value;
        const severityFilter = document.getElementById('severity-filter').value;
        
        const filteredScans = scanHistory.filter(scan => {
            // Filter by engine
            if (engineFilter !== 'all' && scan.engine !== engineFilter) {
                return false;
            }
            
            // Filter by date
            const scanDate = new Date(scan.date);
            const now = new Date();
            
            if (dateFilter === 'week' && (now - scanDate) > 7 * 24 * 60 * 60 * 1000) {
                return false;
            }
            
            if (dateFilter === 'month' && (now - scanDate) > 30 * 24 * 60 * 60 * 1000) {
                return false;
            }
            
            if (dateFilter === 'year' && (now - scanDate) > 365 * 24 * 60 * 60 * 1000) {
                return false;
            }
            
            // Filter by severity
            if (severityFilter !== 'all') {
                if (severityFilter === 'high' && scan.findings.high === 0) {
                    return false;
                }
                
                if (severityFilter === 'medium' && scan.findings.medium === 0) {
                    return false;
                }
                
                if (severityFilter === 'low' && scan.findings.low === 0) {
                    return false;
                }
            }
            
            return true;
        });
        
        loadScanHistory(filteredScans);
    });

    // Clear filters
    clearFiltersBtn.addEventListener('click', () => {
        document.getElementById('engine-filter').value = 'all';
        document.getElementById('date-filter').value = 'all';
        document.getElementById('severity-filter').value = 'all';
        loadScanHistory(scanHistory);
    });

    // Close report viewer
    closeReportBtn.addEventListener('click', () => {
        reportViewer.style.display = 'none';
    });

    // Download report
    downloadReportBtn.addEventListener('click', () => {
        const scanId = downloadReportBtn.getAttribute('data-scan-id');
        const scan = scanHistory.find(s => s.id === scanId);
        if (scan) {
            generatePdfReport(scan);
        }
    });

    // Helper functions
    function loadScanHistory(scans) {
        historyTableBody.innerHTML = '';
        
        scans.forEach(scan => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${formatDate(scan.date)}</td>
                <td>${scan.url}</td>
                <td>${scan.engine.charAt(0).toUpperCase() + scan.engine.slice(1)}</td>
                <td>
                    <div class="severity-indicator">
                        ${scan.findings.high > 0 ? `<span class="severity-dot severity-high"></span> ${scan.findings.high}` : ''}
                        ${scan.findings.medium > 0 ? `<span class="severity-dot severity-medium"></span> ${scan.findings.medium}` : ''}
                        ${scan.findings.low > 0 ? `<span class="severity-dot severity-low"></span> ${scan.findings.low}` : ''}
                    </div>
                </td>
                <td><span class="status-badge status-${scan.status}">${scan.status.charAt(0).toUpperCase() + scan.status.slice(1)}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn view-report" data-scan-id="${scan.id}">
                            <i class="icon-eye"></i>
                        </button>
                        <button class="action-btn download-report" data-scan-id="${scan.id}">
                            <i class="icon-download"></i>
                        </button>
                    </div>
                </td>
            `;
            
            historyTableBody.appendChild(row);
        });
        
        // Add event listeners to view buttons
        document.querySelectorAll('.view-report').forEach(btn => {
            btn.addEventListener('click', function() {
                const scanId = this.getAttribute('data-scan-id');
                const scan = scanHistory.find(s => s.id === scanId);
                viewReport(scan);
            });
        });
        
        // Add event listeners to download buttons
        document.querySelectorAll('.download-report').forEach(btn => {
            btn.addEventListener('click', function() {
                const scanId = this.getAttribute('data-scan-id');
                const scan = scanHistory.find(s => s.id === scanId);
                generatePdfReport(scan);
            });
        });
    }
    
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    }
    
    function viewReport(scan) {
        reportContent.innerHTML = '';
        
        if (scan.status === 'failed') {
            reportContent.innerHTML = `
                <div class="report-error">
                    <h4>Scan Failed</h4>
                    <p>${scan.error || 'Unknown error occurred during scanning'}</p>
                    <p>Duration: ${scan.duration}</p>
                </div>
            `;
        } else {
            reportContent.innerHTML = `
                <div class="report-meta">
                    <p><strong>URL:</strong> ${scan.url}</p>
                    <p><strong>Scan Date:</strong> ${formatDate(scan.date)}</p>
                    <p><strong>Engine:</strong> ${scan.engine.charAt(0).toUpperCase() + scan.engine.slice(1)}</p>
                    <p><strong>Duration:</strong> ${scan.duration}</p>
                </div>
                
                <div class="report-summary">
                    <div class="report-summary-card">
                        <h4>High Risk</h4>
                        <div class="count high">${scan.findings.high}</div>
                    </div>
                    <div class="report-summary-card">
                        <h4>Medium Risk</h4>
                        <div class="count medium">${scan.findings.medium}</div>
                    </div>
                    <div class="report-summary-card">
                        <h4>Low Risk</h4>
                        <div class="count low">${scan.findings.low}</div>
                    </div>
                    <div class="report-summary-card">
                        <h4>Informational</h4>
                        <div class="count info">${scan.findings.info}</div>
                    </div>
                </div>
                
                <div class="report-technologies">
                    <h4>Technologies Detected</h4>
                    <ul>
                        ${scan.technologies.map(tech => `<li>${tech}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="report-vulnerabilities">
                    <h4>Vulnerabilities Found</h4>
                    ${scan.vulnerabilities.map(vuln => `
                        <div class="report-vulnerability ${vuln.severity}">
                            <div class="vulnerability-title">
                                <span>${vuln.title}</span>
                                <span class="severity-badge">${vuln.severity.charAt(0).toUpperCase() + vuln.severity.slice(1)} (${vuln.cvss})</span>
                            </div>
                            <div class="vulnerability-desc">${vuln.description}</div>
                            <div class="vulnerability-solution"><strong>Solution:</strong> ${vuln.solution}</div>
                            <div class="vulnerability-meta">
                                <span><strong>CWE:</strong> ${vuln.cwe}</span>
                                <span><strong>Reference:</strong> <a href="${vuln.reference}" target="_blank">${vuln.reference}</a></span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        reportViewer.style.display = 'block';
        reportViewer.scrollIntoView({ behavior: 'smooth' });
        
        // Update download button with current scan data
        downloadReportBtn.setAttribute('data-scan-id', scan.id);
    }
    
    function generatePdfReport(scan) {
        if (!scan) return;
        
        // Initialize jsPDF
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Add title
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(22);
        doc.setTextColor(0, 240, 255);
        doc.text('CyberScan Security Report', 105, 20, { align: 'center' });
        
        // Add subtitle
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(12);
        doc.setTextColor(100, 100, 100);
        doc.text(`Scan of ${scan.url} performed on ${formatDate(scan.date)}`, 105, 28, { align: 'center' });
        
        // Add line separator
        doc.setDrawColor(0, 240, 255);
        doc.setLineWidth(0.5);
        doc.line(20, 35, 190, 35);
        
        // Add scan metadata
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text('Scan Details', 20, 45);
        
        doc.setFontSize(10);
        doc.text(`URL: ${scan.url}`, 20, 55);
        doc.text(`Scan Date: ${formatDate(scan.date)}`, 20, 60);
        doc.text(`Engine: ${scan.engine.charAt(0).toUpperCase() + scan.engine.slice(1)}`, 20, 65);
        doc.text(`Duration: ${scan.duration}`, 20, 70);
        
        // Add summary section
        doc.setFontSize(14);
        doc.text('Scan Summary', 20, 85);
        
        // Add summary table
        doc.autoTable({
            startY: 90,
            head: [['Severity', 'Count']],
            body: [
                ['High', scan.findings.high],
                ['Medium', scan.findings.medium],
                ['Low', scan.findings.low],
                ['Informational', scan.findings.info]
            ],
            headStyles: {
                fillColor: [0, 240, 255],
                textColor: [0, 0, 0],
                fontStyle: 'bold'
            },
            alternateRowStyles: {
                fillColor: [240, 240, 240]
            },
            styles: {
                cellPadding: 5,
                fontSize: 10
            },
            columnStyles: {
                0: { cellWidth: 40 },
                1: { cellWidth: 20 }
            }
        });
        
        // Add technologies section
        doc.setFontSize(14);
        doc.text('Technologies Detected', 20, doc.lastAutoTable.finalY + 15);
        
        doc.setFontSize(10);
        scan.technologies.forEach((tech, i) => {
            doc.text(`• ${tech}`, 20, doc.lastAutoTable.finalY + 25 + (i * 5));
        });
        
        // Add vulnerabilities section
        doc.setFontSize(14);
        doc.text('Vulnerabilities Found', 20, doc.lastAutoTable.finalY + 35);
        
        // Prepare vulnerabilities data for table
        const vulnData = scan.vulnerabilities.map(vuln => {
            return [
                vuln.title,
                vuln.severity.charAt(0).toUpperCase() + vuln.severity.slice(1),
                vuln.cvss,
                vuln.cwe
            ];
        });
        
        // Add vulnerabilities table
        doc.autoTable({
            startY: doc.lastAutoTable.finalY + 45,
            head: [['Vulnerability', 'Severity', 'CVSS', 'CWE']],
            body: vulnData,
            headStyles: {
                fillColor: [0, 240, 255],
                textColor: [0, 0, 0],
                fontStyle: 'bold'
            },
            alternateRowStyles: {
                fillColor: [240, 240, 240]
            },
            styles: {
                cellPadding: 5,
                fontSize: 8
            },
            columnStyles: {
                0: { cellWidth: 80 },
                1: { cellWidth: 30 },
                2: { cellWidth: 25 },
                3: { cellWidth: 25 }
            }
        });
        
        // Add page footer
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            doc.text(`Page ${i} of ${pageCount}`, 190, 285, { align: 'right' });
            doc.text('CyberScan Security Report', 20, 285);
        }
        
        // Save the PDF
        doc.save(`cyberscan-report-${scan.url.replace(/^https?:\/\//, '')}-${scan.id}.pdf`);
    }
}

// Add styles for report content
const reportStyles = document.createElement('style');
reportStyles.textContent = `
    .severity-badge {
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 0.8rem;
        font-weight: 500;
    }
    
    .severity-badge.high {
        background: rgba(255, 56, 96, 0.2);
        color: var(--danger);
    }
    
    .severity-badge.medium {
        background: rgba(255, 221, 87, 0.2);
        color: var(--warning);
    }
    
    .severity-badge.low {
        background: rgba(0, 240, 255, 0.2);
        color: var(--primary);
    }
    
    .report-meta {
        margin-bottom: 20px;
        padding-bottom: 15px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .report-meta p {
        margin-bottom: 5px;
        color: rgba(255, 255, 255, 0.8);
    }
    
    .report-summary {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 15px;
        margin-bottom: 20px;
    }
    
    .report-summary-card {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 6px;
        padding: 15px;
        text-align: center;
    }
    
    .report-summary-card h4 {
        font-size: 0.9rem;
        margin-bottom: 10px;
        color: rgba(255, 255, 255, 0.7);
    }
    
    .report-summary-card .count {
        font-size: 1.5rem;
        font-weight: 700;
        font-family: var(--font-heading);
    }
    
    .report-summary-card .high {
        color: var(--danger);
    }
    
    .report-summary-card .medium {
        color: var(--warning);
    }
    
    .report-summary-card .low {
        color: var(--primary);
    }
    
    .report-summary-card .info {
        color: var(--success);
    }
    
    .report-technologies {
        margin-bottom: 20px;
    }
    
    .report-technologies h4 {
        font-size: 1.1rem;
        margin-bottom: 10px;
        color: var(--primary);
    }
    
    .report-technologies ul {
        list-style: none;
        padding-left: 20px;
    }
    
    .report-technologies li {
        margin-bottom: 5px;
        color: rgba(255, 255, 255, 0.7);
        position: relative;
    }
    
    .report-technologies li::before {
        content: '•';
        color: var(--primary);
        position: absolute;
        left: -15px;
    }
    
    .report-vulnerabilities h4 {
        font-size: 1.1rem;
        margin-bottom: 15px;
        color: var(--primary);
    }
    
    .report-vulnerability {
        background: rgba(255, 255, 255, 0.03);
        border-left: 4px solid transparent;
        padding: 15px;
        margin-bottom: 15px;
        border-radius: 4px;
    }
    
    .report-vulnerability.high {
        border-left-color: var(--danger);
    }
    
    .report-vulnerability.medium {
        border-left-color: var(--warning);
    }
    
    .report-vulnerability.low {
        border-left-color: var(--primary);
    }
    
    .vulnerability-title {
        font-weight: 500;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .vulnerability-desc {
        color: rgba(255, 255, 255, 0.7);
        font-size: 0.9rem;
        margin-bottom: 10px;
    }
    
    .vulnerability-solution {
        margin-bottom: 10px;
        font-size: 0.9rem;
    }
    
    .vulnerability-solution strong {
        color: var(--primary);
    }
    
    .vulnerability-meta {
        display: flex;
        gap: 15px;
        font-size: 0.85rem;
        color: rgba(255, 255, 255, 0.5);
    }
    
    .vulnerability-meta a {
        color: var(--primary);
        text-decoration: none;
    }
    
    .vulnerability-meta a:hover {
        text-decoration: underline;
    }
    
    .report-error {
        padding: 20px;
        background: rgba(255, 56, 96, 0.1);
        border-radius: 6px;
        border-left: 4px solid var(--danger);
    }
    
    .report-error h4 {
        color: var(--danger);
        margin-bottom: 10px;
    }
    
    .report-error p {
        color: rgba(255, 255, 255, 0.7);
        margin-bottom: 5px;
    }
`;
document.head.appendChild(reportStyles);