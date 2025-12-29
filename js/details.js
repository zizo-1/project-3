const id = new URLSearchParams(window.location.search).get('id');
db.ref('competitions/' + id).on('value', snap => {
    const comp = snap.val();
    document.getElementById('compName').innerText = comp.title;
    const pTable = document.getElementById('partsTable');
    pTable.innerHTML = '';
    if(comp.participants) Object.values(comp.participants).forEach(p => pTable.innerHTML += `<tr><td>${p.name}</td></tr>`);
    const bBody = document.getElementById('bracketTable');
    bBody.innerHTML = '';
    if(comp.matches) comp.matches.forEach((m, i) => {
        bBody.innerHTML += `<tr>
            <td>${m.p1}</td>
            <td><input type="number" class="score-input" value="${m.s1}" onchange="upd(${i}, 's1', this.value)"></td>
            <td><input type="number" class="score-input" value="${m.s2}" onchange="upd(${i}, 's2', this.value)"></td>
            <td>${m.p2}</td>
            <td style="color:lime">${m.winner || '-'}</td>
        </tr>`;
    });
});
function generateBracket() {
    db.ref('competitions/' + id).once('value', snap => {
        const parts = Object.values(snap.val().participants || {});
        parts.sort(() => Math.random() - 0.5);
        let matches = [];
        for(let i=0; i<parts.length; i+=2) {
            matches.push({ p1: parts[i].name, p2: parts[i+1]?.name || "صعود تلقائي", s1:0, s2:0, winner: parts[i+1] ? "" : parts[i].name });
        }
        db.ref(`competitions/${id}/matches`).set(matches);
    });
}
window.upd = function(idx, field, val) {
    db.ref(`competitions/${id}/matches/${idx}`).once('value', snap => {
        let m = snap.val(); m[field] = parseInt(val);
        m.winner = m.s1 > m.s2 ? m.p1 : (m.s2 > m.s1 ? m.p2 : "");
        db.ref(`competitions/${id}/matches/${idx}`).set(m);
    });
}