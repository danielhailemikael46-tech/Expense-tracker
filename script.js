let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Form Submit
document.getElementById('expense-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const record = {
        id: Date.now(),
        amount: parseFloat(document.getElementById('amount').value),
        reason: document.getElementById('reason').value,
        bank: document.getElementById('bank').value,
        category: document.getElementById('category').value,
        date: document.getElementById('date').value
    };

    expenses.push(record);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    render();
    document.getElementById('expense-form').reset();
});

// Render Data to Table
function render() {
    const list = document.getElementById('expense-list');
    const filter = document.getElementById('filter-category').value;
    list.innerHTML = '';

    expenses.filter(item => filter === 'All' || item.category === filter).forEach(item => {
        const row = document.createElement('tr');
        
        // Color Rule Logic Mapping
        let colorClass = '';
        if (item.amount < 500) colorClass = 'under-500';
        else if (item.amount >= 500 && item.amount <= 5000) colorClass = 'mid-range';
        else if (item.amount > 5000) colorClass = 'over-5000';

        row.innerHTML = `
            <td class="${colorClass}">${item.amount} ETB</td>
            <td>${item.reason}</td>
            <td>${item.bank}</td>
            <td>${item.category}</td>
            <td>${item.date}</td>
            <td><button class="delete-btn" onclick="deleteItem(${item.id})">❌</button></td>
        `;
        list.appendChild(row);
    });
}

// Delete Item
window.deleteItem = (id) => {
    expenses = expenses.filter(item => item.id !== id);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    render();
};

// Filter Change
document.getElementById('filter-category').addEventListener('change', render);

// Initial Load
render();
