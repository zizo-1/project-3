const user = JSON.parse(localStorage.getItem('currentUser'));
if(!user) window.location.href = 'index.html';
document.getElementById('welcome').innerText = "مرحباً: " + user.name;
db.ref('competitions').on('value', snap => {
    const list = document.getElementById('studentCompList');
    list.innerHTML = '';
    const data = snap.val();
    for(let id in data) {
        const comp = data[id];
        const isJoined = comp.participants && Object.values(comp.participants).some(p => p.email === user.email);
        let matchesHTML = '';
        if(comp.matches) comp.matches.forEach(m => {
            matchesHTML += `<div class="match-row"><span>${m.p1}</span> <span class="score-badge">${m.s1} - ${m.s2}</span> <span>${m.p2}</span></div>`;
        });
        let certBtn = (comp.finalWinner === user.name) ? `<a href="certificate.html?id=${id}" class="cert-btn">🎓 تحميل الشهادة</a>` : '';
        list.innerHTML += `<div class="comp-card">
            <h3>${comp.title}</h3><p>${comp.desc || ''}</p>
            ${matchesHTML}${certBtn}
            <button onclick="join('${id}')" class="btn-join" ${isJoined ? 'disabled' : ''}>${isJoined ? 'أنت مشترك' : 'اشترك الآن'}</button>
        </div>`;
    }
});
window.join = function(id) { db.ref(`competitions/${id}/participants`).push(user); }