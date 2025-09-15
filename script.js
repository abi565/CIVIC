function login(event) {
  event.preventDefault();
  window.location.href = "dashboard.html"; // Redirect after login
}


// Always sync window.reports with localStorage
function syncReportsFromStorage() {
  window.reports = JSON.parse(localStorage.getItem('reports') || '[]');
}
syncReportsFromStorage();

// Listen for storage changes (multi-tab)
window.addEventListener('storage', syncReportsFromStorage);

// If on totalreports.html, render the reports list
if (document.location.pathname.endsWith('totalreports.html')) {
  function renderReports() {
    const section = document.getElementById('reportsListSection');
    if (!window.reports || !window.reports.length) {
      section.innerHTML = '<p>No reports found.</p>';
      return;
    }
    section.innerHTML = window.reports.map(r => `
      <div class="status-card" style="margin-bottom:15px; text-align:left;">
        <h3>${r.title} <span style="float:right;font-size:1rem;color:#3ecf8e;">${r.status.toUpperCase()}</span></h3>
        <p><strong>ID:</strong> ${r.id}</p>
        <p><strong>Description:</strong> ${r.description}</p>
        <p><strong>Community:</strong> ${r.community}</p>
      </div>
    `).join('');
  }
  document.addEventListener('DOMContentLoaded', renderReports);
}

// Count reports by status
function getReportCounts(community = 'A') {
  syncReportsFromStorage();
  const total = window.reports.filter(r => !community || r.community === community).length;
  const pending = window.reports.filter(r => (!community || r.community === community) && r.status === 'pending').length;
  const inProgress = window.reports.filter(r => (!community || r.community === community) && (r.status === 'in progress' || r.status === 'onprocess')).length;
  const resolved = window.reports.filter(r => (!community || r.community === community) && (r.status === 'resolved' || r.status === 'completed')).length;
  return { total, pending, inProgress, resolved };
}

function updateCounts() {
  const counts = getReportCounts();
  document.getElementById('totalReportsCount').textContent = counts.total;
  document.getElementById('pendingReportsCount').textContent = counts.pending;
  document.getElementById('inProgressReportsCount').textContent = counts.inProgress;
  document.getElementById('resolvedReportsCount').textContent = counts.resolved;
}

function showCount(type) {
  const counts = getReportCounts();
  let text = '';
  switch(type) {
    case 'total':
      text = `Total Reports: ${counts.total}`;
      break;
    case 'pending':
      text = `Pending Reports: ${counts.pending}`;
      break;
    case 'inProgress':
      text = `In Progress Reports: ${counts.inProgress}`;
      break;
    case 'resolved':
      text = `Resolved Reports: ${counts.resolved}`;
      break;
  }
  document.getElementById('reportCountDisplay').textContent = text;
}

document.addEventListener('DOMContentLoaded', function() {
  updateCounts();
  document.getElementById('totalReportsBtn').onclick = () => {
    window.location.href = 'totalreports.html';
  };
  document.getElementById('pendingReportsBtn').onclick = () => {
    window.location.href = 'pending.html';
  };
  document.getElementById('inProgressReportsBtn').onclick = () => {
    window.location.href = 'inprogress.html';
  };
  document.getElementById('resolvedReportsBtn').onclick = () => {
    window.location.href = 'resolved.html';
  };
});
// Initialize the map
var map = L.map('map').setView([20.5937, 78.9629], 5); // Centered on India (lat, lng, zoom)

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Example marker
var marker = L.marker([13.0827, 80.2707]).addTo(map); // Chennai
marker.bindPopup("<b>Reported Issue</b><br>Pothole in Chennai").openPopup();
// 1. Initialize the map
var map = L.map('map').setView([20.5937, 78.9629], 5); // Center on India

// 2. Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// 3. Add markers from sample data
const reports = [
  { lat: 13.0827, lng: 80.2707, desc: "Pothole in Chennai" },
  { lat: 12.9716, lng: 77.5946, desc: "Garbage issue in Bangalore" }
];

reports.forEach(r => {
  L.marker([r.lat, r.lng]).addTo(map).bindPopup(r.desc);
});
