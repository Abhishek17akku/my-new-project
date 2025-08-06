var heading=document.createElement("h1");
var pr=document.createElement("p");
function create()
{
    heading.innerHTML="JAVASCRIPT";
    document.body.appendChild(heading);
    pr.innerHTML="hello world";
    document.body.appendChild(pr);
}
function remove()
    {
heading.remove();
pr.remove();
    }

    let div=document.createElement("div");
    div.id="mydiv";
    div.className="container";
    div.textContent="HELLO,DOM!";
    div.style.cssText="background-color:red;height:200px;width:200px";
    document.body.appendChild(div);
