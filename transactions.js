let isSelectionMode = false;

function enterSelectionMode() {
    isSelectionMode = true;
    updateSelectionButtons();
    renderTransactions();
}

function exitSelectionMode() {
    isSelectionMode = false;
    selectedIds.clear();
    updateSelectionButtons();
    renderTransactions();
}

function updateSelectionButtons() {
    const addBtn = document.getElementById('addTransactionBtn');
    const selectBtn = document.getElementById('selectBtn');
    const selectAllBtn = document.getElementById('selectAllBtn');
    const deleteSelectedBtn = document.getElementById('deleteSelectedBtn');
    const cancelSelectionBtn = document.getElementById('cancelSelectionBtn');

    if (!addBtn || !selectBtn || !selectAllBtn || !deleteSelectedBtn || !cancelSelectionBtn) return;

    if (isSelectionMode) {
        addBtn.classList.add('hidden');
        selectBtn.classList.add('hidden');

        selectAllBtn.classList.remove('hidden');
        deleteSelectedBtn.classList.remove('hidden');
        cancelSelectionBtn.classList.remove('hidden');
    } else {
        addBtn.classList.remove('hidden');
        selectBtn.classList.remove('hidden');

        selectAllBtn.classList.add('hidden');
        deleteSelectedBtn.classList.add('hidden');
        cancelSelectionBtn.classList.add('hidden');
    }
}

function openAddModal() {
    editingId = null;
    document.getElementById('modalTitle').textContent = 'Add Transaction';
    document.getElementById('txTitle').value = '';
    document.getElementById('txAmount').value = '';
    document.getElementById('txType').value = 'expense';
    document.getElementById('txCategory').value = '';
    document.getElementById('txDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('transactionModal').classList.add('active');
}

function openEditModal(id) {
    const tx = transactions.find(t => t.id === id);
    if (!tx) return;
    editingId = id;
    document.getElementById('modalTitle').textContent = 'Edit Transaction';
    document.getElementById('txTitle').value = tx.title;
    document.getElementById('txAmount').value = tx.amount;
    document.getElementById('txType').value = tx.type;
    document.getElementById('txCategory').value = tx.category;
    document.getElementById('txDate').value = tx.date;
    document.getElementById('transactionModal').classList.add('active');
}

function closeTransactionModal() {
    document.getElementById('transactionModal').classList.remove('active');
    editingId = null;
}

function saveTransaction(e) {
    e.preventDefault();
    const title = document.getElementById('txTitle').value.trim();
    const amount = parseFloat(document.getElementById('txAmount').value);
    const type = document.getElementById('txType').value;
    const category = document.getElementById('txCategory').value.trim();
    const date = document.getElementById('txDate').value;

    if (!title || isNaN(amount) || amount <= 0 || !category || !date) {
        alert('Please fill all fields correctly. Amount must be greater than 0.');
        return;
    }

    if (editingId) {
        const idx = transactions.findIndex(t => t.id === editingId);
        if (idx !== -1) {
            transactions[idx] = { ...transactions[idx], title, amount, type, category, date };
        }
    } else {
        transactions.push({
            id: Date.now().toString(),
            title,
            amount,
            type,
            category,
            date
        });
    }

    saveData();
    closeTransactionModal();
    refreshAll();
}

function deleteTransaction(id) {
    if (!confirm('Delete this transaction?')) return;
    transactions = transactions.filter(t => t.id !== id);
    selectedIds.delete(id);
    saveData();
    refreshAll();
}

function toggleSelectAll() {
    if (!isSelectionMode) return;

    const visible = getFilteredTransactions();
    const allSelected = visible.length > 0 && visible.every(t => selectedIds.has(t.id));

    if (allSelected) {
        visible.forEach(t => selectedIds.delete(t.id));
    } else {
        visible.forEach(t => selectedIds.add(t.id));
    }

    renderTransactions();
}

function toggleSelect(id) {
    if (!isSelectionMode) return;

    if (selectedIds.has(id)) selectedIds.delete(id);
    else selectedIds.add(id);

    renderTransactions();
}

function deleteSelected() {
    if (!isSelectionMode || selectedIds.size === 0) return;
    if (!confirm(`Delete ${selectedIds.size} transaction(s)?`)) return;

    transactions = transactions.filter(t => !selectedIds.has(t.id));
    selectedIds.clear();
    saveData();
    refreshAll();
    exitSelectionMode();
}

function getFilteredTransactions() {
    const search = document.getElementById('searchTitle').value.toLowerCase().trim();
    const cat = document.getElementById('filterCategory').value;
    const minAmt = parseFloat(document.getElementById('filterMinAmount').value);
    const maxAmt = parseFloat(document.getElementById('filterMaxAmount').value);

    return transactions.filter(t => {
        if (search && !t.title.toLowerCase().includes(search)) return false;
        if (cat && t.category !== cat) return false;
        if (!isNaN(minAmt) && t.amount < minAmt) return false;
        if (!isNaN(maxAmt) && t.amount > maxAmt) return false;
        return true;
    });
}

function filterTransactions() {
    renderTransactions();
}

function renderTransactions() {
    const list = document.getElementById('transactionList');
    const filtered = getFilteredTransactions();

    updateSelectionButtons();

    if (filtered.length === 0) {
        list.innerHTML = '<p class="text-gray-400 text-center py-8">No transactions found.</p>';
        return;
    }

    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    list.innerHTML = filtered.map(t => `
        <div class="transaction-item flex items-center gap-4 p-4 rounded-lg ${selectedIds.has(t.id) ? 'selected' : ''}">
            <input
                type="checkbox"
                ${selectedIds.has(t.id) ? 'checked' : ''}
                onchange="toggleSelect('${t.id}')"
                class="${isSelectionMode ? '' : 'hidden'} w-4 h-4 accent-[#fb923c] shrink-0"
            >
            <div class="flex-1 min-w-0">
                <p class="font-medium truncate">${escapeHtml(t.title)}</p>
                <p class="text-sm text-gray-400">${escapeHtml(t.category)} · ${t.date}</p>
            </div>
            <p class="font-bold ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}">
                ${t.type === 'income' ? '+' : '-'}$${t.amount.toFixed(2)}
            </p>
            <button onclick="openEditModal('${t.id}')" class="text-[#fb923c] hover:text-white text-sm">Edit</button>
            <button onclick="deleteTransaction('${t.id}')" class="text-red-400 hover:text-white text-sm">Delete</button>
        </div>
    `).join('');
}

function updateSummary() {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expense;

    document.getElementById('totalBalance').textContent = `$${balance.toFixed(2)}`;
    document.getElementById('totalExpenses').textContent = `$${expense.toFixed(2)}`;
    document.getElementById('totalIncome').textContent = `$${income.toFixed(2)}`;

    if (targetDate) {
        const diff = Math.ceil((new Date(targetDate) - new Date()) / (1000 * 60 * 60 * 24));
        document.getElementById('daysRemaining').textContent = diff >= 0 ? diff : 'Passed';
    } else {
        document.getElementById('daysRemaining').textContent = '-';
    }
}

function updateCategoryList() {
    const cats = [...new Set(transactions.map(t => t.category))];
    const datalist = document.getElementById('categoryList');
    const defaults = [];
    const all = [...new Set([...defaults, ...cats])];
    datalist.innerHTML = all.map(c => `<option value="${c}">`).join('');

    const filterSelect = document.getElementById('filterCategory');
    const currentFilter = filterSelect.value;
    filterSelect.innerHTML = '<option value="" class="bg-[#1a0f0b] text-orange-400 checked:bg-[#2d1b14]" >All Categories</option>' +
        all.map(c => `<option class="bg-[#1a0f0b] text-orange-400 checked:bg-[#2d1b14]" value="${c}" ${c === currentFilter ? 'selected' : ''}>${c}</option>`).join('');
}

