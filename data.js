// Global state
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let calendarNotes = JSON.parse(localStorage.getItem('calendarNotes')) || {};
let targetDate = localStorage.getItem('targetDate') || null;
let editingId = null;
let selectedIds = new Set();
let currentCalendarDate = new Date();
let selectedCalendarDay = null;
let chartInstance = null;

function saveData() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
    localStorage.setItem('calendarNotes', JSON.stringify(calendarNotes));
    if (targetDate) localStorage.setItem('targetDate', targetDate);
    else localStorage.removeItem('targetDate');
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
