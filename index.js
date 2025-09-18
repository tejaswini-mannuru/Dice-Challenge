
var randomNumber1 = Math.floor(Math.random()*6)+1;

var randomImage = "dice" + randomNumber1 + ".png";

var randomImagesource = "images/" + randomImage;


document.querySelectorAll("img")[0].setAttribute("src", randomImagesource);

var randomNumber2 = Math.floor(Math.random()*6)+1;
var randomImage2 = "dice" + randomNumber2 + ".png";
var randomImagesource2 = "images/" + randomImage2;

document.querySelectorAll("img")[1].setAttribute("src", randomImagesource2);

if(randomNumber1 > randomNumber2){
    document.querySelector("h1").innerHTML="player 1 wons";
}
else if(randomNumber2 > randomNumber1){
    document.querySelector("h1").innerHTML="player 2 wons";
}
else{
    document.querySelector("h1").innerHTML="draw";
}