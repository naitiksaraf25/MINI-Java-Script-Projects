let gameseq = [];
let userseq = [];

let started = false;
let level = 0;
let btns = ["yellow", "red", "blue", "green"];
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (started === false) {
    console.log("Game Started");
    started = true;
    levelup();
  }
});

//flash krne k liye function (game flash)
function flash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 200);
}

//level up  krne k liye function
function levelup() {
  userseq = [];
  level++;
  h2.innerText = "Level " + level;

  //random btn choose
  let randomindex = Math.floor(Math.random() * 4);
  let randomcolour = btns[randomindex];
  let randbtn = document.querySelector(`.${randomcolour}`);

  //ye sbh bas dikhane k liye the ki kya random select ho rha he

  // console.log(randomindex);
  // console.log(randomcolour);
  // console.log(randbtn);

  gameseq.push(randomcolour);
  console.log(gameseq);
  flash(randbtn);
}

//user ne click kra uske flash k liye function
function userflash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 200);
}

//ans check krne k liye function
function checkans(idx) {
  if (userseq[idx] === gameseq[idx]) {
    if (userseq.length === gameseq.length) {
      setTimeout(levelup, 1000);
    }
  } else {
    h2.innerHTML = `Game Over, your score was <b> ${level} </b>.<br> Press Any Key to Restart`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);
    reset();
  }
}

//reset krne k liye
function reset() {
  gameseq = [];
  userseq = [];
  level = 0;
  started = false;
}

//btn press krne k liye function
function btnpress() {
  //this se pta chlega ki kon sa button press hua hai
  let btn = this;
  console.log(this);
  userflash(btn);

  let usercolor = btn.getAttribute("id");
  userseq.push(usercolor);
  console.log(userseq);
  checkans(userseq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
  btn.addEventListener("click", btnpress);
}
