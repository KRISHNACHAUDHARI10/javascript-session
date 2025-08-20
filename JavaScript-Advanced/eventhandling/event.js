let clickhandler = () => {
  console.log("event cliskced");
};

let buttonhandler = () => {
  for (i = 0; i < 10; i++) {
    console.log(i);
  }
};

let button = document.getElementById("myevenet");
button.addEventListener("click", clickhandler);
button.addEventListener("click", buttonhandler);
button.removeEventListener("click", clickhandler);
