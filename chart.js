function updateChart() {
    const period = document.getElementById('chartPeriod').value;
    const grouped = {};

    transactions.forEach(t => {
        let key;
        if (period === 'daily') key = t.date;
        else if (period === 'monthly') key = t.date.substring(0, 7);
        else key = t.date.substring(0, 4);

        if (!grouped[key]) grouped[key] = { income: 0, expense: 0 };
        if (t.type === 'income') grouped[key].income += t.amount;
        else grouped[key].expense += t.amount;
    });

    const sortedKeys = Object.keys(grouped).sort();
    const incomeData = sortedKeys.map(k => grouped[k].income);
    const expenseData = sortedKeys.map(k => grouped[k].expense);
    const savingsData = sortedKeys.map(k => grouped[k].income - grouped[k].expense);

    if (chartInstance) chartInstance.destroy();

    const ctx = document.getElementById('financeChart').getContext('2d');
    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: sortedKeys,
            datasets: [
                {
                    label: 'Income',
                    data: incomeData,
                    borderColor: '#4ade80',
                    backgroundColor: 'rgba(74, 222, 128, 0.1)',
                    tension: 0.3,
                    fill: false
                },
                {
                    label: 'Expenses',
                    data: expenseData,
                    borderColor: '#f87171',
                    backgroundColor: 'rgba(248, 113, 113, 0.1)',
                    tension: 0.3,
                    fill: false
                },
                {
                    label: 'Savings',
                    data: savingsData,
                    borderColor: '#fb923c',
                    backgroundColor: 'rgba(251, 146, 60, 0.1)',
                    tension: 0.3,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: '#ccc' }
                }
            },
            scales: {
                x: { ticks: { color: '#999' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                y: { ticks: { color: '#999' }, grid: { color: 'rgba(255,255,255,0.05)' } }
            }
        }
    });
}
