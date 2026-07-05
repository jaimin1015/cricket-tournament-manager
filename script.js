const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const organizer = document.getElementById("organizer").value.trim();
        const mobile = document.getElementById("mobile").value.trim();
        const password = document.getElementById("password").value.trim();

        if(organizer==="" || mobile==="" || password===""){

            alert("Please fill all fields.");

            return;

        }

        localStorage.setItem("organizer",organizer);
        localStorage.setItem("mobile",mobile);

        window.location.href="admin.html";

    });

}/*==========================
TOURNAMENT POPUP
==========================*/

const createBtn=document.getElementById("createTournamentBtn");

const modal=document.getElementById("tournamentModal");

const closeModal=document.getElementById("closeModal");
if(createBtn && modal){

    createBtn.onclick=function(){

        modal.style.display="flex";

    };

}

if(closeModal && modal){

    closeModal.onclick=function(){

        modal.style.display="none";

    };

}
if(createBtn){

createBtn.onclick=function(){

modal.style.display="flex";

}

}

if(closeModal){

closeModal.onclick=function(){

modal.style.display="none";

}

}

window.onclick=function(e){

if(e.target===modal){

modal.style.display="none";

}

}// Dashboard Name
const adminName = document.getElementById("adminName");

if (adminName) {
    adminName.textContent = localStorage.getItem("organizer") || "Admin";
}

// Logout
function logout() {
    localStorage.removeItem("organizer");
    localStorage.removeItem("mobile");
    window.location.href = "login.html";
}// ==========================
// Tournament Save System
// ==========================

const saveTournamentBtn = document.getElementById("saveTournament");
const tournamentList = document.getElementById("tournamentList");

function loadTournaments(){

    if(!tournamentList) return;

    const tournaments =
        JSON.parse(localStorage.getItem("tournaments")) || [];

    tournamentList.innerHTML = "";

    tournaments.forEach((tournament,index)=>{

        tournamentList.innerHTML += `

        <div class="tournament-card">

            <h3>${tournament.name}</h3>

            <p><b>Ground:</b> ${tournament.ground}</p>

            <p><b>Overs:</b> ${tournament.overs}</p>

            <p><b>Ball:</b> ${tournament.ball}</p>

            <div class="card-buttons">

                <button class="open-btn"
onclick="openTournament(${index})">
Open
</button>

                <button class="delete-btn"
                onclick="deleteTournament(${index})">

                    Delete

                </button>

            </div>

        </div>

        `;

    });

}

if(saveTournamentBtn){

saveTournamentBtn.onclick=function(){

    const tournament={

        name:document.getElementById("tournamentName").value,

        ground:document.getElementById("groundName").value,

        overs:document.getElementById("overs").value,

        ball:document.getElementById("ballType").value

    };

    if(tournament.name===""){

        alert("Tournament Name Required");

        return;

    }

   const tournaments =
JSON.parse(localStorage.getItem("tournaments")) || [];

// Duplicate Tournament Check
const alreadyExists = tournaments.some(existingTournament =>
    existingTournament.name.trim().toLowerCase() ===
    tournament.name.trim().toLowerCase()
);

if(alreadyExists){

    alert("❌ Tournament already exists.");

    return;

}

tournaments.push(tournament);

localStorage.setItem(
    "tournaments",
    JSON.stringify(tournaments)
);

    modal.style.display="none";

    loadTournaments();

}

}

function deleteTournament(index){

const tournaments=
JSON.parse(localStorage.getItem("tournaments")) || [];

tournaments.splice(index,1);

localStorage.setItem(
"tournaments",
JSON.stringify(tournaments)
);

loadTournaments();

}

loadTournaments();
function openTournament(index){

const tournaments=
JSON.parse(localStorage.getItem("tournaments")) || [];

localStorage.setItem(
"currentTournament",
JSON.stringify(tournaments[index])
);

window.location.href="tournament.html";

}
const currentTournament=
JSON.parse(localStorage.getItem("currentTournament"));

const tournamentTitle=
document.getElementById("tournamentTitle");

const groundTitle=
document.getElementById("groundTitle");

if(currentTournament && tournamentTitle){

tournamentTitle.textContent=currentTournament.name;

groundTitle.textContent=currentTournament.ground;

}
//========================
// TEAM MODULE
//========================

const addTeamBtn=document.getElementById("addTeamBtn");

const teamModal=document.getElementById("teamModal");

const closeTeamModal=document.getElementById("closeTeamModal");

const saveTeam=document.getElementById("saveTeam");

const teamContainer=document.getElementById("teamContainer");

if(addTeamBtn){

addTeamBtn.onclick=()=>{

teamModal.style.display="flex";

};

}

if(closeTeamModal){

closeTeamModal.onclick=()=>{

teamModal.style.display="none";

};

}

function loadTeams(){

if(!teamContainer) return;

const teams=

JSON.parse(localStorage.getItem("teams")) || [];

teamContainer.innerHTML="";

teams.forEach((team,index)=>{

teamContainer.innerHTML+=`

<div class="teamCard">

<h2>${team.name}</h2>

<p>👑 Captain : ${team.captain}</p>

<p>🧢 Coach : ${team.coach}</p>

<div class="teamBtns">

<button
class="deleteTeam"

onclick="deleteTeam(${index})">

Delete

</button>

</div>

</div>

`;

});

}

if(saveTeam){

saveTeam.onclick=function(){

const team={

name:document.getElementById("teamName").value,

captain:document.getElementById("captainName").value,

coach:document.getElementById("coachName").value,

color:document.getElementById("teamColor").value

};

if(team.name==""){

alert("Enter Team Name");

return;

}

const teams =
JSON.parse(localStorage.getItem("teams")) || [];

// Duplicate Team Check
const alreadyExists = teams.some(existingTeam =>
    existingTeam.name.trim().toLowerCase() ===
    team.name.trim().toLowerCase()
);

if (alreadyExists) {
    alert("❌ Team already exists.");
    return;
}

teams.push(team);

localStorage.setItem(
    "teams",
    JSON.stringify(teams)
);

teamModal.style.display="none";

loadTeams();

};

}

function deleteTeam(index){

const teams=

JSON.parse(localStorage.getItem("teams")) || [];

teams.splice(index,1);

localStorage.setItem(

"teams",

JSON.stringify(teams)

);

loadTeams();

}

loadTeams();
// ===============================
// MATCH MODULE PART 1
// ===============================

const team1=document.getElementById("team1");
const team2=document.getElementById("team2");
const tossWinner=document.getElementById("tossWinner");

function loadMatchTeams(){

    if(!team1) return;

    const teams=
    JSON.parse(localStorage.getItem("teams")) || [];

    team1.innerHTML='<option value="">Select Team</option>';
    team2.innerHTML='<option value="">Select Team</option>';
    tossWinner.innerHTML='<option value="">Select Team</option>';

    teams.forEach(team=>{

        team1.innerHTML+=
        `<option>${team.name}</option>`;

        team2.innerHTML+=
        `<option>${team.name}</option>`;

        tossWinner.innerHTML+=
        `<option>${team.name}</option>`;

    });

}

loadMatchTeams();
//=========================
// MATCH SAVE
//=========================

const createMatchBtn=document.getElementById("createMatchBtn");
const matchList=document.getElementById("matchList");

function loadMatches(){

if(!matchList) return;

const matches=
JSON.parse(localStorage.getItem("matches")) || [];

matchList.innerHTML="";

matches.forEach((match,index)=>{

matchList.innerHTML+=`

<div class="matchCard">

<h3>${match.team1} vs ${match.team2}</h3>

<p>Overs : ${match.overs}</p>

<p>Toss : ${match.toss}</p>

<p>Decision : ${match.decision}</p>

<div class="matchButtons">

<button
class="startMatchBtn"

onclick="openScore(${index})">

Start

</button>

<button
class="deleteMatchBtn"

onclick="deleteMatch(${index})">

Delete

</button>

</div>

</div>

`;

});

}

if(createMatchBtn){

createMatchBtn.onclick=function(){

const match={

team1:team1.value,

team2:team2.value,

overs:document.getElementById("matchOvers").value,

toss:tossWinner.value,

decision:document.getElementById("decision").value

};

if(match.team1=="" || match.team2==""){

    alert("Select both teams");

    return;

}

if(match.team1 === match.team2){

    alert("❌ Team 1 and Team 2 cannot be same.");

    return;

}

if(match.overs=="" || Number(match.overs)<=0){

    alert("❌ Please enter valid overs.");

    return;

}

if(match.toss==""){

    alert("❌ Please select Toss Winner.");

    return;

}

const matches=
JSON.parse(localStorage.getItem("matches")) || [];

matches.push(match);

localStorage.setItem(

"matches",

JSON.stringify(matches)

);

loadMatches();

alert("Match Created Successfully");
};

team1.value = "";
team2.value = "";
document.getElementById("matchOvers").value = "";
tossWinner.value = "";
document.getElementById("decision").value = "Bat First";

loadMatches();

}

function deleteMatch(index){

const matches=
JSON.parse(localStorage.getItem("matches")) || [];

matches.splice(index,1);

localStorage.setItem(

"matches",

JSON.stringify(matches)

);

loadMatches();

}

function openScore(index){

const matches=
JSON.parse(localStorage.getItem("matches")) || [];

localStorage.setItem(

"currentMatch",

JSON.stringify(matches[index])

);

window.location.href="score.html";

}

//==========================
// LIVE SCORING PART 1
//==========================

const currentMatch=
JSON.parse(localStorage.getItem("currentMatch"));

const title=document.getElementById("matchTitle");

const runBox=document.getElementById("runs");

const wicketBox=document.getElementById("wickets");

const overBox=document.getElementById("overs");

const crrBox=document.getElementById("crr");

let runs=0;

let wickets=0;

let balls=0;

let history=[];

if(currentMatch && title){

title.innerHTML=

currentMatch.team1+

" vs "+

currentMatch.team2;

}

function refresh(){

    if(!runBox || !wicketBox || !overBox || !crrBox){
        return;
    }

    runBox.innerHTML = runs;
wicketBox.innerHTML=wickets;

let over=

Math.floor(balls/6)+"."+(balls%6);

overBox.innerHTML=over;

let ovs=balls/6;

if(ovs==0){

crrBox.innerHTML="0.00";

}else{

crrBox.innerHTML=

(runs/ovs).toFixed(2);

}

}

function addRun(run){

history.push({

r:runs,

w:wickets,

b:balls

});

runs+=run;

balls++;

refresh();

}

function wicket(){

history.push({

r:runs,

w:wickets,

b:balls

});

wickets++;

balls++;

refresh();

}

function undo(){

if(history.length==0) return;

let last=history.pop();

runs=last.r;

wickets=last.w;

balls=last.b;
if(runBox && wicketBox && overBox && crrBox){
    refresh();
}
refresh();

}

refresh();
