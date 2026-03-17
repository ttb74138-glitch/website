document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar Toggle
    const sidebar = document.querySelector(".sidebar");
    const closeBtn = document.querySelector("#btn");
    
    closeBtn.addEventListener("click", () => {
        sidebar.classList.toggle("close");
        menuBtnChange();
    });
    
    function menuBtnChange() {
        if(sidebar.classList.contains("close")){
            closeBtn.classList.replace("bx-menu", "bx-menu-alt-right");
        } else {
            closeBtn.classList.replace("bx-menu-alt-right","bx-menu");
        }
    }

    // 2. Dark/Light Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check saved theme
    const savedTheme = localStorage.getItem('admin-theme');
    if(savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('bx-moon', 'bx-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        if(currentTheme === 'dark') {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('admin-theme', 'light');
            themeIcon.classList.replace('bx-sun', 'bx-moon');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('admin-theme', 'dark');
            themeIcon.classList.replace('bx-moon', 'bx-sun');
        }
    });

    // 3. Local State (Frontend-only simulation since Node.js is not installed)
    let users = [
        { id: 1, name: 'Ali Valiyev', email: 'ali@example.com', role: 'Admin', status: 'Active' },
        { id: 2, name: 'Zarina Rustamova', email: 'zarina@example.com', role: 'Editor', status: 'Inactive' },
        { id: 3, name: 'Sardor Qodirov', email: 'sardor@example.com', role: 'User', status: 'Active' },
        { id: 4, name: 'Malika Azizova', email: 'malika@example.com', role: 'User', status: 'Active' },
        { id: 5, name: 'Tohir Tohirov', email: 'tohir@example.com', role: 'Editor', status: 'Active' }
    ];

    let stats = {
        totalUsers: 1250,
        dailyVisitors: 320,
        revenue: 15400,
        activeSessions: 45
    };
    
    // Elements
    const statsContainer = document.getElementById('stats-container');
    const tableBody = document.getElementById('users-table-body');
    
    // Render Stats
    function loadStats() {
        // Remove skeleton class
        document.querySelectorAll('.stat-card').forEach(card => card.classList.remove('skeleton'));
        
        // Render HTML
        statsContainer.innerHTML = `
            <div class="card stat-card">
                <div class="card-info">
                    <h3>${stats.totalUsers.toLocaleString()}</h3>
                    <span>Jami foydalanuvchilar</span>
                </div>
                <div class="card-icon primary-bg"><i class='bx bx-group'></i></div>
            </div>
            <div class="card stat-card">
                <div class="card-info">
                    <h3>${stats.dailyVisitors.toLocaleString()}</h3>
                    <span>Kunlik tashriflar</span>
                </div>
                <div class="card-icon info-bg"><i class='bx bx-show'></i></div>
            </div>
            <div class="card stat-card">
                <div class="card-info">
                    <h3>$${stats.revenue.toLocaleString()}</h3>
                    <span>Daromad</span>
                </div>
                <div class="card-icon success-bg"><i class='bx bx-dollar-circle'></i></div>
            </div>
            <div class="card stat-card">
                <div class="card-info">
                    <h3>${stats.activeSessions.toLocaleString()}</h3>
                    <span>Faol seanslar</span>
                </div>
                <div class="card-icon warning-bg"><i class='bx bx-stopwatch'></i></div>
            </div>
        `;
    }

    // Render Users Window
    function loadUsers() {
        tableBody.innerHTML = '';
        
        if(users.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center;">Ma'lumot topilmadi</td></tr>`;
            return;
        }

        users.forEach(user => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${user.id}</td>
                <td><b>${user.name}</b></td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td><span class="status ${user.status.toLowerCase()}">${user.status}</span></td>
                <td>
                    <div class="action-btns">
                        <button class="action-btn edit" title="Tahrirlash"><i class='bx bx-edit'></i></button>
                        <button class="action-btn delete" onclick="deleteUser(${user.id})" title="O'chirish"><i class='bx bx-trash'></i></button>
                    </div>
                </td>
            `;
            tableBody.appendChild(tr);
        });
    }

    // Expose delete to global scope for the inline onclick handler
    window.deleteUser = function(id) {
        if(confirm('Rostdan ham ushbu foydalanuvchini o\'chirmoqchimisiz?')) {
            users = users.filter(u => u.id !== id);
            stats.totalUsers--;
            loadStats();
            loadUsers();
        }
    }

    // 4. Modal Logic (Add new user)
    const modalOverlay = document.getElementById('user-modal');
    const addBtn = document.getElementById('add-user-btn');
    const closeBtnModal = document.getElementById('close-modal');
    const cancelBtn = document.getElementById('cancel-btn');
    const form = document.getElementById('add-user-form');

    function openModal() {
        modalOverlay.classList.add('active');
        form.reset();
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
    }

    addBtn.addEventListener('click', openModal);
    closeBtnModal.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    // Form Submit => Creates frontend-only user state append
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('user-name').value;
        const email = document.getElementById('user-email').value;
        const role = document.getElementById('user-role').value;
        const status = document.getElementById('user-status').value;

        const newUser = {
            id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
            name,
            email,
            role,
            status
        };

        // Add to array local simulation
        users.push(newUser);
        stats.totalUsers++;

        closeModal();
        loadStats();
        loadUsers();
        
        // Kichik ogohlantirish
        alert('Yangi foydalanuvchi muvaffaqiyatli qo\'shildi (Frontend rejimida)!');
    });

    // Simulate network delay for effect to load initial data
    setTimeout(() => {
        loadStats();
        loadUsers();
    }, 800);

});
