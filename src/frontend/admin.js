// Dịch tên
const labelMap = {
    'butterfly': 'Bướm 🦋',
    'cat': 'Mèo 🐱',
    'chicken': 'Gà 🐔',
    'cow': 'Bò 🐮',
    'dog': 'Chó 🐶',
    'elephant': 'Voi 🐘',
    'horse': 'Ngựa 🐴',
    'sheep': 'Cừu 🐑',
    'spider': 'Nhện 🕷️',
    'squirrel': 'Sóc 🐿️'
};

// H1: Tải và vẽ Biểu đồ Tròn
async function loadStats() {
    try {
        const response = await fetch('/api/stats');
        const data = await response.json();

        const labels = data.map(item => labelMap[item.label] || item.label);
        const counts = data.map(item => item.count);

        const ctx = document.getElementById('animalChart').getContext('2d');
        new Chart(ctx, {
            type: 'doughnut', // Biểu đồ bánh donut
            data: {
                labels: labels,
                datasets: [{
                    data: counts,
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    } catch (error) {
        console.error("Lỗi tải thống kê:", error);
    }
}

// H2: Tải và đổ dữ liệu vào Bảng lịch sử
async function loadHistory() {
    try {
        const response = await fetch('/api/history');
        const data = await response.json();
        
        const tbody = document.getElementById('historyTableBody');
        tbody.innerHTML = ''; // Xóa dữ liệu cũ

        data.forEach(row => {
            const percent = Math.round(row.confidence * 100);
            const badgeClass = percent > 80 ? 'bg-success' : (percent > 50 ? 'bg-warning' : 'bg-danger');
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${row.id}</td>
                <td><span class="text-truncate d-inline-block" style="max-width: 100px;" title="${row.filename}">${row.filename}</span></td>
                <td class="fw-bold">${labelMap[row.label] || row.label}</td>
                <td><span class="badge ${badgeClass}">${percent}%</span></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error("Lỗi tải lịch sử:", error);
    }
}

window.onload = () => {
    loadStats();
    loadHistory();
};