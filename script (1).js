// Network Security Dashboard JavaScript

// Sample data
const alertsData = [
    {
        id: 1,
        title: "Suspicious Port Scanning Activity",
        description: "Multiple port scanning attempts detected from external IP",
        severity: "high",
        type: "Reconnaissance",
        timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
        sourceIp: "185.162.132.105",
        target: "Network Perimeter",
        status: "investigating"
    },
    {
        id: 2,
        title: "Brute Force Attack on SSH",
        description: "Multiple failed SSH login attempts detected",
        severity: "critical",
        type: "Brute Force",
        timestamp: new Date(Date.now() - 12 * 60000).toISOString(),
        sourceIp: "92.184.216.42",
        target: "SSH Server",
        status: "active"
    },
    {
        id: 3,
        title: "Malware Signature Detected",
        description: "Known malware signature identified in network traffic",
        severity: "critical",
        type: "Malware",
        timestamp: new Date(Date.now() - 25 * 60000).toISOString(),
        sourceIp: "45.76.218.92",
        target: "Workstation-12",
        status: "investigating"
    },
    {
        id: 4,
        title: "DDoS Attack Mitigated",
        description: "Large-scale DDoS attack successfully mitigated",
        severity: "medium",
        type: "DDoS",
        timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
        sourceIp: "Multiple Sources",
        target: "Web Server",
        status: "resolved"
    }
];

const incidentsData = [
    {
        time: "2 minutes ago",
        type: "Brute Force Attack",
        severity: "high",
        sourceIp: "192.168.1.100",
        target: "SSH Server",
        status: "active"
    },
    {
        time: "15 minutes ago",
        type: "Malware Detection",
        severity: "critical",
        sourceIp: "External Network",
        target: "Workstation-42",
        status: "investigating"
    },
    {
        time: "1 hour ago",
        type: "Data Exfiltration Attempt",
        severity: "critical",
        sourceIp: "Internal Network",
        target: "Database Server",
        status: "resolved"
    },
    {
        time: "3 hours ago",
        type: "Phishing Attempt",
        severity: "medium",
        sourceIp: "94.23.184.216",
        target: "Email Gateway",
        status: "resolved"
    }
];

// DOM Elements
const alertsFeed = document.getElementById('alertsFeed');
const incidentsTable = document.getElementById('incidentsTable');
const alertModal = document.getElementById('alertModal');
const alertModalBody = document.getElementById('alertModalBody');
const criticalAlerts = document.getElementById('criticalAlerts');
const blockedAttacks = document.getElementById('blockedAttacks');
const activeDevices = document.getElementById('activeDevices');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    startRealTimeUpdates();
    setupEventListeners();
});

// Initialize dashboard components
function initializeDashboard() {
    loadAlertsFeed();
    loadIncidentsTable();
    updateStatistics();
    initializeNetworkMap();
}

// Load alerts feed
function loadAlertsFeed() {
    alertsFeed.innerHTML = '';
    
    alertsData.forEach(alert => {
        const alertItem = document.createElement('div');
        alertItem.className = 'alert-item';
        alertItem.setAttribute('data-alert-id', alert.id);
        
        alertItem.innerHTML = `
            <div class="alert-severity ${alert.severity}"></div>
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-description">${alert.description}</div>
                <div class="alert-meta">
                    <span class="alert-type">${alert.type}</span>
                    <span class="alert-time">${formatTime(alert.timestamp)}</span>
                    <span class="alert-source">${alert.sourceIp}</span>
                </div>
            </div>
        `;
        
        alertItem.addEventListener('click', () => showAlertDetails(alert.id));
        alertsFeed.appendChild(alertItem);
    });
}

// Load incidents table
function loadIncidentsTable() {
    incidentsTable.innerHTML = '';
    
    incidentsData.forEach(incident => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${incident.time}</td>
            <td>${incident.type}</td>
            <td><span class="severity-badge ${incident.severity}">${incident.severity}</span></td>
            <td><code>${incident.sourceIp}</code></td>
            <td>${incident.target}</td>
            <td><span class="status-badge ${incident.status}">${incident.status}</span></td>
            <td>
                <button class="btn-outline" onclick="investigateIncident('${incident.sourceIp}')">Investigate</button>
            </td>
        `;
        
        incidentsTable.appendChild(row);
    });
}

// Update statistics
function updateStatistics() {
    const criticalCount = alertsData.filter(alert => alert.severity === 'critical').length;
    const highCount = alertsData.filter(alert => alert.severity === 'high').length;
    
    criticalAlerts.textContent = criticalCount + highCount;
    blockedAttacks.textContent = Math.floor(Math.random() * 500) + 1000; // Random for demo
    activeDevices.textContent = Math.floor(Math.random() * 20) + 30; // Random for demo
}

// Initialize network map
function initializeNetworkMap() {
    const networkNodes = document.querySelectorAll('.network-node');
    
    networkNodes.forEach(node => {
        node.addEventListener('click', function() {
            const nodeType = this.className.split(' ')[1];
            const status = this.getAttribute('data-status');
            showNodeDetails(nodeType, status, this.querySelector('.node-label').textContent);
        });
    });
    
    // Create network connections
    createNetworkConnections();
}

// Create network connections
function createNetworkConnections() {
    const connectionsContainer = document.querySelector('.network-connections');
    const nodes = document.querySelectorAll('.network-node');
    
    // Clear existing connections
    connectionsContainer.innerHTML = '';
    
    // Create connections between nodes (simplified for demo)
    nodes.forEach((node, index) => {
        if (index < nodes.length - 1) {
            const nextNode = nodes[index + 1];
            createConnection(node, nextNode, connectionsContainer);
        }
    });
}

// Create connection between two nodes
function createConnection(node1, node2, container) {
    const connection = document.createElement('div');
    connection.className = 'connection';
    
    const rect1 = node1.getBoundingClientRect();
    const rect2 = node2.getBoundingClientRect();
    
    const x1 = rect1.left + rect1.width / 2;
    const y1 = rect1.top + rect1.height / 2;
    const x2 = rect2.left + rect2.width / 2;
    const y2 = rect2.top + rect2.height / 2;
    
    const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    
    connection.style.width = length + 'px';
    connection.style.left = x1 + 'px';
    connection.style.top = y1 + 'px';
    connection.style.transform = `rotate(${angle}deg)`;
    
    // Set connection status based on node status
    const status1 = node1.getAttribute('data-status');
    const status2 = node2.getAttribute('data-status');
    
    if (status1 === 'critical' || status2 === 'critical') {
        connection.classList.add('critical');
    } else if (status1 === 'warning' || status2 === 'warning') {
        connection.classList.add('warning');
    }
    
    container.appendChild(connection);
}

// Show alert details in modal
function showAlertDetails(alertId) {
    const alert = alertsData.find(a => a.id === alertId);
    
    if (!alert) return;
    
    alertModalBody.innerHTML = `
        <div class="alert-details">
            <div class="detail-header">
                <div class="alert-title-large">${alert.title}</div>
                <div class="alert-meta-large">
                    <span class="severity-badge ${alert.severity}">${alert.severity}</span>
                    <span class="alert-type">${alert.type}</span>
                    <span class="alert-time">${formatTime(alert.timestamp)}</span>
                </div>
            </div>
            
            <div class="detail-description">
                <p>${alert.description}</p>
            </div>
            
            <div class="detail-info">
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">Source IP:</span>
                        <span class="info-value"><code>${alert.sourceIp}</code></span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Target:</span>
                        <span class="info-value">${alert.target}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Status:</span>
                        <span class="info-value status-badge ${alert.status}">${alert.status}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Confidence:</span>
                        <span class="info-value">High (95%)</span>
                    </div>
                </div>
            </div>
            
            <div class="recommended-actions">
                <h4>Recommended Actions</h4>
                <div class="actions-list">
                    <div class="action-item">
                        <i class="fas fa-ban"></i>
                        <span>Block source IP in firewall</span>
                    </div>
                    <div class="action-item">
                        <i class="fas fa-search"></i>
                        <span>Investigate related activities</span>
                    </div>
                    <div class="action-item">
                        <i class="fas fa-bell"></i>
                        <span>Notify security team</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="modal-actions">
            <button class="btn-primary" onclick="blockIp('${alert.sourceIp}')">
                <i class="fas fa-ban"></i>
                Block IP Address
            </button>
            <button class="btn-outline" onclick="createIncident(${alert.id})">
                <i class="fas fa-ticket-alt"></i>
                Create Incident
            </button>
        </div>
    `;
    
    alertModal.classList.add('active');
}

// Show node details
function showNodeDetails(nodeType, status, label) {
    alertModalBody.innerHTML = `
        <div class="node-details">
            <div class="detail-header">
                <div class="node-title-large">${label}</div>
                <div class="node-meta-large">
                    <span class="node-type">${nodeType}</span>
                    <span class="status-badge ${status}">${status}</span>
                </div>
            </div>
            
            <div class="node-info">
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">IP Address:</span>
                        <span class="info-value">192.168.1.${Math.floor(Math.random() * 100) + 1}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">MAC Address:</span>
                        <span class="info-value">00:1B:44:11:3A:B7</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Last Seen:</span>
                        <span class="info-value">${formatTime(new Date().toISOString())}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Uptime:</span>
                        <span class="info-value">${Math.floor(Math.random() * 30) + 1} days</span>
                    </div>
                </div>
            </div>
            
            <div class="node-health">
                <h4>Health Status</h4>
                <div class="health-stats">
                    <div class="health-stat">
                        <span class="stat-label">CPU Usage</span>
                        <div class="stat-bar">
                            <div class="stat-fill" style="width: ${Math.floor(Math.random() * 100)}%"></div>
                        </div>
                    </div>
                    <div class="health-stat">
                        <span class="stat-label">Memory</span>
                        <div class="stat-bar">
                            <div class="stat-fill" style="width: ${Math.floor(Math.random() * 100)}%"></div>
                        </div>
                    </div>
                    <div class="health-stat">
                        <span class="stat-label">Network</span>
                        <div class="stat-bar">
                            <div class="stat-fill" style="width: ${Math.floor(Math.random() * 100)}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="modal-actions">
            <button class="btn-primary" onclick="scanDevice('${label}')">
                <i class="fas fa-search"></i>
                Security Scan
            </button>
            <button class="btn-outline" onclick="viewDeviceLogs('${label}')">
                <i class="fas fa-file-alt"></i>
                View Logs
            </button>
        </div>
    `;
    
    alertModal.classList.add('active');
}

// Format time for display
function formatTime(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now - time;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return time.toLocaleDateString();
}

// Setup event listeners
function setupEventListeners() {
    // Close modal when clicking outside
    alertModal.addEventListener('click', (e) => {
        if (e.target === alertModal) {
            closeAlertModal();
        }
    });
    
    // Time range filter
    const threatTimeRange = document.getElementById('threatTimeRange');
    threatTimeRange.addEventListener('change', updateThreatIntelligence);
}

// Close alert modal
function closeAlertModal() {
    alertModal.classList.remove('active');
}

// Update threat intelligence
function updateThreatIntelligence() {
    // In a real application, this would fetch new data based on the selected time range
    console.log('Updating threat intelligence for time range:', threatTimeRange.value);
}

// Simulate real-time updates
function startRealTimeUpdates() {
    // Update alerts every 30 seconds
    setInterval(() => {
        simulateNewAlert();
    }, 30000);
    
    // Update statistics every 10 seconds
    setInterval(() => {
        updateLiveStatistics();
    }, 10000);
    
    // Update network map every 15 seconds
    setInterval(() => {
        updateNetworkMap();
    }, 15000);
}

// Simulate new alert for demo
function simulateNewAlert() {
    const alertTypes = ['Malware', 'DDoS', 'Phishing', 'Brute Force', 'Port Scanning'];
    const severities = ['low', 'medium', 'high', 'critical'];
    
    const newAlert = {
        id: alertsData.length + 1,
        title: `New ${alertTypes[Math.floor(Math.random() * alertTypes.length)]} Alert`,
        description: 'Automated threat detection system identified new malicious activity.',
        severity: severities[Math.floor(Math.random() * severities.length)],
        type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
        timestamp: new Date().toISOString(),
        sourceIp: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        target: 'Network',
        status: 'investigating'
    };
    
    alertsData.unshift(newAlert);
    
    // Add to feed
    const alertItem = document.createElement('div');
    alertItem.className = 'alert-item';
    alertItem.setAttribute('data-alert-id', newAlert.id);
    
    alertItem.innerHTML = `
        <div class="alert-severity ${newAlert.severity}"></div>
        <div class="alert-content">
            <div class="alert-title">${newAlert.title}</div>
            <div class="alert-description">${newAlert.description}</div>
            <div class="alert-meta">
                <span class="alert-type">${newAlert.type}</span>
                <span class="alert-time">Just now</span>
                <span class="alert-source">${newAlert.sourceIp}</span>
            </div>
        </div>
    `;
    
    alertItem.addEventListener('click', () => showAlertDetails(newAlert.id));
    alertsFeed.insertBefore(alertItem, alertsFeed.firstChild);
    
    // Keep only last 10 items
    if (alertsFeed.children.length > 10) {
        alertsFeed.removeChild(alertsFeed.lastChild);
    }
    
    // Show notification
    showNotification(`New ${newAlert.severity} severity alert detected`);
    
    // Update statistics
    updateStatistics();
}

// Update live statistics
function updateLiveStatistics() {
    // Simulate real-time data updates
    const blocked = parseInt(blockedAttacks.textContent) + Math.floor(Math.random() * 5);
    blockedAttacks.textContent = blocked;
    
    // Update alert count
    const alertCount = document.querySelector('.alert-count');
    const newCount = Math.min(99, parseInt(alertCount.textContent) + 1);
    alertCount.textContent = newCount;
}

// Update network map
function updateNetworkMap() {
    const nodes = document.querySelectorAll('.network-node');
    nodes.forEach(node => {
        // Randomly change status for demo
        if (Math.random() > 0.8) {
            const statuses = ['secure', 'warning', 'critical'];
            const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
            node.setAttribute('data-status', newStatus);
            
            // Update connection colors
            createNetworkConnections();
        }
    });
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--danger);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Action functions
function investigateIncident(ip) {
    alert(`Initiating investigation for IP: ${ip}\n\nForensic analysis started. Security team notified.`);
}

function blockIp(ip) {
    alert(`IP address ${ip} has been added to firewall block list.\n\nAll traffic from this IP will be denied.`);
    closeAlertModal();
}

function createIncident(alertId) {
    alert(`Incident created for alert #${alertId}\n\nIncident management system notified.`);
    closeAlertModal();
}

function scanDevice(device) {
    alert(`Initiating security scan for ${device}\n\nVulnerability assessment in progress...`);
    closeAlertModal();
}

function viewDeviceLogs(device) {
    alert(`Opening security logs for ${device}\n\nLog analysis interface loading...`);
    closeAlertModal();
}

function refreshNetworkMap() {
    alert('Refreshing network map data...');
    createNetworkConnections();
}

function exportNetworkData() {
    alert('Exporting network security data...\n\nData export initiated successfully.');
}

function viewAllIncidents() {
    alert('Opening full incidents dashboard...');
}

function addFirewallRule() {
    alert('Opening firewall rule creation interface...');
}

function updateThreatIntelligence() {
    // This would update the threat intelligence data
    console.log('Threat intelligence updated');
}

// Add CSS for animations and additional styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .alert-details, .node-details {
        line-height: 1.8;
    }
    
    .detail-header {
        margin-bottom: 1.5rem;
    }
    
    .alert-title-large, .node-title-large {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--light);
        margin-bottom: 0.5rem;
    }
    
    .alert-meta-large, .node-meta-large {
        display: flex;
        gap: 1rem;
        align-items: center;
        flex-wrap: wrap;
    }
    
    .detail-description {
        background: var(--dark);
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1.5rem;
        border-left: 4px solid var(--primary);
    }
    
    .info-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        margin-bottom: 1.5rem;
    }
    
    .info-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem;
        background: var(--dark);
        border-radius: 6px;
    }
    
    .info-label {
        color: var(--gray);
        font-weight: 500;
    }
    
    .info-value {
        color: var(--light);
        font-weight: 600;
    }
    
    .recommended-actions, .node-health {
        margin-bottom: 1.5rem;
    }
    
    .recommended-actions h4, .node-health h4 {
        color: var(--light);
        margin-bottom: 1rem;
        font-size: 1.1rem;
    }
    
    .actions-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .action-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: var(--dark);
        border-radius: 8px;
        border: 1px solid var(--border);
    }
    
    .action-item i {
        color: var(--primary);
        width: 20px;
    }
    
    .health-stats {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .health-stat {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .stat-label {
        min-width: 80px;
        color: var(--gray);
        font-size: 0.875rem;
    }
    
    .stat-bar {
        flex: 1;
        height: 6px;
        background: var(--dark);
        border-radius: 3px;
        overflow: hidden;
    }
    
    .stat-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--primary), var(--primary-dark));
        border-radius: 3px;
        transition: width 0.5s ease;
    }
    
    .modal-actions {
        display: flex;
        gap: 1rem;
        margin-top: 2rem;
        padding-top: 1.5rem;
        border-top: 1px solid var(--border);
    }
    
    .modal-actions .btn-primary,
    .modal-actions .btn-outline {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
    }
`;
document.head.appendChild(style);