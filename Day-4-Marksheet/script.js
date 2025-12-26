let sub1 = parseInt(prompt("Enter Data Structures :"))
let sub2 = parseInt(prompt("Enter Database Systems :"))
let sub3 = parseInt(prompt("Enter Operating Systems :"))

let total = sub1 + sub2 + sub3
let avg = total / 3

if(percentage <= 80){
    console.log("A grade");
}else if(percentage <= 60){
    console.log("B grade")
}else if(percentage <= 40){
    console.log("C grade");
}else if(percentage < 35){
    console.log("You are Failed");
}

document.getElementById(`sub-1`).innerText = sub1
document.getElementById(`sub-2`).innerText = sub2
document.getElementById(`sub-3`).innerText = sub3
document.getElementById(`total`).innerText = total
document.getElementById(`perce`).innerText = avg
