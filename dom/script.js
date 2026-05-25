const caixa = document.getElementById("caixa-magica");

let largura = 300;
let altura = 300;

document.addEventListener("keydown", function(event) {

  event.preventDefault();
  caixa.textContent = "";

  if (event.key.toLowerCase() === "r") {
    caixa.style.backgroundColor = "red";
  }

  if (event.key.toLowerCase() === "b") {
    caixa.style.backgroundColor = "blue";
  }

  if (event.key.toLowerCase() === "g") {
    caixa.style.backgroundColor = "green";
  }

  if (event.key === "Enter") {
    largura += 50;
    altura += 50;

    caixa.style.width = largura + "px";
    caixa.style.height = altura + "px";
  }

  if (event.key === "Shift") {
    largura -= 50;
    altura -= 50;

    caixa.style.width = largura + "px";
    caixa.style.height = altura + "px";
  }

  if (event.key === "Backspace") {
    caixa.textContent = "";
    return;
  }

  setTimeout(() => {
    caixa.textContent = event.key;
  }, 200);

});