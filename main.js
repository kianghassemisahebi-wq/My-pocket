function refreshAll() {
    updateSummary();
    renderTransactions();
    updateCategoryList();
    updateChart();
    renderCalendar();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', refreshAll);

