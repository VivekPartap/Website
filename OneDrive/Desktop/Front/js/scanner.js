// Scanner Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Vanta.js background
    if (document.querySelector('.scanner-section')) {
        initVantaBackground();
        setupScanner();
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
        points: 10.00,
        maxDistance: 20.00,
        spacing: 18.00
    });
}

function setupScanner() {
    // DOM Elements
    const scanUrlInput = document.getElementById('scan-url');
    const startScanBtn = document.getElementById('start-scan');
    const container = document.querySelector('.container');
    const scanProgress = document.getElementById('scan-progress');
    const scanResults = document.getElementById('scan-results');
    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    const progressSteps = document.querySelectorAll('.step');
    const exportPdfBtn = document.getElementById('export-pdf');
    const saveScanBtn = document.getElementById('save-scan');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const vulnerabilitiesList = document.getElementById('vulnerabilities-list');
    
    // Sample scan results data
    const sampleResults = {
        url: 'https://example.com',
        engine: 'zap',
        high: 3,
        medium: 7,
        low: 12,
        info: 5,
        vulnerabilities: [
            {
                id: 'xss-1',
                title: 'Cross-Site Scripting (Reflected)',
                severity: 'high',
                description: 'The application appears to be vulnerable to reflected Cross-Site Scripting (XSS). Attackers may be able to execute arbitrary JavaScript code in the context of the victim\'s browser session.',
                solution: 'Implement proper input validation and output encoding. Consider using Content Security Policy (CSP) headers.',
                reference: 'https://owasp.org/www-community/attacks/xss/',
                cwe: 'CWE-79',
                cvss: '7.5 (High)',
                engine: 'ZAP',
                timestamp: '2023-05-15T14:32:10Z'
            },
            {
                id: 'sqli-1',
                title: 'SQL Injection',
                severity: 'high',
                description: 'The application is vulnerable to SQL injection attacks. Attackers may be able to manipulate database queries to access or modify sensitive data.',
                solution: 'Use prepared statements with parameterized queries. Implement proper input validation.',
                reference: 'https://owasp.org/www-community/attacks/SQL_Injection',
                cwe: 'CWE-89',
                cvss: '8.8 (High)',
                engine: 'ZAP',
                timestamp: '2023-05-15T14:33:45Z'
            },
            {
                id: 'csrf-1',
                title: 'Missing Anti-CSRF Tokens',
                severity: 'medium',
                description: 'The application does not implement anti-CSRF tokens, making it vulnerable to Cross-Site Request Forgery attacks.',
                solution: 'Implement anti-CSRF tokens for all state-changing requests.',
                reference: 'https://owasp.org/www-community/attacks/csrf',
                cwe: 'CWE-352',
                cvss: '6.5 (Medium)',
                engine: 'ZAP',
                timestamp: '2023-05-15T14:35:22Z'
            },
            {
                id: 'headers-1',
                title: 'Missing Security Headers',
                severity: 'low',
                description: 'The application is missing several recommended security headers such as X-Content-Type-Options, X-Frame-Options, and Content-Security-Policy.',
                solution: 'Implement security headers to enhance the security posture of the application.',
                reference: 'https://owasp.org/www-project-secure-headers/',
                cwe: 'CWE-693',
                cvss: '3.7 (Low)',
                engine: 'ZAP',
                timestamp: '2023-05-15T14:36:18Z'
            },
            {
                id: 'info-1',
                title: 'Server Information Disclosure',
                severity: 'info',
                description: 'The server discloses version information in HTTP headers which could help attackers identify potential vulnerabilities.',
                solution: 'Configure the server to minimize information disclosure in headers.',
                reference: 'https://owasp.org/www-project-secure-headers/',
                cwe: 'CWE-200',
                cvss: '0.0 (Info)',
                engine: 'ZAP',
                timestamp: '2023-05-15T14:37:05Z'
            }
        ],
        headers: [
            { name: 'Server', value: 'Apache/2.4.41 (Ubuntu)' },
            { name: 'X-Powered-By', value: 'PHP/7.4.3' },
            { name: 'Content-Type', value: 'text/html; charset=UTF-8' },
            { name: 'Cache-Control', value: 'no-cache, private' },
            { name: 'Date', value: 'Mon, 15 May 2023 14:30:00 GMT' }
        ],
        technologies: [
            { name: 'Apache', version: '2.4.41' },
            { name: 'PHP', version: '7.4.3' },
            { name: 'jQuery', version: '3.5.1' },
            { name: 'Bootstrap', version: '4.6.0' },
            { name: 'MySQL', version: '8.0' }
        ],
        timeline: [
            { time: '14:30:00', event: 'Scan started' },
            { time: '14:31:15', event: 'Target discovery completed' },
            { time: '14:32:45', event: 'Spidering phase completed' },
            { time: '14:35:30', event: 'Active scanning started' },
            { time: '14:40:15', event: 'Vulnerability analysis completed' },
            { time: '14:41:00', event: 'Report generation completed' }
        ]
    };

    // Start Scan Button Click Handler
    startScanBtn.addEventListener('click', () => {
        const url = scanUrlInput.value.trim();
        
        if (!url) {
            showError('Please enter a valid URL');
            return;
        }
        
        // Validate URL format
        if (!isValidUrl(url)) {
            showError('Please enter a valid URL (e.g., https://example.com)');
            return;
        }
        
        // Get selected engine
        const engine = document.querySelector('input[name="engine"]:checked').value;
        
        // Get scan options
        const deepScan = document.getElementById('deep-scan').checked;
        const headerCheck = document.getElementById('header-check').checked;
        const siteCrawl = document.getElementById('site-crawl').checked;
        const vulnDb = document.getElementById('vuln-db').checked;
        
        // Start scan simulation
        startScanSimulation(url, engine, deepScan, headerCheck, siteCrawl, vulnDb);
    });

    // Export PDF Button Click Handler
    exportPdfBtn.addEventListener('click', generatePdfReport);

    // Save Scan Button Click Handler
    saveScanBtn.addEventListener('click', saveScanResults);

    // Tab Switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const tabName = btn.getAttribute('data-tab');
            document.querySelector(`.tab-content[data-tab="${tabName}"]`).classList.add('active');
            
            // If headers tab is selected, render headers table if not already done
            if (tabName === 'headers' && !document.getElementById('headers-table').hasChildNodes()) {
                renderHeadersTable(sampleResults.headers);
            }
            
            // If technologies tab is selected, render tech grid if not already done
            if (tabName === 'technologies' && !document.getElementById('tech-grid').hasChildNodes()) {
                renderTechGrid(sampleResults.technologies);
            }
            
            // If timeline tab is selected, render timeline if not already done
            if (tabName === 'timeline' && !document.getElementById('timeline').hasChildNodes()) {
                renderTimeline(sampleResults.timeline);
            }
        });
    });

    // Helper function to validate URL
    function isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    // Show error message
    function showError(message) {
        const errorEl = document.createElement('div');
        errorEl.className = 'error-message';
        errorEl.textContent = message;
        errorEl.style.color = 'var(--danger)';
        errorEl.style.marginTop = '10px';
        
        // Remove existing error if any
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        scanUrlInput.insertAdjacentElement('afterend', errorEl);
        
        // Shake animation
        scanUrlInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            scanUrlInput.style.animation = '';
        }, 500);
    }

    // Start scan simulation
    function startScanSimulation(url, engine, deepScan, headerCheck, siteCrawl, vulnDb) {
        // Show progress section
        scanProgress.style.display = 'block';
        scanResults.style.display = 'none';
        
        // Reset progress
        progressFill.style.width = '0%';
        progressPercent.textContent = '0%';
        progressSteps.forEach(step => {
            step.classList.remove('active', 'completed');
        });
        
        // Simulate scan progress
        let progress = 0;
        const totalSteps = 5;
        let currentStep = 0;
        
        const scanInterval = setInterval(() => {
            // Increment progress
            progress += Math.random() * 5;
            if (progress > 100) progress = 100;
            
            // Update progress bar
            progressFill.style.width = `${progress}%`;
            progressPercent.textContent = `${Math.floor(progress)}%`;
            
            // Update progress steps
            const stepThresholds = [20, 40, 60, 80, 100];
            if (currentStep < totalSteps && progress >= stepThresholds[currentStep]) {
                progressSteps[currentStep].classList.add('completed');
                if (currentStep + 1 < totalSteps) {
                    progressSteps[currentStep + 1].classList.add('active');
                }
                currentStep++;
            }
            
            // Complete scan
            if (progress >= 100) {
                clearInterval(scanInterval);
                setTimeout(() => {
                    completeScan(url, engine);
                }, 1000);
            }
        }, 200);
    }

    // Complete scan and show results
    function completeScan(url, engine) {
        container.classList.add('has-results');
        // Hide progress, show results
        scanProgress.style.display = 'none';
        scanResults.style.display = 'block';
        
        // Update result counts
        document.getElementById('high-count').textContent = sampleResults.high;
        document.getElementById('medium-count').textContent = sampleResults.medium;
        document.getElementById('low-count').textContent = sampleResults.low;
        document.getElementById('info-count').textContent = sampleResults.info;
        
        // Render vulnerabilities
        renderVulnerabilities(sampleResults.vulnerabilities);
        
        // Scroll to results
        scanResults.scrollIntoView({ behavior: 'smooth' });
    }

    // Render vulnerabilities list
    function renderVulnerabilities(vulnerabilities) {
        vulnerabilitiesList.innerHTML = '';
        
        vulnerabilities.forEach(vuln => {
            const vulnCard = document.createElement('div');
            vulnCard.className = `vulnerability-card ${vuln.severity}`;
            vulnCard.innerHTML = `
                <div class="vulnerability-header">
                    <div class="vulnerability-title">
                        <span>${vuln.title}</span>
                        <span class="vulnerability-severity ${vuln.severity}">${vuln.severity}</span>
                    </div>
                    <div class="vulnerability-engine">
                        <i class="icon-${vuln.engine.toLowerCase()}"></i>
                        ${vuln.engine}
                    </div>
                </div>
                <div class="vulnerability-desc">${vuln.description}</div>
                <button class="toggle-details" data-vuln="${vuln.id}">
                    <i class="icon-chevron-down"></i> Show Details
                </button>
                <div class="vulnerability-details" id="details-${vuln.id}">
                    <div class="vulnerability-solution">
                        <strong>Solution:</strong> ${vuln.solution}
                    </div>
                    <div class="vulnerability-meta">
                        <div class="vulnerability-meta-item">
                            <i class="icon-link"></i>
                            <a href="${vuln.reference}" target="_blank">Reference</a>
                        </div>
                        <div class="vulnerability-meta-item">
                            <i class="icon-cwe"></i>
                            ${vuln.cwe}
                        </div>
                        <div class="vulnerability-meta-item">
                            <i class="icon-cvss"></i>
                            ${vuln.cvss}
                        </div>
                        <div class="vulnerability-meta-item">
                            <i class="icon-clock"></i>
                            ${new Date(vuln.timestamp).toLocaleString()}
                        </div>
                    </div>
                </div>
            `;
            
            vulnerabilitiesList.appendChild(vulnCard);
        });
        
        // Add event listeners to toggle buttons
        document.querySelectorAll('.toggle-details').forEach(btn => {
            btn.addEventListener('click', () => {
                const vulnId = btn.getAttribute('data-vuln');
                const detailsEl = document.getElementById(`details-${vulnId}`);
                
                if (detailsEl.classList.contains('show')) {
                    detailsEl.classList.remove('show');
                    btn.innerHTML = '<i class="icon-chevron-down"></i> Show Details';
                } else {
                    detailsEl.classList.add('show');
                    btn.innerHTML = '<i class="icon-chevron-up"></i> Hide Details';
                }
            });
        });
    }

    // Render headers table
    function renderHeadersTable(headers) {
        const headersTable = document.getElementById('headers-table');
        headersTable.innerHTML = '';
        
        const table = document.createElement('table');
        table.className = 'headers-table';
        
        // Create table header
        const thead = document.createElement('thead');
        thead.innerHTML = `
            <tr>
                <th>Header Name</th>
                <th>Value</th>
            </tr>
        `;
        table.appendChild(thead);
        
        // Create table body
        const tbody = document.createElement('tbody');
        headers.forEach(header => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${header.name}</td>
                <td>${header.value}</td>
            `;
            tbody.appendChild(row);
        });
        table.appendChild(tbody);
        
        headersTable.appendChild(table);
    }

    // Render technologies grid
    function renderTechGrid(technologies) {
        const techGrid = document.getElementById('tech-grid');
        techGrid.innerHTML = '';
        
        technologies.forEach(tech => {
            const techCard = document.createElement('div');
            techCard.className = 'tech-card';
            techCard.innerHTML = `
                <div class="tech-icon">
                    <i class="icon-${tech.name.toLowerCase()}"></i>
                </div>
                <div>
                    <div class="tech-name">${tech.name}</div>
                    <div class="tech-version">${tech.version}</div>
                </div>
            `;
            techGrid.appendChild(techCard);
        });
    }

    // Render timeline
    function renderTimeline(timeline) {
        const timelineEl = document.getElementById('timeline');
        timelineEl.innerHTML = '';
        
        timeline.forEach(item => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-time">${item.time}</div>
                <div class="timeline-content">${item.event}</div>
            `;
            timelineEl.appendChild(timelineItem);
        });
    }

    // Generate PDF report
    function generatePdfReport() {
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
        doc.text(`Scan of ${sampleResults.url} performed on ${new Date().toLocaleDateString()}`, 105, 28, { align: 'center' });
        
        // Add line separator
        doc.setDrawColor(0, 240, 255);
        doc.setLineWidth(0.5);
        doc.line(20, 35, 190, 35);
        
        // Add summary section
        doc.setFontSize(16);
        doc.setTextColor(0, 0, 0);
        doc.text('Scan Summary', 20, 45);
        
        // Add summary table
        doc.autoTable({
            startY: 50,
            head: [['Severity', 'Count']],
            body: [
                ['High', sampleResults.high],
                ['Medium', sampleResults.medium],
                ['Low', sampleResults.low],
                ['Informational', sampleResults.info]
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
        
        // Add vulnerabilities section
        doc.setFontSize(16);
        doc.text('Vulnerabilities', 20, doc.lastAutoTable.finalY + 15);
        
        // Prepare vulnerabilities data for table
        const vulnData = sampleResults.vulnerabilities.map(vuln => {
            return [
                vuln.title,
                vuln.severity.charAt(0).toUpperCase() + vuln.severity.slice(1),
                vuln.cvss,
                vuln.engine
            ];
        });
        
        // Add vulnerabilities table
        doc.autoTable({
            startY: doc.lastAutoTable.finalY + 20,
            head: [['Vulnerability', 'Severity', 'CVSS', 'Engine']],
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
        doc.save(`cyberscan-report-${sampleResults.url.replace(/^https?:\/\//, '')}-${new Date().toISOString().slice(0, 10)}.pdf`);
    }

    // Save scan results (placeholder for backend integration)
    function saveScanResults() {
        // In a real app, this would send data to the backend
        console.log('Saving scan results:', sampleResults);
        
        // Show success message
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.textContent = 'Scan results saved successfully!';
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.right = '20px';
        toast.style.backgroundColor = 'var(--success)';
        toast.style.color = 'var(--lighter)';
        toast.style.padding = '15px 25px';
        toast.style.borderRadius = '4px';
        toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        toast.style.zIndex = '1000';
        toast.style.animation = 'slideIn 0.3s, fadeOut 0.5s 2.5s';
        
        document.body.appendChild(toast);
        
        // Remove toast after animation
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
};

// Add custom animation for error shake
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);