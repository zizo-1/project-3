db.ref('competitions').on('value', snap => {
    const list = document.getElementById('competitionsList');
    list.innerHTML = '';
    const data = snap.val();
    for(let id in data) {
        list.innerHTML += `
        <div class="comp-item">
            <p class="name">${data[id].title}</p>
            <div>
                <a class="a" href="tournament_details.html?id=${id}" style=" text-decoration:none; margin-left:10px;  margin-left: 300px;">إدارة</a>
                <button onclick="setWinner('${id}')" style="background:gold; border:none; border-radius:4px; cursor:pointer; margin-left: 100px; padding: 7px;">🏆 تتويج</button>
                <button onclick="deleteComp('${id}')" style="background:red; color:white; border:none; border-radius:4px; cursor:pointer;padding: 7px;">حذف</button>
            </div>
        </div>`;
    }
});
document.getElementById('addCompForm').onsubmit = function(e){
    e.preventDefault();
    db.ref('competitions').push({
        title: document.getElementById('compTitle').value,
        desc: document.getElementById('compDesc').value,
        max: document.getElementById('maxParticipants').value
    });
    this.reset();
};
function deleteComp(id) { if(confirm("حذف؟")) db.ref('competitions/'+id).remove(); }
window.setWinner = function(id) {
    const name = prompt("اسم الطالب الفائز النهائي:");
    if(name) db.ref(`competitions/${id}/finalWinner`).set(name);
}