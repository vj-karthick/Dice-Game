//for changing image 1 everytime website loaded

var randomNumber1 = Math.random() * 6;
randomNumber1 = Math.floor(randomNumber1)+1;
var image = "images/dice" + randomNumber1 + ".png";  
document.querySelectorAll("img")[0].setAttribute("src",image);

//for changing image 2 everytime website loaded

var randomNumber2 = Math.random() * 6;
randomNumber2 = Math.floor(randomNumber2)+1;
var image2 = "images/dice" + randomNumber2 + ".png";  
document.querySelectorAll("img")[1].setAttribute("src",image2);

// dispalying result
if(randomNumber1 > randomNumber2)
{
    document.querySelector("h1").innerHTML = "Player 1 Wins";
}
else if(randomNumber1 < randomNumber2)
{
    document.querySelector("h1").innerHTML = "Player 2 Wins";
}
else{
    document.querySelector("h1").innerHTML = "draw";
}