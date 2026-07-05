// ======================================
// CRICKET TOURNAMENT MANAGER
// SCORE ENGINE V1
// PART 1
// ======================================

// ----------------------------
// MATCH
// ----------------------------
const currentMatch =
JSON.parse(localStorage.getItem("currentMatch"));


// ----------------------------
// ELEMENTS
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

const thisOverBox =
document.getElementById("thisOver");

const lastBallBox =
document.getElementById("lastBall");


// ----------------------------
// VARIABLES
// ----------------------------
let runs = 0;

let wickets = 0;

let balls = 0;

let innings = 1;

let target = "--";

let winner = "";

let history = [];

let overHistory = [];

let lastBall = "-";


// ----------------------------
// MATCH TITLE
// ----------------------------
if(currentMatch && title){

title.innerHTML =
currentMatch.team1 +
" vs " +
currentMatch.team2;

}


// ----------------------------
// LOAD SAVED SCORE
// ----------------------------
const saved =
JSON.parse(localStorage.getItem("liveScore"));

if(saved){

runs =
saved.runs || 0;

wickets =
saved.wickets || 0;

balls =
saved.balls || 0;

innings =
saved.innings || 1;

target =
saved.target || "--";

winner =
saved.winner || "";

overHistory =
saved.overHistory || [];

lastBall =
saved.lastBall || "-";

}


// ----------------------------
// SAVE SCORE
// ----------------------------
function saveScore(){

localStorage.setItem(

"liveScore",

JSON.stringify({

runs,

wickets,

balls,

innings,

target,

winner,

overHistory,

lastBall

})

);

}


// ----------------------------
// REFRESH SCREEN
// ----------------------------
function refresh(){

runBox.innerHTML = runs;

wicketBox.innerHTML = wickets;

let over =
Math.floor(balls/6)
+
"."
+
(balls%6);

overBox.innerHTML = over;

targetBox.innerHTML = target;

let ovs =
balls/6;

if(ovs==0){

crrBox.innerHTML="0.00";

}else{

crrBox.innerHTML =
(runs/ovs).toFixed(2);

}

lastBallBox.innerHTML =
lastBall;

thisOverBox.innerHTML =
overHistory
.slice(-6)
.join(" ");

saveScore();

}

refresh();
// ======================================
// PART 2
// RUNS + EXTRAS + WICKET + UNDO
// ======================================

function pushHistory(){

    history.push({

        runs:runs,

        wickets:wickets,

        balls:balls,

        innings:innings,

        target:target,

        winner:winner,

        lastBall:lastBall,

        overHistory:[...overHistory]

    });

}

// ----------------------------
// NORMAL RUN
// ----------------------------
function addRun(run){

    pushHistory();

    runs += run;

    balls++;

    lastBall = run.toString();

    overHistory.push(lastBall);

    refresh();

}

// ----------------------------
// WICKET
// ----------------------------
function wicket(){

    pushHistory();

    wickets++;

    balls++;

    lastBall = "W";

    overHistory.push("W");

    refresh();

}

// ----------------------------
// WIDE
// ----------------------------
function wide(){

    pushHistory();

    runs++;

    lastBall="WD";

    overHistory.push("WD");

    refresh();

}

// ----------------------------
// NO BALL
// ----------------------------
function noBall(){

    pushHistory();

    runs++;

    lastBall="NB";

    overHistory.push("NB");

    refresh();

}

// ----------------------------
// BYE
// ----------------------------
function bye(){

    pushHistory();

    runs++;

    balls++;

    lastBall="B";

    overHistory.push("B");

    refresh();

}

// ----------------------------
// LEG BYE
// ----------------------------
function legBye(){

    pushHistory();

    runs++;

    balls++;

    lastBall="LB";

    overHistory.push("LB");

    refresh();

}

// ----------------------------
// UNDO
// ----------------------------
function undo(){

    if(history.length===0){

        return;

    }

    let last=history.pop();

    runs=last.runs;

    wickets=last.wickets;

    balls=last.balls;

    innings=last.innings;

    target=last.target;

    winner=last.winner;

    lastBall=last.lastBall;

    overHistory=[...last.overHistory];

    refresh();

}
// ======================================
// PART 3
// INNINGS + TARGET + WINNER
// ======================================

// End Innings
function endInnings(){

    if(innings===1){

        target = runs + 1;

        innings = 2;

        runs = 0;

        wickets = 0;

        balls = 0;

        overHistory = [];

        lastBall = "-";

        alert(
            currentMatch.team2 +
            " needs " +
            target +
            " runs to win."
        );

        refresh();

        return;

    }

    finishMatch();

}


// Finish Match
function finishMatch(){

    let message="";

    if(innings===1){

        alert("Please finish First Innings.");

        return;

    }

    if(runs >= target){

        winner=currentMatch.team2;

        message=currentMatch.team2+" Won 🎉";

    }

    else if(runs==target-1){

        winner="Tie";

        message="Match Tied";

    }

    else{

        winner=currentMatch.team1;

        let remain=target-runs-1;

        message=currentMatch.team1+
        " Won by "+
        remain+
        " Runs";

    }

    saveResult(message);

}


// Save Result
function saveResult(result){

    let matches=
    JSON.parse(localStorage.getItem("matches")) || [];

    if(currentMatch){

        for(let i=0;i<matches.length;i++){

            if(
                matches[i].team1===currentMatch.team1 &&
                matches[i].team2===currentMatch.team2 &&
                matches[i].overs===currentMatch.overs
            ){

                matches[i].status="Completed";

                matches[i].winner=winner;

                matches[i].result=result;

                matches[i].score1=target==="--"
                    ? runs
                    : target-1;

                matches[i].score2=runs;

                break;

            }

        }

    }

    localStorage.setItem(
        "matches",
        JSON.stringify(matches)
    );

    localStorage.removeItem("liveScore");

    alert(result);

    window.location.href="matches.html";

}
// ======================================
// PART 4
// AUTO MATCH ENGINE
// ======================================

// Match Overs
const matchOvers =
currentMatch ?
parseInt(currentMatch.overs) : 10;


// Remaining Balls
function remainingBalls(){

    return (matchOvers*6)-balls;

}


// Remaining Runs
function remainingRuns(){

    if(target==="--") return 0;

    return target-runs;

}


// Required Run Rate
function requiredRunRate(){

    if(innings!==2) return "--";

    let ballsLeft=remainingBalls();

    if(ballsLeft<=0) return "--";

    let oversLeft=ballsLeft/6;

    return (
        remainingRuns()/oversLeft
    ).toFixed(2);

}


// Auto Finish Check
function checkMatch(){

    // All Out

    if(wickets>=10){

        finishMatch();

        return;

    }

    // Overs Finished

    if(balls>=matchOvers*6){

        finishMatch();

        return;

    }

    // Target Chased

    if(innings===2){

        if(runs>=target){

            finishMatch();

            return;

        }

    }

}


// Refresh Override
const oldRefresh=refresh;

refresh=function(){

    oldRefresh();

    checkMatch();

}


// Reset Match
function resetMatch(){

    if(!confirm("Reset Match?"))

    return;

    runs=0;

    wickets=0;

    balls=0;

    innings=1;

    target="--";

    winner="";

    history=[];

    overHistory=[];

    lastBall="-";

    localStorage.removeItem("liveScore");

    refresh();

}


// Manual Save
function saveMatchProgress(){

    saveScore();

    alert("Match Saved");

}


// Export Result
function exportResult(){

    const result={

        team1:currentMatch.team1,

        team2:currentMatch.team2,

        winner:winner,

        runs:runs,

        wickets:wickets,

        overs:

        Math.floor(balls/6)+

        "."+

        (balls%6),

        target:target

    };

    console.log(result);

}


// Initial Refresh
refresh();
