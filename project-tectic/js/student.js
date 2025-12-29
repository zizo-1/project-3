const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) window.location.href = 'index.html';

document.getElementById('welcome').innerText = "أهلاً " + currentUser.name;

function draw() {
    let comps = JSON.parse(localStorage.getItem('allCompetitions')) || [];
    const list = document.getElementById('studentCompList');
    list.innerHTML = comps.map((comp, index) => {
        const isJoined = comp.participants.some(p => p.email === currentUser.email);
        const isFull = comp.participants.length >= comp.max;
        return `
            <div class="col-md-4 mb-3">
                <div class="card p-3">
                    <h5>${comp.title}</h5>
                    <p class="small text-muted">المقاعد المتبقية: ${comp.max - comp.participants.length}</p>
                    <button class="btn btn-primary" ${isJoined || isFull ? 'disabled' : ''} onclick="join(${index})">
                        ${isJoined ? 'تم الاشتراك' : isFull ? 'مكتملة' : 'اشترك'}
                    </button>
                </div>
            </div>`;
    }).join('');
}

window.join = function(index) {
    let comps = JSON.parse(localStorage.getItem('allCompetitions')) || [];
    comps[index].participants.push(currentUser);
    localStorage.setItem('allCompetitions', JSON.stringify(comps));
    alert("تم الاشتراك!");
    draw();
};

draw();