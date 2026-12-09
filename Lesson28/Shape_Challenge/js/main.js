var button1 = document.getElementById('btn1');
var button2 = document.getElementById('btn2');
var button3 = document.getElementById('btn3');
var circle = document.getElementById('circle');
var square = document.getElementById('square');
var triangle = document.getElementById('triangle');
var hide = document.getElementById('.hide');

 

button1.onclick = function() {
    circle.style.display = "block";
    square.style.display = "none";
    triangle.style.display = "none";
};

button2.onclick = function() {
    circle.style.display = "none";
    square.style.display = "block";
    triangle.style.display = "none";
};

button3.onclick = function() {
    circle.style.display = "none";
    square.style.display = "none";
    triangle.style.display = "block";
};




