function renderCalendar() {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('calendarMonth').textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const container = document.getElementById('calendarDays');
    container.innerHTML = '';

    for (let i = 0; i < firstDay; i++) {
        container.innerHTML += '<div></div>';
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;
        const isSelected = selectedCalendarDay === dateStr;
        const hasNote = calendarNotes[dateStr];

        let classes = 'calendar-day';
        if (isToday) classes += ' today';
        if (isSelected) classes += ' selected';
        if (hasNote) classes += ' has-note';

        container.innerHTML += `<div class="${classes}" onclick="openDayModal('${dateStr}')">${d}</div>`;
    }
}

function changeMonth(dir) {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + dir);
    renderCalendar();
}

function openDayModal(dateStr) {
    selectedCalendarDay = dateStr;
    document.getElementById('dayModalTitle').textContent = dateStr;
    document.getElementById('dayNote').value = calendarNotes[dateStr] || '';
    document.getElementById('calendarDayModal').classList.add('active');
    renderCalendar();
}

function closeCalendarDayModal() {
    document.getElementById('calendarDayModal').classList.remove('active');
}

function saveAsTarget() {
    targetDate = selectedCalendarDay;
    saveData();
    updateSummary();
    closeCalendarDayModal();
    alert('Target date saved: ' + targetDate);
}

function saveDayNote() {
    const note = document.getElementById('dayNote').value.trim();
    if (note) {
        calendarNotes[selectedCalendarDay] = note;
    } else {
        delete calendarNotes[selectedCalendarDay];
    }
    saveData();
    renderCalendar();
    closeCalendarDayModal();
}
