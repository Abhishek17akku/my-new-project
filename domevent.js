var heading=document.getElementById("a");
var btn=document.getElementById("btn");
btn.addEventListener("click",ChangeColor);
heading.addEventListener("mouseover",Bgcolor);
heading.addEventListener("mouseout",Bgcolorout);
function ChangeColor()
{
    heading.style.color="red";
    heading.innerHTML="hello js";
}
function Bgcolor()
{
    heading.style.backgroundColor="yellow";
}
function Bgcolorout()
{
    heading.style.backgroundColor="green";
}
