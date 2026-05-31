let btn = document.querySelector("button");
let inp = document.querySelector("input");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
  let item = document.createElement("li");
  item.textContent = inp.value;

  let delbtn = document.createElement("button");

  delbtn.innerText = "Delete";
  delbtn.classList.add("delte");

  item.appendChild(delbtn);

  ul.appendChild(item);
  inp.value = "";
});
ul.addEventListener("click", function (event) {
  if (event.target.nodeName === "BUTTON") {
    let par = event.target.parentElement;
    par.remove();
  } 
});

// let delbtns= document.querySelectorAll(".delte");
// for(delbtns of delbtns)
// {
//     delbtn.addEventListener("click",function()
//     {
//         let par = this.parentElement;
//         par.remove();
//     })
