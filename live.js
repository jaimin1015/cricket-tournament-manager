// ======================================
// LIVE SCORE VIEW
// PART 1
// ======================================

// ----------------------------
// Elements
// ----------------------------
const title =
document.getElementById("matchTitle");

const runBox =
document.getElementById("runs");

const wicketBox =
document.getElementById("wickets");

const overBox =
document.getElementById("overs");

const crrBox =
document.getElementById("crr");

const targetBox =
document.getElementById("target");

const lastBallBox =
document.getElementById("lastBall");

const thisOverBox =
document.getElementById("thisOver");

const statusBox =
document.getElementById("matchStatus");


// ----------------------------
// Load Live Score
// ----------------------------
function loadLiveScore(){

    const match =
    JSON.parse(
    localStorage.getItem("currentMatch"));

    const score =
    JSON.parse(
    localStorage.getItem("liveScore"));

    if(!match || !score){

        if(statusBox){

            statusBox.innerHTML =
            "No Live Match";

        }

        return;

    }

    // Match Name
    title.innerHTML =
    match.team1 +
    " vs " +
    match.team2;

    // Score
    runBox.innerHTML =
    score.runs || 0;

    wicketBox.innerHTML =
    score.wickets || 0;

    // Overs
    overBox.innerHTML =
    Math.floor(score.balls/6)
    +
    "."
    +
    (score.balls%6);

    // Target
    targetBox.innerHTML =
    score.target || "--";

    // Last Ball
    lastBallBox.innerHTML =
    score.lastBall || "-";

    // This Over
    thisOverBox.innerHTML =
    (score.overHistory || [])
    .slice(-6)
    .join(" ");

    // CRR
    let ovs =
    score.balls/6;

    if(ovs===0){

        crrBox.innerHTML =
        "0.00";

    }else{

        crrBox.innerHTML =
        (score.runs/ovs)
        .toFixed(2);

    }

}
// ======================================
// PART 2
// MATCH STATUS + AUTO UPDATE
// ======================================

// ----------------------------
// Match Status
// ----------------------------
function updateStatus(){

    const match =
    JSON.parse(localStorage.getItem("currentMatch"));

    const score =
    JSON.parse(localStorage.getItem("liveScore"));

    if(!match || !score){

        statusBox.innerHTML =
        "No Match Running";

        return;

    }

    // First Innings
    if(score.target=="--"){

        statusBox.innerHTML =
        match.team1 +
        " is Batting";

        return;

    }

    // Second Innings
    let totalBalls =
    parseInt(match.overs)*6;

    let ballsLeft =
    totalBalls-score.balls;

    let runsNeed =
    score.target-score.runs;

    if(score.runs>=score.target){

        statusBox.innerHTML =
        "🏆 " +
        match.team2 +
        " Won";

        return;

    }

    if(ballsLeft<=0){

        statusBox.innerHTML =
        "🏆 " +
        match.team1 +
        " Won";

        return;

    }

    statusBox.innerHTML =
    match.team2+
    " need "+
    runsNeed+
    " runs in "+
    ballsLeft+
    " balls";

}

// ----------------------------
// Auto Refresh
// ----------------------------
function refreshLive(){

    loadLiveScore();

    updateStatus();

}

// ----------------------------
// Refresh Every 2 Seconds
// ----------------------------
refreshLive();

setInterval(function(){

    refreshLive();

},2000);