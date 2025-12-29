// 1. إعدادات البيانات
let competitions = JSON.parse(localStorage.getItem('allCompetitions')) || [];
const pModal = new bootstrap.Modal(document.getElementById('participantsModal'));
let currentCompIndex = null;

// 2. عرض كروت البطولات
function displayCompetitions() {
    const list = document.getElementById('competitionsList');
    if (!list) return;
    list.innerHTML = '';

    competitions.forEach((comp, index) => {
        const pCount = comp.participants ? comp.participants.length : 0;
        const isClosed = comp.status === 'closed' || pCount >= comp.max;

        list.innerHTML += `
            <div class="col-md-6 mb-3">
                <div class="card shadow-sm h-100">
                    <div class="card-body">
                        <div class="d-flex justify-content-between mb-2">
                            <h6 class="fw-bold text-primary">${comp.title}</h6>
                            <span class="badge ${isClosed ? 'bg-danger' : 'bg-success'}">${isClosed ? 'مغلق' : 'مفتوح'}</span>
                        </div>
                        <p class="small text-muted mb-2 text-truncate">${comp.desc}</p>
                        <p class="small mb-2">👥 العدد: ${pCount} / ${comp.max}</p>
                        <div class="d-grid gap-2">
                            <button class="btn btn-primary btn-sm" onclick="viewCompDetails(${index})">إدارة البطولة</button>
                            <button class="btn btn-outline-secondary btn-sm" onclick="toggleStatus(${index})">قفل/فتح التسجيل</button>
                            <button class="btn btn-danger btn-sm" onclick="deleteComp(${index})">حذف</button>
                        </div>
                    </div>
                </div>
            </div>`;
    });
}

// 3. إضافة بطولة جديدة
document.getElementById('addCompForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const newComp = {
        title: document.getElementById('compTitle').value,
        desc: document.getElementById('compDesc').value,
        date: document.getElementById('compDate').value,
        max: parseInt(document.getElementById('maxParticipants').value),
        status: 'open',
        participants: []
    };
    competitions.push(newComp);
    localStorage.setItem('allCompetitions', JSON.stringify(competitions));
    this.reset();
    displayCompetitions();
});

// 4. فتح المودال والتحكم بالأقسام
window.viewCompDetails = function(index) {
    currentCompIndex = index;
    const comp = competitions[index];
    document.getElementById('modalTitle').innerText = "إدارة بطولة: " + comp.title;
    
    const tbody = document.getElementById('participantsTableBody');
    tbody.innerHTML = comp.participants.map(p => `<tr><td>${p.name}</td><td>${p.idNumber}</td><td>${p.email}</td></tr>`).join('') || '<tr><td colspan="3" class="text-center">لا يوجد مشتركين</td></tr>';
    
    showSection('list');
    pModal.show();
};

window.showSection = function(type) {
    document.getElementById('listSection').classList.toggle('d-none', type !== 'list');
    document.getElementById('bracketSection').classList.toggle('d-none', type !== 'bracket');
};

// 5. توليد الدور الأول (Random)
window.generateMatches = function() {
    const comp = competitions[currentCompIndex];
    let players = [...comp.participants];
    if (players.length < 2) return alert("العدد غير كافٍ للمباريات!");

    players.sort(() => Math.random() - 0.5);
    renderBracketTable(players, "الدور الأول");
};

// 6. تصعيد الفائزين للدور التالي حتى إعلان البطل
window.generateNextRound = function() {
    const winnerCells = document.querySelectorAll('.winner-name');
    let winners = [];
    
    winnerCells.forEach(cell => {
        const name = cell.innerText.trim();
        if (name !== "-" && name !== "" && name !== "خروج") {
            winners.push({ name: name });
        }
    });

    if (winners.length === 0) {
        return alert("يرجى تحديد الفائزين أولاً بكلمة 'فوز'");
    }

    // إذا تبقى لاعب واحد فقط، فهو البطل النهائي
    if (winners.length === 1) {
        const tbody = document.getElementById('bracketTableBody');
        tbody.innerHTML = `
            <tr class="final-winner-row">
                <td colspan="5" class="fw-bold text-center">🏆 البطل النهائي للبطولة 🏆</td>
                <td class="fw-bold text-center">${winners[0].name}</td>
            </tr>`;
        return;
    }

    renderBracketTable(winners, "دور جديد");
};

// 7. وظيفة رسم الجدول
function renderBracketTable(list, roundName) {
    const tbody = document.getElementById('bracketTableBody');
    tbody.innerHTML = '';
    
    for (let i = 0; i < list.length; i += 2) {
        let p1 = list[i];
        let p2 = list[i + 1];

        if (p2) {
            tbody.innerHTML += `
                <tr>
                    <td>${roundName}</td>
                    <td class="fw-bold">${p1.name}</td>
                    <td><input type="text" class="form-control form-control-sm text-center" placeholder="فوز" oninput="processWinner(this, '${p1.name}')"></td>
                    <td class="fw-bold">${p2.name}</td>
                    <td><input type="text" class="form-control form-control-sm text-center" placeholder="فوز" oninput="processWinner(this, '${p2.name}')"></td>
                    <td class="winner-name">-</td>
                </tr>`;
        } else {
            tbody.innerHTML += `
                <tr class="table-warning">
                    <td>${roundName}</td>
                    <td class="fw-bold">${p1.name}</td>
                    <td colspan="3" class="small text-muted">صعود تلقائي (عدد فردي)</td>
                    <td class="winner-name text-success fw-bold">${p1.name}</td>
                </tr>`;
        }
    }
    showSection('bracket');
}

// 8. معالجة كلمة "فوز" لتصعيد اللاعب
window.processWinner = function(input, playerName) {
    const row = input.closest('tr');
    const winnerCell = row.querySelector('.winner-name');
    const val = input.value.trim();

    if (val === "فوز" || val === "فائز") {
        winnerCell.innerText = playerName;
        row.classList.add('table-success');
    } else {
        winnerCell.innerText = "-";
        row.classList.remove('table-success');
    }
};

// 9. وظائف عامة
window.toggleStatus = function(index) {
    competitions[index].status = (competitions[index].status === 'closed' ? 'open' : 'closed');
    localStorage.setItem('allCompetitions', JSON.stringify(competitions));
    displayCompetitions();
};

window.deleteComp = function(index) {
    if(confirm("هل أنت متأكد من الحذف؟")) {
        competitions.splice(index, 1);
        localStorage.setItem('allCompetitions', JSON.stringify(competitions));
        displayCompetitions();
    }
};

displayCompetitions();