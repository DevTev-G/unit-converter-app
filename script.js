//grab Html elements by id and store in a variable
let convertBtn = document.getElementById("convert-btn")
let lengthResult = document.getElementById("length-result")
let volumeResult = document.getElementById("volume-result")
let massResult = document.getElementById("mass-result")

//create a button that searches for clicks
convertBtn.addEventListener("click", function(){
    //grab the value when a user enters a number from the input field
    let inputValue = document.getElementById("input-value").value
    let inputNum = Number(inputValue)
//check if the number user entered is greater than 0 
if(inputNum <= 0 ){
    alert("Enter A Valid Number")
    return
}
//function calls
    length(inputNum)
    volume(inputNum)
    mass(inputNum)
})

//A function of name length to calc meters and feet 
function length(inputNum){
let metersToFeet = (inputNum * 3.281).toFixed(3)
let feetToMeters= (inputNum / 3.281).toFixed(3)
return lengthResult.textContent = `${inputNum} M = ${metersToFeet} ft | ${inputNum} ft = ${feetToMeters} M`
}

//A function of name volume to calc liters and Gallons
function volume(inputNum){
let literToGal = (inputNum * 0.264).toFixed(3)
let galToLiter = (inputNum / 0.264).toFixed(3)
return volumeResult.textContent = `${inputNum} L = ${literToGal} Gal | ${inputNum} Gal = ${galToLiter} L`
}

//A function of name mass to calc kg and lbs
function mass(inputNum){
let kgToLbs = (inputNum * 2.204).toFixed(3)
let lbsToKg = (inputNum / 2.204).toFixed(3)
return massResult.textContent = `${inputNum} Kg = ${kgToLbs} lbs | ${inputNum} lbs = ${lbsToKg} Kg`
}



