var a=document.getElementById("ab");
console.log(a);
a.innerHTML="welcome  to PHP";
a.style.color="yellow";

var b=document.getElementsByClassName("abc");
console.log(b)

b[0].innerHTML="welcome to the world of js";
b[1].innerHTML="good morning";
b[1].style.color="red";


var c=document.getElementsByTagName("p");
console.log(c);
c[0].innerHTML="hello";
c[1].style.backgroundColor="pink"

var e=document.getElementsByName("t1")[0];
var f=document.getElementById("z");
function msg()
{
    f.innerHTML="hello   "+ e.value;
}
console.log(e);


var g=document.querySelectorAll("h1");
console.log(g);
g[0].style.color="green";
g[1].innerHTML="cpp"

var x=document.getElementById("abcd");
x.setAttribute("href","object.html");