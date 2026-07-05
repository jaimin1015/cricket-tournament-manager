// ======================================
// PLAYERS MODULE
// FINAL VERSION
// PART 1
// ======================================

// ----------------------------
// Elements
// ----------------------------
const teamSelect = document.getElementById("teamSelect");
const addPlayerBtn = document.getElementById("addPlayerBtn");
const playerModal = document.getElementById("playerModal");
const closePlayerModal = document.getElementById("closePlayerModal");
const savePlayerBtn = document.getElementById("savePlayer");
const playerContainer = document.getElementById("playerContainer");

// ----------------------------
// Load Teams
// ----------------------------
function loadTeams(){

    if(!teamSelect) return;

    const teams =
    JSON.parse(localStorage.getItem("teams")) || [];

    teamSelect.innerHTML =
    '<option value="">Select Team</option>';

    teams.forEach(team=>{

        teamSelect.innerHTML +=
        `<option value="${team.name}">
            ${team.name}
        </option>`;

    });

}

// ----------------------------
// Modal
// ----------------------------
if(addPlayerBtn){

    addPlayerBtn.onclick=()=>{

        if(teamSelect.value===""){

            alert("Please select a team first.");

            return;

        }

        playerModal.style.display="flex";

    };

}

if(closePlayerModal){

    closePlayerModal.onclick=()=>{

        playerModal.style.display="none";

    };

}

window.addEventListener("click",function(e){

    if(e.target===playerModal){

        playerModal.style.display="none";

    }

});

// ----------------------------
// Load Players
// ----------------------------
function loadPlayers(){

    if(!playerContainer) return;

    const selectedTeam=teamSelect.value;

    playerContainer.innerHTML="";

    if(selectedTeam===""){

        playerContainer.innerHTML=
        "<h3>Select Team First</h3>";

        return;

    }

    const players=
    JSON.parse(localStorage.getItem("players")) || [];

    const teamPlayers=
    players.filter(player=>player.team===selectedTeam);

    if(teamPlayers.length===0){

        playerContainer.innerHTML=
        "<h3>No Players Added</h3>";

        return;

    }

    teamPlayers.forEach((player,index)=>{

        playerContainer.innerHTML+=`

        <div class="player-card">

            <h2>${player.name}</h2>

            <p>👕 Jersey : ${player.jersey}</p>

            <p>🏏 ${player.batting}</p>

            <p>🎯 ${player.bowling}</p>

            <p>${player.captain ? "👑 Captain" : ""}</p>

            <p>${player.viceCaptain ? "⭐ Vice Captain" : ""}</p>

            <p>${player.keeper ? "🧤 Wicket Keeper" : ""}</p>

            <button onclick="deletePlayer(${index})">

                Delete

            </button>

        </div>

        `;

    });

}

// ----------------------------
// Events
// ----------------------------
if(teamSelect){

    teamSelect.addEventListener("change",loadPlayers);

}

// Initial Load
loadTeams();
// ======================================
// FINAL PART 2
// SAVE PLAYER + VALIDATION
// ======================================

if(savePlayerBtn){

savePlayerBtn.onclick=function(){

    if(teamSelect.value===""){

        alert("Please select a team first.");
        return;

    }

    const player={

        team:teamSelect.value,

        name:document.getElementById("playerName").value.trim(),

        jersey:document.getElementById("jerseyNumber").value.trim(),

        batting:document.getElementById("battingStyle").value,

        bowling:document.getElementById("bowlingStyle").value,

        captain:document.getElementById("isCaptain").checked,

        viceCaptain:document.getElementById("isViceCaptain").checked,

        keeper:document.getElementById("isKeeper").checked

    };

    // -------------------
    // Basic Validation
    // -------------------

    if(player.name===""){

        alert("Enter Player Name");
        return;

    }

    if(player.jersey===""){

        alert("Enter Jersey Number");
        return;

    }

    if(player.batting===""){

        alert("Select Batting Style");
        return;

    }

    if(player.bowling===""){

        alert("Select Bowling Style");
        return;

    }

    let players=
    JSON.parse(localStorage.getItem("players")) || [];

    const teamPlayers=
    players.filter(p=>p.team===player.team);

    // -------------------
    // Max 11 Players
    // -------------------

    if(teamPlayers.length>=11){

        alert("Maximum 11 players allowed.");

        return;

    }

    // -------------------
    // Duplicate Name
    // -------------------

    if(teamPlayers.some(p=>
        p.name.toLowerCase()===player.name.toLowerCase()
    )){

        alert("Player already exists.");

        return;

    }

    // -------------------
    // Duplicate Jersey
    // -------------------

    if(teamPlayers.some(p=>
        p.jersey===player.jersey
    )){

        alert("Jersey Number already used.");

        return;

    }

    // -------------------
    // Captain Check
    // -------------------

    if(player.captain &&
       teamPlayers.some(p=>p.captain)){

        alert("Captain already selected.");

        return;

    }

    // -------------------
    // Vice Captain Check
    // -------------------

    if(player.viceCaptain &&
       teamPlayers.some(p=>p.viceCaptain)){

        alert("Vice Captain already selected.");

        return;

    }

    // -------------------
    // Keeper Check
    // -------------------

    if(player.keeper &&
       teamPlayers.some(p=>p.keeper)){

        alert("Wicket Keeper already selected.");

        return;

    }

    // -------------------
    // Save
    // -------------------

    players.push(player);

    localStorage.setItem(
        "players",
        JSON.stringify(players)
    );

    // Reset Form

    document.getElementById("playerName").value="";

    document.getElementById("jerseyNumber").value="";

    document.getElementById("battingStyle").value="";

    document.getElementById("bowlingStyle").value="";

    document.getElementById("isCaptain").checked=false;

    document.getElementById("isViceCaptain").checked=false;

    document.getElementById("isKeeper").checked=false;

    playerModal.style.display="none";

    loadPlayers();

};
}
// ======================================
// FINAL PART 3
// DELETE + EDIT READY + UTILITIES
// ======================================

// ----------------------------
// Delete Player
// ----------------------------
function deletePlayer(index){

    if(!confirm("Delete this player?")){
        return;
    }

    const selectedTeam = teamSelect.value;

    let players =
    JSON.parse(localStorage.getItem("players")) || [];

    const teamPlayers =
    players.filter(player=>player.team===selectedTeam);

    const playerToDelete = teamPlayers[index];

    players = players.filter(player => !(
        player.team===playerToDelete.team &&
        player.name===playerToDelete.name &&
        player.jersey===playerToDelete.jersey
    ));

    localStorage.setItem(
        "players",
        JSON.stringify(players)
    );

    loadPlayers();

}

// ----------------------------
// Edit Player
// (Future Ready)
// ----------------------------
function editPlayer(index){

    alert("Edit Player module will be added in Version 2.");

}

// ----------------------------
// Clear Form
// ----------------------------
function clearPlayerForm(){

    document.getElementById("playerName").value="";

    document.getElementById("jerseyNumber").value="";

    document.getElementById("battingStyle").value="";

    document.getElementById("bowlingStyle").value="";

    document.getElementById("isCaptain").checked=false;

    document.getElementById("isViceCaptain").checked=false;

    document.getElementById("isKeeper").checked=false;

}

// ----------------------------
// Close Popup After Save
// ----------------------------
function closePlayerPopup(){

    playerModal.style.display="none";

    clearPlayerForm();

}

// ----------------------------
// Reload When Team Changes
// ----------------------------
if(teamSelect){

    teamSelect.addEventListener("change",function(){

        loadPlayers();

    });

}

// ----------------------------
// Initialize
// ----------------------------
loadTeams();

if(teamSelect.value!==""){

    loadPlayers();

}

