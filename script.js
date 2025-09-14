function login(event) {
  event.preventDefault();
  window.location.href = "dashboard.html"; // Redirect after login
}

// Dummy data for demonstration (replace with real data fetching as needed)
window.reports = [
  { id: 1, status: 'pending', community: 'A', title: 'Pothole on Main St', description: 'Large pothole causing traffic.' },
  { id: 2, status: 'resolved', community: 'A', title: 'Streetlight Out', description: 'Streetlight not working near park.' },
  { id: 3, status: 'in progress', community: 'A', title: 'Overflowing Garbage', description: 'Garbage bin not cleared.' },
  { id: 4, status: 'pending', community: 'A', title: 'Broken Bench', description: 'Bench in playground is broken.' },
  { id: 5, status: 'resolved', community: 'A', title: 'Water Leakage', description: 'Leakage near community hall.' },
  { id: 6, status: 'in progress', community: 'A', title: 'Blocked Drain', description: 'Drain blocked after rain.' },
  { id: 7, status: 'pending', community: 'A', title: 'Damaged Signboard', description: 'Signboard at entrance is damaged.' },
];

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
  const total = window.reports.filter(r => r.community === community).length;
  const pending = window.reports.filter(r => r.community === community && r.status === 'pending').length;
  const inProgress = window.reports.filter(r => r.community === community && r.status === 'in progress').length;
  const resolved = window.reports.filter(r => r.community === community && r.status === 'resolved').length;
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
