
function showSettings() {
    const settingsDiv = document.getElementById('settings');
    settingsDiv.classList.toggle('d-none');
}

function showHelp() {
    alert("Accéder à l'Aide et Support");
}

function showChangePassword() {
    alert("Modifier le mot de passe");
}

function showUpdateInfo() {
    alert("Mettre à jour mes informations");
}

function showDeleteAccount() {
    alert("Supprimer mon compte");
}

function changeLanguage() {
    const language = document.getElementById('language').value;
    alert("Langue changée en : " + language);
    // Implémenter le changement de langue ici si nécessaire
}

function toggleTheme() {
    const isChecked = document.getElementById('theme-toggle').checked;
    if (isChecked) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
}

let dossiersData = [];

function fetchStats() {
    fetch('fetch_dashboard.php')
        .then(response => response.json())
        .then(data => {
            document.getElementById('totalDossiers').textContent = data.total;
            document.getElementById('enCours').textContent = data.encours;
            document.getElementById('clotures').textContent = data.clotures;
            document.getElementById('enEtude').textContent = data.enetude;

            let tableContent = '';
            const today = new Date();

            data.dossiers.forEach(dossier => {
                let alertBadge = '';
                let warningIcon = '';
                const dateLimite = dossier.date_limite ? new Date(dossier.date_limite) : null;

                if (dateLimite && dateLimite < today && dossier.statut !== 'Clôturé') {
                    alertBadge = `<span class="badge badge-danger" title="Dossier en retard" style="background:#e53935;color:#fff;margin-right:6px;">Retard</span>`;
                } else if (dateLimite && dossier.statut !== 'Clôturé') {
                    const diffJours = Math.ceil((dateLimite - today) / (1000 * 60 * 60 * 24));
                    if (diffJours >= 0 && diffJours <= 3) {
                        warningIcon = `<span title="Date limite proche" style="color:#ff9800;font-size:1.2em;vertical-align:middle;cursor:pointer;">&#9888;</span>`;
                    }
                }

                // Remplace cette ligne :
                // tableContent += `<tr style="cursor:pointer;" onclick="showDossierDetail(${dossier.id})"> ...
                // par celle-ci :
                tableContent += `<tr style="cursor:pointer;" onclick='showRecentDossierDetail(${JSON.stringify(dossier)})'>
                    <td>${alertBadge}${warningIcon} ${dossier.titre}</td>
                    <td>${dossier.date_limite}</td>
                    <td>${dossier.statut}</td>
                </tr>`;
            });
            document.getElementById('dossiersTable').innerHTML = tableContent;

            // Mets à jour la variable globale pour showDossierDetail
            dossiersData = data.dossiers;
        });
}
function showRecentDossierDetail(dossier) {
    let html = `
        <b>Titre :</b> ${dossier.titre || '-'}<br>
        <b>Date limite :</b> ${dossier.date_limite || '-'}<br>
        <b>Statut :</b> ${dossier.statut || '-'}
    `;
    document.getElementById('recentDossierBody').innerHTML = html;
    document.getElementById('recentDossierModal').style.display = 'flex';
}

function closeRecentDossierModal() {
    document.getElementById('recentDossierModal').style.display = 'none';
}

function hideAllSections() {
    document.getElementById('homes').classList.add('d-none');
    document.getElementById('dossierForm').classList.add('d-none');
    document.getElementById('dossiers-list').classList.add('d-none');
    document.getElementById('settings').classList.add('d-none');
    document.getElementById('home').classList.add('d-none');
    document.getElementById('equipeForm').classList.add('d-none');
    document.getElementById('equipes-list').classList.add('d-none');

}

function showHomePage() {
    hideAllSections();
    document.getElementById('homes').classList.remove('d-none');
    fetchStats();
}

function showCreateForm() {
    hideAllSections();
    document.getElementById('dossierForm').classList.remove('d-none');
}

function fetchDossiers() {
    hideAllSections();
    document.getElementById('dossiers-list').classList.remove('d-none');
    fetchData();
}

function showStats() {
    hideAllSections();
    document.getElementById('home').classList.remove('d-none');
}

function showSettings() {
    hideAllSections();
    document.getElementById('settings').classList.remove('d-none');
}

function showEquipeForm() {
    hideAllSections();
    document.getElementById('equipeForm').classList.remove('d-none');
    document.getElementById('equipes-list').classList.remove('d-none');
    loadMembresEtDossiers();
    fetchEquipes();
}

function loadMembresEtDossiers() {
    Promise.all([
        fetch("get_membres.php").then(res => res.json()),
        fetch("get_dossiers.php").then(res => res.json())
    ]).then(([membres, dossiers]) => {
        let membresDiv = document.getElementById("membresList");
        let dossiersSelect = document.getElementById("dossier");

        membresDiv.innerHTML = membres.map(m =>
            `<label><input type="checkbox" name="membres" value="${m.id}"> ${m.nom}</label><br>`
        ).join("");

        dossiersSelect.innerHTML = dossiers.map(d =>
            `<option value="${d.id}">${d.titre}</option>`
        ).join("");
    });
}

document.getElementById("formCreateEquipe").addEventListener("submit", function (event) {
    event.preventDefault();

    let nomEquipe = document.getElementById("nomEquipe").value;
    let membres = Array.from(document.querySelectorAll("input[name='membres']:checked")).map(m => m.value);
    let dossier = document.getElementById("dossier").value;

    if (membres.length !== 3) {
        showNotification('error', 'Une équipe doit contenir exactement 3 membres !');
        return;
    }

    fetch("ajouter_equipe.php", {
        method: "POST",
        body: JSON.stringify({ nom_equipe: nomEquipe, membres: membres, dossier_id: dossier }),
        headers: { "Content-Type": "application/json" }
    })
        .then(res => res.json())
        .then(response => {
            if (response.success) {
                showNotification('success', 'Équipe ajoutée avec succès !');
                showEquipeForm(); // Recharger la liste des équipes
            } else {
                console.error("Erreur :", response.error);
            }
        });
});

function fetchEquipes() {
    fetch("get_equipes.php")
        .then(res => res.json())
        .then(equipes => {
            const table = document.getElementById("equipesTable");
            table.innerHTML = "";

            equipes.forEach(equipe => {
                let row = document.createElement("tr");
                row.innerHTML = `<td>${equipe.nom_equipe}</td><td>${equipe.membres}</td><td>${equipe.dossier}</td>`;
                table.appendChild(row);
            });
        })
        .catch(error => console.error("Erreur :", error));
}
function fetchData() {
    fetch('get_dossiers.php')
        .then(response => response.json())
        .then(dossiers => {
            dossiersData = dossiers;
            renderDossiers(dossiers);
        })
        .catch(error => console.error('Erreur:', error));
}

function renderDossiers(dossiers) {
    let rows = '';
    const today = new Date();
    dossiers.forEach(dossier => {
        const dateLimite = dossier.date_limite ? new Date(dossier.date_limite) : null;
        let alertBadge = '';
        let warningIcon = '';

        // Badge rouge si en retard et pas clôturé
        if (dateLimite && dateLimite < today && dossier.statut !== 'Clôturé') {
            alertBadge = `<span class="badge badge-danger" title="Dossier en retard" style="background:#e53935;color:#fff;margin-right:6px;">Retard</span>`;
        }
        // Icône ⚠️ si proche de la date limite (dans 3 jours ou moins) et pas clôturé
        else if (dateLimite && dossier.statut !== 'Clôturé') {
            const diffJours = Math.ceil((dateLimite - today) / (1000 * 60 * 60 * 24));
            if (diffJours >= 0 && diffJours <= 3) {
                warningIcon = `<span title="Date limite proche" style="color:#ff9800;font-size:1.2em;vertical-align:middle;cursor:pointer;">&#9888;</span>`;
            }
        }

        rows += `<tr id="dossier-${dossier.id}" onclick="showDossierDetail(${dossier.id})" style="cursor:pointer;">
                    <td>${dossier.id}</td>
                    <td>${alertBadge}${warningIcon} ${dossier.titre}</td>
                    <td>${dossier.description}</td>
                    <td>${dossier.date_limite}</td>
                    <td>
                        <select onchange="updateStatut(${dossier.id}, this.value)">
                            <option value="En cours" ${dossier.statut === 'En cours' ? 'selected' : ''}>En cours</option>
                            <option value="Clôturé" ${dossier.statut === 'Clôturé' ? 'selected' : ''}>Clôturé</option>
                            <option value="En étude" ${dossier.statut === 'En étude' ? 'selected' : ''}>En étude</option>
                        </select>
                    </td>
                    <td>
                        <input type="number" min="0" max="100" value="${dossier.progress || 0}" 
                            onchange="updateProgress(${dossier.id}, this.value)" style="width:70px;"/>
                    </td>
                    <td>
                        <button onclick="event.stopPropagation();deleteDossier(${dossier.id})">Supprimer</button>
                    </td>
                </tr>`;
    });
    document.getElementById('dossiers').innerHTML = rows;
}
function showDossierDetail(id) {
    const dossier = dossiersData.find(d => d.id == id);
    if (!dossier) return;

    let html = `
        <strong>ID :</strong> ${dossier.id}<br>
        <strong>Titre :</strong> ${dossier.titre}<br>
        <strong>Description :</strong> ${dossier.description}<br>
        <strong>Date limite :</strong> ${dossier.date_limite}<br>
        <strong>Statut :</strong> ${dossier.statut}<br>
        <strong>Progression :</strong> ${dossier.progress || 0}%
    `;

    document.getElementById('dossierDetailBody').innerHTML = html;

    // Si tu utilises Bootstrap 5
    var myModal = new bootstrap.Modal(document.getElementById('dossierDetailModal'));
    myModal.show();
}

function updateStatut(dossierId, nouveauStatut) {
    const formData = new FormData();
    formData.append('dossierId', dossierId);
    formData.append('statut', nouveauStatut);
    fetch('update_statut.php', {
        method: 'POST',
        body: formData
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification('success', 'Statut mis à jour avec succès');
            } else {
                showNotification('error', 'Erreur lors de la mise à jour : ' + data.error);
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
            showNotification('error', 'Erreur de communication avec le serveur');
        });
}

function deleteDossier(dossierId) {
    showConfirm("Voulez-vous vraiment supprimer ce dossier ?", () => {
        supprimerDossier(id);
    });

    fetch('delete_dossier.php', {
        method: 'POST',
        body: JSON.stringify({ dossierId }),
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const dossierElement = document.getElementById(`dossier-${dossierId}`);
                dossierElement.style.transition = "opacity 0.5s ease-out";
                dossierElement.style.opacity = "0";
                setTimeout(() => dossierElement.remove(), 500);
            } else {
                showModal("Erreur", "Erreur lors de la suppression : " + data.error);
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
            showModal("Erreur", "Erreur de communication avec le serveur");
        });
}

function filterDossiers() {
    const search = document.getElementById('search').value.toLowerCase();
    const statutFilter = document.getElementById('statutFilter').value;

    const filteredDossiers = dossiersData.filter(dossier => {
        const titre = dossier.titre?.toLowerCase() || "";
        const desc = dossier.description?.toLowerCase() || "";
        const statut = dossier.statut?.toLowerCase() || "";

        const matchSearch = titre.includes(search) || desc.includes(search) || statut.includes(search);
        const matchStatut = !statutFilter || dossier.statut === statutFilter;

        return matchSearch && matchStatut;
    });

    renderDossiers(filteredDossiers);
}

document.getElementById('formCreateDossier').addEventListener('submit', function (event) {
    event.preventDefault();

    const titre = document.getElementById('titre').value;
    const description = document.getElementById('description').value;
    const dateDebut = document.getElementById('dateDebut').value;
    const dateLimite = document.getElementById('dateLimite').value;
    const progress = document.getElementById('progress').value;

    fetch('create_dossier.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            titre: titre,
            description: description,
            dateDebut: dateDebut,
            dateLimite: dateLimite,
            progress: progress
            // ,statut: statut
        })
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification('success', 'Dossier créé avec succès');
                showHomePage();
            } else {
                showNotification('error', 'Erreur : ' + data.message);
            }
        })
        .catch(error => console.error('Erreur:', error));
});

showHomePage();



function showModal(title, message) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalBody').innerText = message;
    var myModal = new bootstrap.Modal(document.getElementById('errorModal'));
    myModal.show();
}

// Ouvre la modale
document.getElementById('btnShowTechForm').onclick = function () {
    document.getElementById('techModal').classList.add('active');
    document.getElementById('techName').focus();
};

// Ferme la modale
function closeTechModal() {
    document.getElementById('techModal').classList.remove('active');
    document.getElementById('techForm').reset();
}
document.getElementById('closeTechModal').onclick = closeTechModal;

// Ferme si clic sur overlay (hors boîte)
document.getElementById('techModal').onclick = function (e) {
    if (e.target === this) closeTechModal();
};

// Ferme avec la touche Echap
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeTechModal();
});

// Soumission du formulaire
document.getElementById('techForm').onsubmit = function (e) {
    e.preventDefault();
    const nom = document.getElementById('techName').value.trim();
    const email = document.getElementById('techEmail').value.trim();

    fetch('ajouter_membre.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, email })
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                showNotification('success', 'Technicien ajouté avec succès !');
                closeTechModal();
                loadMembresEtDossiers();
            } else {
                alert('Erreur : ' + data.error);
            }
        })
        .catch(error => {
            showNotification('error', 'Erreur de communication avec le serveur');
            console.error(error);
        });
};

function updateProgress(dossierId, newProgress) {
    // Si progression à 100%, change aussi le statut côté client
    if (parseInt(newProgress, 10) === 100) {
        // Change la valeur du select statut dans la ligne du dossier
        const row = document.getElementById(`dossier-${dossierId}`);
        if (row) {
            const select = row.querySelector('select');
            if (select) select.value = "Clôturé";
        }
        updateStatut(dossierId, "Clôturé");
    }

    fetch('update_progress.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dossierId: dossierId, progress: newProgress })
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification('success', 'Progression mise à jour avec succès');
                showStats(); // Pour rafraîchir le Gantt si besoin
            } else {
                showNotification('error', 'Erreur lors de la mise a jour : ' + data.error);
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
            showNotification('error', 'Erreur de communication avec le serveur');
        });
}

function fetchDossiersRecents() {
    fetch('get_dossiers-recents.php')
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById('dossiersTable');
            tableBody.innerHTML = "";

            // Prend la bonne structure selon la réponse de l'API
            const dossiers = Array.isArray(data) ? data : (data.dossiers || []);
            const today = new Date();

            dossiers.forEach(dossier => {
                let alertBadge = '';
                let warningIcon = '';
                const dateLimite = dossier.date_limite ? new Date(dossier.date_limite) : null;

                // Badge rouge si en retard et pas clôturé
                if (dateLimite && dateLimite < today && dossier.statut !== 'Clôturé') {
                    alertBadge = `<span class="badge badge-danger" title="Dossier en retard" style="background:#e53935;color:#fff;margin-right:6px;">Retard</span>`;
                } else if (dateLimite && dossier.statut !== 'Clôturé') {
                    const diffJours = Math.ceil((dateLimite - today) / (1000 * 60 * 60 * 24));
                    if (diffJours >= 0 && diffJours <= 3) {
                        warningIcon = `<span title="Date limite proche" style="color:#ff9800;font-size:1.2em;vertical-align:middle;cursor:pointer;">&#9888;</span>`;
                    }
                }

                const row = document.createElement('tr');
                row.style.cursor = "pointer";
                row.onclick = function () { showRecentDossierDetail(dossier); };
                row.innerHTML = `
                    <td>${alertBadge}${warningIcon} ${dossier.titre}</td>
                    <td>${dossier.date_limite}</td>
                    <td>${dossier.statut}</td>
                `;
                tableBody.appendChild(row);
            });

            // Mets à jour la variable globale pour showDossierDetail
            dossiersData = dossiers;
        })
        .catch(error => console.error('Erreur:', error));
}

document.addEventListener("DOMContentLoaded", function () {
    fetchDossiersRecents();
});

function showStats() {
    hideAllSections();
    document.getElementById("home").classList.remove("d-none");

    fetch("get_stats-stat.php")
        .then(res => res.json())
        .then(stats => {
            if (Array.isArray(stats) && stats.length > 0) {
                const data = stats[0];
                afficherGraphique(data);
            }
        });

    fetch("get_dossiers.php")
        .then(res => res.json())
        .then(dossiers => {
            const selectedStatut = document.getElementById('filterGanttStatut')?.value || "";

            const tasks = dossiers
                .filter(d => d.date_limite && (selectedStatut === "" || d.statut === selectedStatut))
                .map(d => ({
                    id: d.id.toString(),
                    name: d.titre,
                    start: d.date_debut || d.date_limite,
                    end: d.date_limite,
                    progress: d.progress ? Number(d.progress) : 0,
                    custom_class: d.statut.toLowerCase().replaceAll(' ', '-')
                }));

            const ganttContainer = document.getElementById("gantt");
            ganttContainer.innerHTML = "";

            if (tasks.length === 0) {
                tasks.push({
                    id: "test",
                    name: "Aucune tâche",
                    start: "2025-06-10",
                    end: "2025-06-20",
                    progress: 50,
                    custom_class: "en-cours"
                });
            }

            new Gantt("#gantt", tasks);
        });
}


function afficherGraphique(stats) {
    const ctx = document.getElementById("statsChart").getContext("2d");
    if (window.myChart) window.myChart.destroy();

    window.myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['En cours', 'Clôturés', 'En étude'],
            datasets: [{
                label: 'Nombre de dossiers',
                data: [stats.en_cours, stats.clotures, stats.en_etude],
                backgroundColor: ['#ff9800', '#4caf50', '#2196f3']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: true, position: 'top' },
                tooltip: { enabled: true }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { precision: 0 }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeOutBounce'
            }
        }
    });
}

function exportChartAsPNG() {
    const canvas = document.getElementById("statsChart");
    const link = document.createElement("a");
    link.download = "statistiques.png";
    link.href = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
    link.click();
}

async function downloadPDF() {
    const table = document.getElementById("dossiersTable");
    if (!table) return alert("Aucune donnée à exporter.");

    const canvas = await html2canvas(table);
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");

    const width = 210;
    const pageHeight = 297;
    const height = (canvas.height * width) / canvas.width;
    let position = 10;

    pdf.addImage(imgData, "PNG", 0, position, width, height);
    pdf.save("dossiers.pdf");
}

function showNotification(type, message) {
    const container = document.getElementById('notification-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerText = message;

    container.appendChild(toast);

    // Disparition automatique après 4 secondes
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => container.removeChild(toast), 400);
    }, 4000);
}


function showModal(title, message) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalMessage').innerText = message;
    document.getElementById('customModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('customModal').style.display = 'none';
}

function showConfirm(message, onConfirm) {
    document.getElementById('confirmMessage').innerText = message;
    document.getElementById('confirmModal').style.display = 'flex';

    // Action si on clique sur "Supprimer"
    const okBtn = document.getElementById('confirmOkBtn');
    const cancelBtn = document.getElementById('confirmCancelBtn');

    // Nettoyage ancien event
    okBtn.onclick = () => {
        document.getElementById('confirmModal').style.display = 'none';
        onConfirm(); // Appelle ton action
    };

    cancelBtn.onclick = closeConfirm;
}

function closeConfirm() {
    document.getElementById('confirmModal').style.display = 'none';
}

document.querySelectorAll('.sidebar-fixed .nav-link').forEach(link => {
    link.addEventListener('click', function () {
        // Retire 'active' de tous les liens
        document.querySelectorAll('.sidebar-fixed .nav-link').forEach(l => l.classList.remove('active'));
        // Ajoute 'active' seulement sur le lien cliqué
        this.classList.add('active');
    });
});

function showLoader() {
    document.getElementById('global-loader').style.display = 'flex';
}
function hideLoader() {
    document.getElementById('global-loader').style.display = 'none';
}

// Exemple fetch
showLoader();
fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
    .then(data => {
        // ...traitement...
    })
    .finally(hideLoader);

// Exporter les dossiers en Excel
function exportDossiersExcel() {
    // Exemple basique : exporte le tableau HTML "dossiersTable"
    var wb = XLSX.utils.table_to_book(document.getElementById('dossiersTable'), { sheet: "Dossiers" });
    XLSX.writeFile(wb, "dossiers.xlsx");
}

// Importer des dossiers depuis Excel
function importDossiersExcel(event) {
    var file = event.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (e) {
        var data = new Uint8Array(e.target.result);
        var workbook = XLSX.read(data, { type: 'array' });
        var firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        var jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });

        // Envoie les données au serveur pour insertion en base
        fetch('import_dossiers.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ dossiers: jsonData })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    alert("Import réussi !");
                    fetchDossiers(); // Recharge la liste depuis la base
                } else {
                    alert("Erreur lors de l'import : " + data.error);
                }
            });
    };
    reader.readAsArrayBuffer(file);
}








