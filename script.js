const decreaseBtn = document.getElementById("decrease-btn");
const ResetBtn = document.getElementById("reset-btn");
const IncreaseBtn = document.getElementById("increase-btn");
const countLabel = document.getElementById("countLabel");


let count = 0;

function updateColour(){
    if(count > 0){
        countLabel.style.color = "wheat";
    }
    else if( count < 0 ){
        countLabel.style.color = " white";
    }
    else{
        countLabel.style.color = "black";
    }
}
IncreaseBtn.onclick = function(){
    count++;
    countLabel.textContent = count;
    updateColour();
}
decreaseBtn.onclick = function(){
    count--;
    countLabel.textContent = count;
    updateColour();
}
ResetBtn.onclick = function(){
    count = 0;
    countLabel.textContent = count;
    updateColour();
}