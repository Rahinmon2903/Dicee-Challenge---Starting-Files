var randomNumber1 = Math.floor(Math.random()*6)+1;
var dice1 = "dice"+randomNumber1+".png";
var target = "images/dice"+randomNumber1+".png"; 
var immg = document.querySelectorAll("img")[0].setAttribute("src",target);


// logic to roll the the dice and generate a random number
var randomNumber2 = Math.floor(Math.random()*6)+1;
var dice2 = "dice"+randomNumber2+".png";
var target2 = "images/dice"+randomNumber2+".png"; 
var immg2 = document.querySelectorAll("img")[1].setAttribute("src",target2);

