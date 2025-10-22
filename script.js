// script.js (Versi Penuh dan Singkat)

const projectsList = document.getElementById('projectsList');
const projectForm = document.getElementById('projectForm');
const [projectId, projectTitle, projectDesc, cancelEditButton] = 
    ['projectId', 'projectTitle', 'projectDesc', 'cancelEdit']
    .map(id => document.getElementById(id));

const body = document.body;
// Mengambil elemen untuk kontrol warna dan dark mode
const [colorSelect, darkModeToggle] = 
    ['colorSelect', 'darkModeToggle']
    .map(id => document.getElementById(id));


// =======================================
// ===== CRUD (CREATE, READ, UPDATE, DELETE) LOGIC =====
// =======================================

// --- CRUD: Helper Functions ---
const getProjects = () => JSON.parse(localStorage.getItem('myProjects')) || [];
const saveProjects = (projects) => localStorage.setItem('myProjects', JSON.stringify(projects));

// --- CRUD: Render ---
const renderProjects = () => {
    const projects = getProjects();
    projectsList.innerHTML = projects.length === 0
        ? '<p>Belum ada proyek ditambahkan.</p>'
        : projects.map(project => `
            <div class="project-item">
                <p><strong>${project.title}</strong> – ${project.description}</p>
                <div style="margin-top: 5px;">
                    <button onclick="editProject(${project.id})">Edit</button>
                    <button onclick="deleteProject(${project.id})">Hapus</button>
                </div>
            </div>
        `).join('');
};

// --- CRUD: Create/Update ---
projectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let projects = getProjects();
    const id = projectId.value;
    const title = projectTitle.value;
    const desc = projectDesc.value;

    if (id) {
        // Update
        const index = projects.findIndex(p => p.id == id);
        if (index !== -1) projects[index] = { id, title, description: desc };
    } else {
        // Create
        projects.push({ id: Date.now(), title, description: desc });
    }

    saveProjects(projects);
    projectForm.reset();
    projectId.value = '';
    cancelEditButton.style.display = 'none';
    renderProjects();
});

// --- CRUD: Edit ---
const editProject = (idToEdit) => {
    const project = getProjects().find(p => p.id === idToEdit);
    if (project) {
        projectId.value = project.id;
        projectTitle.value = project.title;
        projectDesc.value = project.description;
        cancelEditButton.style.display = 'inline';
        projectTitle.focus();
        window.scrollTo(0, document.getElementById('crud-controls').offsetTop);
    }
};

cancelEditButton.addEventListener('click', () => {
    projectForm.reset();
    projectId.value = '';
    cancelEditButton.style.display = 'none';
});

// --- CRUD: Delete ---
const deleteProject = (idToDelete) => {
    if (!confirm('Anda yakin ingin menghapus proyek ini?')) return;
    saveProjects(getProjects().filter(p => p.id !== idToDelete));
    renderProjects();
};


// =======================================
// ===== TEMA DAN BACKGROUND LOGIC =====
// =======================================

// --- Tema: Pilihan Warna Background ---
const changeBackground = () => {
    const newColor = colorSelect.value;
    body.style.backgroundColor = newColor;
    localStorage.setItem('userBackgroundColor', newColor);
    
    // Matikan Dark Mode jika Background diubah
    if (body.classList.contains('dark-mode')) {
        toggleDarkMode(); // Toggle akan mematikan Dark Mode
    }
};

// --- Tema: Dark Mode ---
const toggleDarkMode = () => {
    const isDarkMode = body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode ? 'enabled' : 'disabled');
    darkModeToggle.textContent = isDarkMode ? 'Light Mode' : 'Dark Mode';

    if (isDarkMode) {
        // Hapus custom background saat Dark Mode aktif
        body.style.backgroundColor = ''; 
        localStorage.removeItem('userBackgroundColor');
        // Reset dropdown ke pilihan default
        colorSelect.value = '';
    }
};

// --- Tema: Event Listeners ---
if (colorSelect) colorSelect.addEventListener('change', changeBackground); // Gunakan 'change' untuk dropdown
if (darkModeToggle) darkModeToggle.addEventListener('click', toggleDarkMode);


// --- INISIALISASI HALAMAN ---
const loadUserPreferences = () => {
    const darkModeStatus = localStorage.getItem('darkMode');
    const savedBgColor = localStorage.getItem('userBackgroundColor');
    
    // Load Dark Mode
    if (darkModeStatus === 'enabled') {
        body.classList.add('dark-mode');
        darkModeToggle.textContent = 'Light Mode';
    } else {
        darkModeToggle.textContent = 'Dark Mode';
    }

    // Load Background Color (hanya jika Dark Mode tidak aktif)
    if (savedBgColor && darkModeStatus !== 'enabled') {
        body.style.backgroundColor = savedBgColor;
        // Atur nilai dropdown agar sesuai dengan warna yang tersimpan
        colorSelect.value = savedBgColor; 
    }
};

const initializeApp = () => {
    loadUserPreferences();
    renderProjects();
    
    // Inisialisasi data contoh (jika Local Storage kosong)
    if (getProjects().length === 0) {
        saveProjects([
            { id: 1698886400001, title: 'Mobile Legends', description: 'Game MOBA populer yang melatih strategi dan kolaborasi antar pemain untuk mencapai kemenangan.' },
            { id: 1698886400002, title: 'PUBG MOBILE', description: 'Game Battle Royale 2D atau 3D yang sangat sederhana dengan mekanik inti seperti looting dan zona yang menyusut.' }
        ]);
        renderProjects();
    }
};

document.addEventListener('DOMContentLoaded', initializeApp);