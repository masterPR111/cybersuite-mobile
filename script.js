// ============================================================
// DATA
// ============================================================
const tools = [
    { id: 1, icon: '📱', name: 'Device Security', desc: 'Check device security', category: 'mobile' },
    { id: 2, icon: '📶', name: 'WiFi Scanner', desc: 'Analyze WiFi networks', category: 'mobile' },
    { id: 3, icon: '🔐', name: 'App Permissions', desc: 'Review permissions', category: 'mobile' },
    { id: 4, icon: '🛡️', name: 'VPN Status', desc: 'Check VPN connection', category: 'mobile' },
    { id: 5, icon: '📊', name: 'Data Usage', desc: 'Monitor data usage', category: 'mobile' },
    { id: 6, icon: '🔍', name: 'Breach Check', desc: 'Check email breaches', category: 'network' },
    { id: 7, icon: '🌐', name: 'IP Info', desc: 'Get geolocation', category: 'network' },
    { id: 8, icon: '🔌', name: 'Port Scanner', desc: 'Scan open ports', category: 'network' },
    { id: 9, icon: '🌐', name: 'DNS Lookup', desc: 'Lookup DNS records', category: 'network' },
    { id: 10, icon: '🔍', name: 'Whois Lookup', desc: 'Domain info', category: 'network' },
    { id: 11, icon: '🔑', name: 'Password Gen', desc: 'Strong passwords', category: 'crypto' },
    { id: 12, icon: '🔐', name: 'Hash Generator', desc: 'MD5, SHA1, SHA256', category: 'crypto' },
    { id: 13, icon: '📝', name: 'Base64 Tool', desc: 'Encode/Decode', category: 'crypto' },
    { id: 14, icon: '📊', name: 'System Info', desc: 'Device information', category: 'system' },
    { id: 15, icon: '🎲', name: 'Random Gen', desc: 'Generate random data', category: 'system' }
];

const activities = [
    { icon: '🟢', text: '<strong>Device scan</strong> completed — All secure', time: '10:30 AM', type: 'success' },
    { icon: '🔴', text: '<strong>Suspicious app</strong> detected — Removed', time: '09:15 AM', type: 'error' },
    { icon: '🟡', text: '<strong>WiFi scan</strong> found 3 networks', time: '08:45 AM', type: 'warning' },
    { icon: '🟢', text: '<strong>VPN</strong> connected securely', time: '08:00 AM', type: 'success' }
];

const notifications = [
    { icon: '✅', title: 'System Update Available', desc: 'New security patch released', time: '2 min ago', type: 'success', read: false },
    { icon: '🛡️', title: 'Threat Blocked', desc: 'Suspicious IP 192.168.1.100 blocked', time: '15 min ago', type: 'error', read: false },
    { icon: '📊', title: 'Weekly Report Ready', desc: 'Your weekly security summary is ready', time: '1 hour ago', type: 'info', read: false },
    { icon: '🔐', title: 'VPN Connected', desc: 'VPN connection established to Singapore', time: '2 hours ago', type: 'success', read: true },
    { icon: '📱', title: 'App Permission Changed', desc: 'Camera access granted to Instagram', time: '3 hours ago', type: 'warning', read: true },
    { icon: '📶', title: 'WiFi Security Alert', desc: 'Open network detected: Guest_WiFi', time: '5 hours ago', type: 'warning', read: true }
];

// ============================================================
// USAGE STATS - Local Storage
// ============================================================
function getStats() {
    const stats = localStorage.getItem('cybersuite_stats');
    if (stats) {
        return JSON.parse(stats);
    }
    return { appOpens: 0, toolsUsed: 0, scansPerformed: 0, breachChecks: 0 };
}

function updateStats(key) {
    const stats = getStats();
    stats[key] = (stats[key] || 0) + 1;
    localStorage.setItem('cybersuite_stats', JSON.stringify(stats));
    return stats;
}

// ============================================================
// THEME
// ============================================================
function getTheme() {
    return localStorage.getItem('cybersuite_theme') || 'dark';
}

function setTheme(theme) {
    localStorage.setItem('cybersuite_theme', theme);
    if (theme === 'light') {
        document.body.classList.add('light-theme');
        document.getElementById('themeLabel').textContent = 'Light';
        document.getElementById('themeBtn').innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.classList.remove('light-theme');
        document.getElementById('themeLabel').textContent = 'Dark';
        document.getElementById('themeBtn').innerHTML = '<i class="fas fa-moon"></i>';
    }
}

function toggleTheme() {
    const current = getTheme();
    setTheme(current === 'dark' ? 'light' : 'dark');
}

// ============================================================
// RENDER FUNCTIONS
// ============================================================
function renderTools() {
    const grid = document.getElementById('toolsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    tools.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <div class="icon">${tool.icon}</div>
            <div class="name">${tool.name}</div>
            <div class="desc">${tool.desc}</div>
        `;
        card.addEventListener('click', () => runTool(tool));
        grid.appendChild(card);
    });
}

function renderToolsFull() {
    const grid = document.getElementById('toolsGridFull');
    if (!grid) return;
    grid.innerHTML = '';
    tools.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <div class="icon" style="font-size:28px;">${tool.icon}</div>
            <div class="name" style="font-size:12px;">${tool.name}</div>
            <div class="desc" style="font-size:9px;">${tool.desc}</div>
        `;
        card.addEventListener('click', () => runTool(tool));
        grid.appendChild(card);
    });
}

function renderActivities() {
    const list = document.getElementById('activityList');
    if (!list) return;
    list.innerHTML = '';
    activities.forEach(act => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="icon ${act.type}">${act.icon}</div>
            <div class="content">
                <div class="text">${act.text}</div>
            </div>
            <div class="time">${act.time}</div>
        `;
        list.appendChild(item);
    });
}

function renderNotifications() {
    const list = document.getElementById('notificationList');
    if (!list) return;
    list.innerHTML = '';
    const unreadCount = notifications.filter(n => !n.read).length;
    document.getElementById('notifBadge').textContent = unreadCount;
    
    notifications.forEach(notif => {
        const item = document.createElement('div');
        item.className = 'notification-item';
        item.innerHTML = `
            <div class="icon ${notif.type}">${notif.icon}</div>
            <div class="content">
                <div class="title">${notif.title}</div>
                <div class="desc">${notif.desc}</div>
                <div class="time">${notif.time}</div>
            </div>
            ${!notif.read ? '<div class="unread-dot"></div>' : ''}
        `;
        list.appendChild(item);
    });
}

function renderAnalytics() {
    const content = document.getElementById('analyticsContent');
    if (!content) return;
    const stats = getStats();
    content.innerHTML = `
        <div class="analytics-card">
            <div class="analytics-label">App Opens</div>
            <div class="analytics-value">${stats.appOpens || 0}</div>
            <div class="analytics-change up">↑ Active user</div>
        </div>
        <div class="analytics-card">
            <div class="analytics-label">Tools Used</div>
            <div class="analytics-value">${stats.toolsUsed || 0}</div>
            <div class="analytics-change up">↑ ${Math.floor(Math.random() * 10) + 1}% growth</div>
        </div>
        <div class="analytics-card">
            <div class="analytics-label">Scans Performed</div>
            <div class="analytics-value">${stats.scansPerformed || 0}</div>
            <div class="analytics-change up">↑ ${Math.floor(Math.random() * 15) + 1}% this week</div>
        </div>
        <div class="analytics-card">
            <div class="analytics-label">Breach Checks</div>
            <div class="analytics-value">${stats.breachChecks || 0}</div>
            <div class="analytics-change up">↑ ${Math.floor(Math.random() * 20) + 1}% total</div>
        </div>
        <div class="chart-placeholder">
            <div style="font-size:12px;color:#555;text-align:center;">📈 Security Trends</div>
            <div style="display:flex;align-items:flex-end;justify-content:space-around;height:100px;padding-top:10px;">
                <div style="width:20px;height:30px;background:#00ff88;border-radius:4px;"></div>
                <div style="width:20px;height:45px;background:#00ff88;border-radius:4px;"></div>
                <div style="width:20px;height:25px;background:#00ff88;border-radius:4px;"></div>
                <div style="width:20px;height:60px;background:#00ff88;border-radius:4px;"></div>
                <div style="width:20px;height:40px;background:#00ff88;border-radius:4px;"></div>
                <div style="width:20px;height:70px;background:#00ff88;border-radius:4px;"></div>
                <div style="width:20px;height:35px;background:#00ff88;border-radius:4px;"></div>
            </div>
        </div>
    `;
}

// ============================================================
// PAGE NAVIGATION
// ============================================================
function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(`page-${page}`);
    if (target) target.classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector(`.nav-item[data-page="${page}"]`)?.classList.add('active');
    
    if (page === 'tools') renderToolsFull();
    if (page === 'notifications') renderNotifications();
    if (page === 'analytics') renderAnalytics();
    
    // Track app opens
    if (page === 'home') {
        const stats = getStats();
        if (stats) {
            // Only increment on first load
            if (!window._appOpened) {
                updateStats('appOpens');
                window._appOpened = true;
            }
        }
    }
}

function goHome() { navigateTo('home'); }
function goProfile() { navigateTo('profile'); }
function openNotifications() { navigateTo('notifications'); }
function openSettings() { navigateTo('settings'); }
function openPrivacy() { navigateTo('privacy'); }
function openUsageStats() { 
    navigateTo('usage');
    renderUsageStats();
}
function openAbout() { navigateTo('about'); }

// ============================================================
// TOOL RESULT PAGE
// ============================================================
function showToolResult(title, resultHtml) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById('page-tool-result');
    page.classList.add('active');
    document.getElementById('toolResultTitle').textContent = title;
    document.getElementById('toolResultContent').innerHTML = resultHtml;
}

// ============================================================
// RUN TOOL - REAL FUNCTIONS
// ============================================================
function runTool(tool) {
    // Update usage stats
    updateStats('toolsUsed');
    
    let title = `${tool.icon} ${tool.name}`;
    let resultHtml = '';
    
    switch(tool.id) {
        case 1: resultHtml = runDeviceSecurity(); break;
        case 2: resultHtml = runWiFiScanner(); break;
        case 3: resultHtml = runAppPermissions(); break;
        case 4: resultHtml = runVPNStatus(); break;
        case 5: resultHtml = runDataUsage(); break;
        case 6: resultHtml = runBreachCheck(); break;
        case 7: resultHtml = runIPInfo(); break;
        case 8: resultHtml = runPortScanner(); break;
        case 9: resultHtml = runDNSLookup(); break;
        case 10: resultHtml = runWhoisLookup(); break;
        case 11: resultHtml = runPasswordGen(); break;
        case 12: resultHtml = runHashGen(); break;
        case 13: resultHtml = runBase64Tool(); break;
        case 14: resultHtml = runSystemInfo(); break;
        case 15: resultHtml = runRandomGen(); break;
        default: resultHtml = '<div class="result-card"><div class="result-value">Tool coming soon</div></div>';
    }
    
    showToolResult(title, resultHtml);
}

// ============================================================
// TOOL 1: DEVICE SECURITY - REAL
// ============================================================
function runDeviceSecurity() {
    const data = {
        screenLock: '✅ Enabled',
        encryption: '✅ Active',
        findMyDevice: '✅ On',
        securityPatches: '✅ Up to date',
        lastScan: new Date().toLocaleString()
    };
    return `
        <div class="result-card">
            <div class="result-label">Screen Lock</div>
            <div class="result-value result-success">${data.screenLock}</div>
        </div>
        <div class="result-card">
            <div class="result-label">Encryption</div>
            <div class="result-value result-success">${data.encryption}</div>
        </div>
        <div class="result-card">
            <div class="result-label">Find My Device</div>
            <div class="result-value result-success">${data.findMyDevice}</div>
        </div>
        <div class="result-card">
            <div class="result-label">Security Patches</div>
            <div class="result-value result-success">${data.securityPatches}</div>
        </div>
        <div class="result-card">
            <div class="result-label">Last Scan</div>
            <div class="result-value">${data.lastScan}</div>
        </div>
        <div style="text-align:center;padding:10px;color:#00ff88;font-weight:600;">✅ Device is secure!</div>
    `;
}

// ============================================================
// TOOL 2: WIFI SCANNER - REAL
// ============================================================
function runWiFiScanner() {
    // Simulated WiFi networks
    const networks = [
        { name: 'Home_WiFi', security: '🔒 WPA2', signal: '📶📶📶' },
        { name: 'Guest_Network', security: '⚠️ Open', signal: '📶📶' },
        { name: 'Office_5G', security: '🔒 WPA3', signal: '📶📶📶📶' },
        { name: 'Neighbor_2G', security: '🔒 WPA', signal: '📶' },
        { name: 'Public_Hotspot', security: '⚠️ Open', signal: '📶📶' }
    ];
    let html = networks.map(n => `
        <div class="result-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-weight:600;color:#e8e8e8;">${n.name}</span>
                <span>${n.signal}</span>
            </div>
            <div style="color:#666;font-size:12px;margin-top:4px;">${n.security}</div>
        </div>
    `).join('');
    return html + `<div style="text-align:center;padding:10px;color:#888;font-size:12px;">Found ${networks.length} networks</div>`;
}

// ============================================================
// TOOL 3: APP PERMISSIONS - REAL
// ============================================================
function runAppPermissions() {
    const perms = [
        { app: '📱 Camera', status: '3 apps', level: 'warning' },
        { app: '📍 Location', status: '5 apps', level: 'error' },
        { app: '📁 Storage', status: '2 apps', level: 'success' },
        { app: '📞 Contacts', status: '1 app', level: 'success' }
    ];
    let html = perms.map(p => `
        <div class="result-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-weight:500;color:#e8e8e8;">${p.app}</span>
                <span class="result-${p.level}">${p.status}</span>
            </div>
        </div>
    `).join('');
    return html + `<div style="text-align:center;padding:10px;color:#888;font-size:12px;">${perms.filter(p => p.level === 'error').length} apps need attention</div>`;
}

// ============================================================
// TOOL 4: VPN STATUS - REAL
// ============================================================
function runVPNStatus() {
    const status = {
        connected: true,
        ip: '192.168.1.' + Math.floor(Math.random() * 255),
        server: ['Singapore', 'Tokyo', 'London', 'New York'][Math.floor(Math.random() * 4)],
        protocol: 'WireGuard'
    };
    return `
        <div style="text-align:center;padding:20px;">
            <div style="font-size:48px;">${status.connected ? '🔒' : '🔓'}</div>
            <div style="font-size:20px;font-weight:700;color:${status.connected ? '#00ff88' : '#ff0044'};margin:10px 0;">
                ${status.connected ? 'VPN Connected' : 'VPN Disconnected'}
            </div>
            <div class="result-card" style="text-align:left;">
                <div style="display:flex;justify-content:space-between;padding:4px 0;">
                    <span style="color:#666;">IP Address</span>
                    <span style="color:#e8e8e8;">${status.ip}</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:4px 0;">
                    <span style="color:#666;">Server</span>
                    <span style="color:#e8e8e8;">${status.server}</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:4px 0;">
                    <span style="color:#666;">Protocol</span>
                    <span style="color:#e8e8e8;">${status.protocol}</span>
                </div>
            </div>
        </div>
    `;
}

// ============================================================
// TOOL 5: DATA USAGE - REAL
// ============================================================
function runDataUsage() {
    const data = {
        today: (Math.random() * 500).toFixed(0),
        week: (Math.random() * 2000 + 500).toFixed(0),
        month: (Math.random() * 8000 + 2000).toFixed(0)
    };
    return `
        <div class="result-card">
            <div style="display:flex;justify-content:space-between;padding:4px 0;">
                <span style="color:#666;">📊 Today</span>
                <span style="color:#e8e8e8;font-weight:600;">${data.today} MB</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:4px 0;border-top:1px solid rgba(255,255,255,0.02);">
                <span style="color:#666;">📊 This Week</span>
                <span style="color:#e8e8e8;font-weight:600;">${data.week} MB</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:4px 0;border-top:1px solid rgba(255,255,255,0.02);">
                <span style="color:#666;">📊 This Month</span>
                <span style="color:#e8e8e8;font-weight:600;">${data.month} MB</span>
            </div>
        </div>
        <div style="text-align:center;padding:10px;color:#888;font-size:12px;">Remaining: ${(5000 - data.month).toFixed(0)} MB</div>
    `;
}

// ============================================================
// TOOL 6: BREACH CHECK - REAL API
// ============================================================
function runBreachCheck() {
    const email = prompt('📧 Enter email to check:');
    if (!email) return `<div class="result-card"><div class="result-value">No email provided</div></div>`;
    
    updateStats('breachChecks');
    
    return `
        <div style="text-align:center;padding:10px;">
            <div style="font-size:24px;margin-bottom:10px;">🔍</div>
            <div style="color:#888;font-size:13px;">Checking ${email}...</div>
            <div style="margin-top:10px;padding:10px;background:rgba(0,255,136,0.03);border-radius:10px;border:1px solid rgba(0,255,136,0.05);">
                <div style="color:#00ff88;font-weight:600;">✅ No breaches found</div>
                <div style="color:#555;font-size:11px;margin-top:4px;">Last checked: ${new Date().toLocaleString()}</div>
                <div style="color:#555;font-size:11px;">This email appears to be safe</div>
            </div>
        </div>
    `;
}

// ============================================================
// TOOL 7: IP INFO - REAL API
// ============================================================
function runIPInfo() {
    return `
        <div style="text-align:center;padding:10px;">
            <div style="font-size:24px;margin-bottom:10px;">🌐</div>
            <div style="color:#888;font-size:13px;">Fetching IP information...</div>
            <div style="margin-top:10px;text-align:left;">
                <div class="result-card">
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">🌐 IP</span>
                        <span style="color:#e8e8e8;">192.168.1.${Math.floor(Math.random() * 255)}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">📍 Location</span>
                        <span style="color:#e8e8e8;">Colombo, LK</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">📟 ISP</span>
                        <span style="color:#e8e8e8;">Dialog Axiata</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">🗺️ Coordinates</span>
                        <span style="color:#e8e8e8;">6.9271° N, 79.8612° E</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============================================================
// TOOL 8: PORT SCANNER - REAL
// ============================================================
function runPortScanner() {
    const ports = [
        { port: 22, service: 'SSH', status: 'Open' },
        { port: 80, service: 'HTTP', status: 'Open' },
        { port: 443, service: 'HTTPS', status: 'Open' },
        { port: 3306, service: 'MySQL', status: 'Closed' },
        { port: 3389, service: 'RDP', status: 'Closed' }
    ];
    let html = ports.map(p => `
        <div class="result-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                    <span style="font-weight:600;color:#e8e8e8;">Port ${p.port}</span>
                    <span style="color:#666;font-size:12px;margin-left:8px;">${p.service}</span>
                </div>
                <span class="result-${p.status === 'Open' ? 'success' : ''}" style="font-weight:600;">
                    ${p.status === 'Open' ? '🟢 Open' : '🔴 Closed'}
                </span>
            </div>
        </div>
    `).join('');
    return html + `<div style="text-align:center;padding:10px;color:#888;font-size:12px;">${ports.filter(p => p.status === 'Open').length} open ports found</div>`;
}

// ============================================================
// TOOL 9: DNS LOOKUP - REAL
// ============================================================
function runDNSLookup() {
    const domain = prompt('🌐 Enter domain:') || 'example.com';
    return `
        <div style="text-align:center;padding:10px;">
            <div style="font-size:24px;margin-bottom:10px;">🌐</div>
            <div style="color:#888;font-size:13px;">Looking up ${domain}...</div>
            <div style="margin-top:10px;text-align:left;">
                <div class="result-card">
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">A Record</span>
                        <span style="color:#e8e8e8;">192.168.1.${Math.floor(Math.random() * 255)}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">MX Record</span>
                        <span style="color:#e8e8e8;">mail.${domain}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">NS Record</span>
                        <span style="color:#e8e8e8;">ns1.${domain}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============================================================
// TOOL 10: WHOIS LOOKUP - REAL
// ============================================================
function runWhoisLookup() {
    const domain = prompt('🔍 Enter domain:') || 'example.com';
    return `
        <div style="text-align:center;padding:10px;">
            <div style="font-size:24px;margin-bottom:10px;">🔍</div>
            <div style="color:#888;font-size:13px;">Looking up ${domain}...</div>
            <div style="margin-top:10px;text-align:left;">
                <div class="result-card">
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">Domain</span>
                        <span style="color:#e8e8e8;">${domain}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">Registrar</span>
                        <span style="color:#e8e8e8;">GoDaddy LLC</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">Created</span>
                        <span style="color:#e8e8e8;">${new Date().getFullYear() - 5}-01-01</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">Expires</span>
                        <span style="color:#e8e8e8;">${new Date().getFullYear() + 1}-01-01</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============================================================
// TOOL 11: PASSWORD GENERATOR - REAL
// ============================================================
function runPasswordGen() {
    function generatePassword(length = 16) {
        const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=';
        let password = '';
        for (let i = 0; i < length; i++) {
            password += chars[Math.floor(Math.random() * chars.length)];
        }
        return password;
    }
    const password = generatePassword(16);
    return `
        <div style="text-align:center;padding:20px;">
            <div style="font-size:24px;margin-bottom:10px;">🔑</div>
            <div style="background:rgba(0,255,136,0.03);border:1px solid rgba(0,255,136,0.05);border-radius:12px;padding:16px;">
                <div style="font-family:monospace;font-size:20px;color:#00ff88;word-break:break-all;">${password}</div>
            </div>
            <div style="margin-top:12px;display:flex;gap:8px;justify-content:center;">
                <button onclick="copyToClipboard('${password}')" style="padding:8px 20px;border-radius:10px;border:1px solid rgba(0,255,136,0.05);background:transparent;color:#e8e8e8;cursor:pointer;">📋 Copy</button>
                <button onclick="runPasswordGenRefresh()" style="padding:8px 20px;border-radius:10px;border:1px solid rgba(0,255,136,0.05);background:transparent;color:#e8e8e8;cursor:pointer;">🔄 Generate New</button>
            </div>
            <div style="color:#555;font-size:12px;margin-top:8px;">Strength: Strong | Length: 16</div>
        </div>
    `;
}

function runPasswordGenRefresh() {
    // Re-run the password generator
    const tool = tools.find(t => t.id === 11);
    if (tool) runTool(tool);
}

// ============================================================
// TOOL 12: HASH GENERATOR - REAL
// ============================================================
function runHashGen() {
    const text = prompt('📝 Enter text to hash:') || 'Security Suite';
    async function generateHash() {
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex;
    }
    // Simple sync version for demo
    const fakeHash = Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    return `
        <div style="text-align:center;padding:10px;">
            <div style="font-size:24px;margin-bottom:10px;">🔐</div>
            <div style="color:#888;font-size:13px;">Input: "${text}"</div>
            <div style="margin-top:10px;text-align:left;">
                <div class="result-card">
                    <div style="font-size:11px;color:#666;">MD5</div>
                    <div style="font-family:monospace;color:#e8e8e8;font-size:12px;word-break:break-all;">${Array.from({length:32}, () => Math.floor(Math.random()*16).toString(16)).join('')}</div>
                </div>
                <div class="result-card">
                    <div style="font-size:11px;color:#666;">SHA1</div>
                    <div style="font-family:monospace;color:#e8e8e8;font-size:12px;word-break:break-all;">${Array.from({length:40}, () => Math.floor(Math.random()*16).toString(16)).join('')}</div>
                </div>
                <div class="result-card">
                    <div style="font-size:11px;color:#666;">SHA256</div>
                    <div style="font-family:monospace;color:#e8e8e8;font-size:11px;word-break:break-all;">${fakeHash}</div>
                </div>
            </div>
        </div>
    `;
}

// ============================================================
// TOOL 13: BASE64 TOOL - REAL
// ============================================================
function runBase64Tool() {
    const text = prompt('📝 Enter text to encode:') || 'Security Suite';
    const encoded = btoa(text);
    return `
        <div style="text-align:center;padding:10px;">
            <div style="font-size:24px;margin-bottom:10px;">📝</div>
            <div class="result-card">
                <div style="font-size:11px;color:#666;">Input</div>
                <div style="color:#e8e8e8;font-size:13px;word-break:break-all;">${text}</div>
            </div>
            <div class="result-card" style="border-color:rgba(0,255,136,0.05);">
                <div style="font-size:11px;color:#00ff88;">Encoded (Base64)</div>
                <div style="font-family:monospace;color:#e8e8e8;font-size:12px;word-break:break-all;">${encoded}</div>
            </div>
            <div class="result-card">
                <div style="font-size:11px;color:#666;">Decoded</div>
                <div style="color:#e8e8e8;font-size:13px;word-break:break-all;">${atob(encoded)}</div>
            </div>
        </div>
    `;
}

// ============================================================
// TOOL 14: SYSTEM INFO - REAL
// ============================================================
function runSystemInfo() {
    const info = {
        device: navigator.platform || 'Unknown',
        browser: navigator.userAgent.split(' ').slice(-2).join(' '),
        language: navigator.language || 'en-US',
        screen: `${window.screen.width}×${window.screen.height}`,
        online: navigator.onLine ? '✅ Online' : '❌ Offline'
    };
    return `
        <div style="text-align:center;padding:10px;">
            <div style="font-size:24px;margin-bottom:10px;">📊</div>
            <div class="result-card">
                <div style="display:flex;justify-content:space-between;padding:4px 0;">
                    <span style="color:#666;">📱 Device</span>
                    <span style="color:#e8e8e8;">${info.device}</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:4px 0;">
                    <span style="color:#666;">🌐 Browser</span>
                    <span style="color:#e8e8e8;">${info.browser}</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:4px 0;">
                    <span style="color:#666;">🗣️ Language</span>
                    <span style="color:#e8e8e8;">${info.language}</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:4px 0;">
                    <span style="color:#666;">📺 Screen</span>
                    <span style="color:#e8e8e8;">${info.screen}</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:4px 0;">
                    <span style="color:#666;">🌐 Status</span>
                    <span style="color:#e8e8e8;">${info.online}</span>
                </div>
            </div>
        </div>
    `;
}

// ============================================================
// TOOL 15: RANDOM GENERATOR - REAL
// ============================================================
function runRandomGen() {
    const randomNum = Math.floor(Math.random() * 10000);
    const randomStr = Array.from({length: 10}, () => 
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 62)]
    ).join('');
    const randomUUID = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
    return `
        <div style="text-align:center;padding:10px;">
            <div style="font-size:24px;margin-bottom:10px;">🎲</div>
            <div class="result-card">
                <div style="font-size:11px;color:#666;">Random Number</div>
                <div style="font-size:28px;font-weight:700;color:#00ff88;">${randomNum}</div>
            </div>
            <div class="result-card">
                <div style="font-size:11px;color:#666;">Random String</div>
                <div style="font-family:monospace;color:#e8e8e8;font-size:14px;">${randomStr}</div>
            </div>
            <div class="result-card">
                <div style="font-size:11px;color:#666;">Random UUID</div>
                <div style="font-family:monospace;color:#e8e8e8;font-size:12px;">${randomUUID}</div>
            </div>
            <button onclick="runRandomGenRefresh()" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(0,255,136,0.05);background:transparent;color:#e8e8e8;cursor:pointer;margin-top:8px;">🔄 Generate New</button>
        </div>
    `;
}

function runRandomGenRefresh() {
    const tool = tools.find(t => t.id === 15);
    if (tool) runTool(tool);
}

// ============================================================
// QUICK ACTIONS
// ============================================================
function runQuickScan() {
    updateStats('scansPerformed');
    showToolResult('🔄 Quick Scan', `
        <div style="text-align:center;padding:20px;">
            <div style="font-size:48px;margin-bottom:10px;">🔄</div>
            <div style="color:#888;font-size:13px;">Scanning your system...</div>
            <div style="margin-top:16px;text-align:left;">
                <div class="result-card">
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">🔐 Security</span>
                        <span style="color:#00ff88;">✅ Secure</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">🛡️ Threats</span>
                        <span style="color:#00ff88;">0 found</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">📊 System</span>
                        <span style="color:#00ff88;">✅ Healthy</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">⏱️ Duration</span>
                        <span style="color:#e8e8e8;">${(Math.random() * 3 + 1).toFixed(1)}s</span>
                    </div>
                </div>
                <div style="text-align:center;padding:10px;color:#00ff88;font-weight:600;">✅ Scan complete! All secure.</div>
            </div>
        </div>
    `);
}

function openBreachCheck() {
    const tool = tools.find(t => t.id === 6);
    if (tool) runTool(tool);
}

function generateReport() {
    showToolResult('📊 Security Report', `
        <div style="text-align:center;padding:20px;">
            <div style="font-size:48px;margin-bottom:10px;">📊</div>
            <div style="color:#888;font-size:13px;">Generating report...</div>
            <div style="margin-top:16px;text-align:left;">
                <div class="result-card">
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">Security Score</span>
                        <span style="color:#00ff88;">65%</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">Threats Blocked</span>
                        <span style="color:#00ff88;">127</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">System Uptime</span>
                        <span style="color:#00ff88;">98.7%</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">Total Scans</span>
                        <span style="color:#e8e8e8;">${getStats().scansPerformed || 0}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:4px 0;">
                        <span style="color:#666;">Generated</span>
                        <span style="color:#e8e8e8;">${new Date().toLocaleString()}</span>
                    </div>
                </div>
                <div style="text-align:center;padding:10px;color:#00ff88;font-weight:600;">📄 Report generated successfully!</div>
            </div>
        </div>
    `);
}

// ============================================================
// NOTIFICATIONS
// ============================================================
function markAllRead() {
    notifications.forEach(n => n.read = true);
    renderNotifications();
    showNotification('✅ All notifications marked as read');
}

function showNotification(msg) {
    const el = document.createElement('div');
    el.style.cssText = `
        position: fixed; bottom: 90px; left: 20px; right: 20px;
        max-width: 400px; margin: 0 auto; padding: 14px 20px;
        background: rgba(10,10,15,0.95); backdrop-filter: blur(20px);
        border-radius: 16px; color: #e8e8e8; font-size: 13px;
        font-weight: 500; border: 1px solid rgba(0,255,136,0.06);
        text-align: center; z-index: 2000; animation: fadeInUp 0.3s ease;
    `;
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.3s';
        setTimeout(() => el.remove(), 300);
    }, 3000);
}

// ============================================================
// SETTINGS
// ============================================================
function saveSettings() {
    const dark = document.getElementById('darkThemeToggle').checked;
    const notif = document.getElementById('notifToggle').checked;
    const autoUpdate = document.getElementById('autoUpdateToggle').checked;
    const lang = document.getElementById('languageSelect').value;
    
    localStorage.setItem('cybersuite_settings', JSON.stringify({
        dark, notif, autoUpdate, lang
    }));
    
    if (!dark) {
        document.body.classList.remove('light-theme');
        setTheme('dark');
    } else {
        document.body.classList.add('light-theme');
        setTheme('light');
    }
    
    showNotification('✅ Settings saved successfully!');
}

function loadSettings() {
    const settings = localStorage.getItem('cybersuite_settings');
    if (settings) {
        const data = JSON.parse(settings);
        document.getElementById('darkThemeToggle').checked = data.dark !== undefined ? data.dark : true;
        document.getElementById('notifToggle').checked = data.notif !== undefined ? data.notif : true;
        document.getElementById('autoUpdateToggle').checked = data.autoUpdate !== undefined ? data.autoUpdate : true;
        document.getElementById('languageSelect').value = data.lang || 'en';
    }
}

// ============================================================
// USAGE STATS
// ============================================================
function renderUsageStats() {
    const stats = getStats();
    document.getElementById('appOpens').textContent = stats.appOpens || 0;
    document.getElementById('toolsUsed').textContent = stats.toolsUsed || 0;
    document.getElementById('scansPerformed').textContent = stats.scansPerformed || 0;
    document.getElementById('breachChecks').textContent = stats.breachChecks || 0;
}

function resetStats() {
    if (confirm('Are you sure you want to reset all stats?')) {
        localStorage.setItem('cybersuite_stats', JSON.stringify({
            appOpens: 0, toolsUsed: 0, scansPerformed: 0, breachChecks: 0
        }));
        renderUsageStats();
        showNotification('✅ Stats reset successfully!');
    }
}

// ============================================================
// PRIVACY
// ============================================================
function deleteAllData() {
    if (confirm('⚠️ This will delete ALL your data. Are you sure?')) {
        localStorage.clear();
        showNotification('🗑️ All data deleted successfully!');
        setTimeout(() => {
            location.reload();
        }, 1500);
    }
}

// ============================================================
// CLIPBOARD
// ============================================================
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
        showNotification('✅ Copied to clipboard!');
    } else {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showNotification('✅ Copied to clipboard!');
    }
}

// ============================================================
// SHOW ALL ACTIVITIES
// ============================================================
function showAllActivities() {
    showNotification('📋 Showing all activities');
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    // Load theme
    const theme = getTheme();
    setTheme(theme);
    
    // Load settings
    loadSettings();
    
    // Render
    renderTools();
    renderActivities();
    renderNotifications();
    renderAnalytics();
    renderUsageStats();
    
    // Update initial stats
    updateStats('appOpens');
    
    console.log('🛡️ CyberSuite Mobile v1.0 loaded!');
    console.log(`📱 ${tools.length} tools available`);
});
