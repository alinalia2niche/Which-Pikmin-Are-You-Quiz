//dec 
let red = 0;
let rock = 0;
let yellow = 0;
let winged = 0;
let blue = 0;
let white = 0;
let purple = 0;

let quest = 1;

let question = document.getElementById("question");
let questiontitle = document.getElementById("questiontitle");

let q1 = document.getElementById("n1");
let q2 = document.getElementById("n2");
let q3 = document.getElementById("n3");
let q4 = document.getElementById("n4");
let q5 = document.getElementById("n5");
let q6 = document.getElementById("n6");
let q7 = document.getElementById("n7");

//real code




nextquestion(); 





//answers --> points 

q1.onclick = function(){
    if(quest === 1){
        red++;
    }
    else if(quest === 2){
        white++;
        winged++;
        yellow++;
    }
    else if(quest === 3){
        rock++;
        blue++;
    }
    else if(quest === 4){
        yellow++;
        red++;
    }
    else if(quest == 5){
        red++;
    }
    else if(quest === 6){
        red++;
        yellow++;
    }
    else if(quest === 7){
        red++; 
    }
    quest++;
    nextquestion();
}
q2.onclick = function(){
    if(quest === 1){
        rock++;
    }
    else if(quest === 2){
        rock++;
        purple++;
    }
    else if(quest === 3){
        red++;
    }
    else if(quest === 4){
        purple++;
        blue++;
    }
    else if(quest == 5){
        blue++;
    }
    else if(quest === 6){
        rock++;
        blue++; 
    }
    else if(quest === 7){
        red++; 
    }
    quest++;
    nextquestion();
}
q3.onclick = function(){
    if(quest === 1){
        yellow++;
    }
    else if(quest === 2){
        blue++;
        red++;
    }
    else if(quest === 3){
        winged++;
        purple++;
    }
    else if(quest === 4){
        rock++;
    }
    else if(quest == 5){
        yellow++;
    }
    else if(quest === 6){
        white++;
        winged++; 
    }
    else if(quest === 7){
        yellow++; 
    }
    quest++;
    nextquestion();
}

q4.onclick = function(){
    if(quest === 1){
        winged++;
    }
    else if(quest === 3){
        yellow++;
        white++;
    }
    else if(quest === 4){
        winged++;
    }
    else if(quest == 5){
        purple++;
    }
    else if(quest === 7){
        winged++; 
    }
    quest++;
    nextquestion();
}

q5.onclick = function(){
    if(quest === 1){
        blue++;
    }
    else if(quest === 4){
        white++;
    }
    else if(quest == 5){
        rock++;
    }
    else if(quest === 7){
        white++; 
    }
    quest++;
    nextquestion();
}

q6.onclick = function(){
    if(quest === 1){
        white++;
    }
    else if(quest == 5){
        white++;
    }
    else if(quest === 7){
        blue++; 
    }
    quest++;
    nextquestion();
}
q7.onclick = function(){
    if(quest === 1){
        purple++;
    }
    else if(quest == 5){
        winged++;
    }
    else if(quest === 7){
        rock++; 
    }
    quest++;
    nextquestion();
}





















//functions 
function nextquestion(){
    setTimeout(() => {
        changeQT();
        changeQ();
        showoptions();
    }, 0.1);
}
function changeQT(){
    questiontitle.textContent = "Question " + quest;
}
function changeQ(){
    if(quest === 1){
        question.textContent = "Which word most closely describes you?:";
    }
    else if(quest === 2){
        question.textContent = "How would you describe pikmin?:"
    }
    else if(quest === 3){
        question.textContent = "Which is your favorite season?:";
    }
    else if(quest === 4){
        question.textContent = "What job would you want the most?:";
    }
    else if(quest === 5){
        question.textContent = "Pick a sport:";
    }
    else if(quest === 6){
        question.textContent = "Pick a fruit:";
    }
    else if(quest === 7){
        question.textContent = "What’s your role in a group?:"
    }
}
function showoptions(){
    if(quest === 1){
        RD();
        q1.textContent = "Brave";
        q2.textContent = "Dependable";
        q3.textContent = "Curious";
        q4.textContent = "Sociable";
        q5.textContent = "Reliable";
        q6.textContent = "Perceptive";
        q7.textContent = "Determined";
        
    }
    else if(quest === 2){
        RD();
        q1.textContent = "Innocent";
        q2.textContent = "Strong";
        q3.textContent = "Loyal";
        q4.style.display = "none";
        q5.style.display = "none";
        q6.style.display = "none";
        q7.style.display = "none";
    }
    else if(quest === 3){
        RD();
        q1.textContent = "Spring";
        q2.textContent = "Summer";
        q3.textContent = "Fall";
        q4.textContent = "Winter";
        q5.style.display = "none";
        q6.style.display = "none";
        q7.style.display = "none";
    }
    else if(quest === 4){
        RD();
        q1.textContent = "Engineer";
        q2.textContent = "Athlete";
        q3.textContent = "Trades";
        q4.textContent = "Baker";
        q5.textContent = "Scientist";
        q6.style.display = "none";
        q7.style.display = "none";
    }
    else if(quest === 5){
        RD();
        q1.textContent = "Soccer";
        q2.textContent = "Water polo";
        q3.textContent = "Basketball";
        q4.textContent = "Wrestling";
        q5.textContent = "Bowling";
        q6.textContent = "Chess";
        q7.textContent = "Skydiving";
    }
    else if(quest === 6){
        RD();
        q1.textContent = "Orange";
        q2.textContent = "Blueberry";
        q3.textContent = "Dragonfruit";
        q4.textContent = "Grape";
        q5.style.display = "none";
        q6.style.display = "none";
        q7.style.display = "none";
    }
    else if(quest === 7){
        RD();
        q1.textContent = "Leader";
        q2.textContent = "Overachiver";
        q3.textContent = "Perfectionist";
        q4.textContent = "Fast and efficient";
        q5.textContent = "Strategist";
        q6.textContent = "Supporter";
        q7.textContent = "The one who tackles the hardest problems";
    }
    else if(quest === 8){
        console.log("ok")
        done();
    }
}

function RD(){
    q1.style.display = "flex";
    q2.style.display = "flex";
    q3.style.display = "flex";
    q4.style.display = "flex";
    q5.style.display = "flex";
    q6.style.display = "flex";
    q7.style.display = "flex";
}

let load = document.getElementById("load");
function done(){
    q1.style.display = "none";
    q2.style.display = "none";
    q3.style.display = "none";
    q4.style.display = "none";
    q5.style.display = "none";
    q6.style.display = "none";
    q7.style.display = "none";
    questiontitle.style.display = "none";
    question.style.display = "none";

    load.style.display = "flex";
    getresult();
    loading();
    

}

function loading(){
    setTimeout(() => {
        load.textContent = "Loading."
    }, 100);
    setTimeout(() => {
        load.textContent = "Loading.."
    }, 250);
    setTimeout(() => {
        load.textContent = "Loading..."
    }, 400);
    setTimeout(() => {
        load.textContent = "Loading."
    }, 550);
    setTimeout(() => {
        load.textContent = "Loading.."
    }, 700);
    setTimeout(() => {
        load.textContent = "Loading..."
    }, 950  );
    setTimeout(() => {
        load.textContent = "Loading."
    }, 1100);
    setTimeout(() => {
        load.textContent = "Loading.."
    }, 1250);
    setTimeout(() => {
        load.textContent = "Loading..."
    }, 1400);
    setTimeout(() => {
        load.textContent = "Loading."
    }, 1550);
    setTimeout(() => {
        load.textContent = "Loading.."
    }, 1700);
    setTimeout(() => {
        load.textContent = "Loading..."
    }, 1850);
    setTimeout(() => {
        let pikmin = getresult();
        load.textContent = pikmin;
        showresult(pikmin);
    }, 2000);

}

let descriptions = {"red" : "You got Red Pikmin! Red Pikmin are strong fighters who are resistant to fire and deal extra damage to enemies. They are brave, confident, and always ready to protect others, making them natural leaders in dangerous situations", "rock" : "You got Rock Pikmin! Rock Pikmin are tough and can smash through crystal walls and hard obstacles. They are sturdy, dependable, and resilient, showing strength through persistence rather than speed", "yellow": "You got Yellow Pikmin! Yellow Pikmin can be thrown higher than others and are immune to electricity. They are energetic, curious, and creative, always eager to explore new ideas and reach new heights.", "winged" : "You got Winged Pikmin! Winged Pikmin can fly, allowing them to avoid ground hazards and move objects quickly through the air. They are cheerful, cooperative, and social, thriving when working closely with others", "blue" : "You got Blue Pikmin! Blue Pikmin can breathe underwater and are immune to water hazards. They are calm, thoughtful, and reliable, often keeping things steady when situations become challenging", "white" : "You got White Pikmin! White Pikmin are fast, immune to poison, and deal poison damage when eaten by enemies. They are alert, clever, and sharp-witted, excelling at noticing details others might miss", "purple" : "You got Purple Pikmin! Purple Pikmin are slow but extremely powerful and can stun enemies when thrown. They are strong-willed, determined, and loyal, proving that patience and strength can be just as effective as speed."};

function getresult(){
    let winners = [];
    let values = [red, rock, yellow, winged, blue, white, purple];
    let textvalues = ["red", "rock", "yellow", "winged", "blue", "white", "purple"];
    console.log(values)

    let max = 0
    for(let i = 0; i < values.length; i++){
        if(max < values[i]){
            max = values[i];
        }
    }
    //get max value
    for(let i = 0; i < values.length; i++){
        if(values[i] == max){
            winners.push((textvalues[i]));
        }
    }
    console.log(max);
    console.log(winners);
    let realwinner;
    if(winners.length > 1){
        realwinner = winners[Math.floor((Math.random() * winners.length))];
    }
    else{
        realwinner = winners[0];
    }
    return realwinner;
}

function showresult(pikmin){
    let yours = document.getElementById(pikmin); //picture
    yours.style.display = "flex";
    load.style.display = "none";

    results.style.display = "flex"; //text
    results.textContent = descriptions[pikmin];
    if(pikmin === "winged"){
        results.style.color = "palevioletred";
    }
    else{
        results.style.color = pikmin;
    }
    if(pikmin === "white"){
        results.style.backgroundColor = "black";
        results.style.padding = "10px";
    }
    if(pikmin === "yellow"){
        results.style.backgroundColor = "orange";
        results.style.padding = "10px";
    }
    document.getElementById("home").style.display = "flex";


}