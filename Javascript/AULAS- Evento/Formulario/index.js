const form = document.querySelector("#formulario");
const input = document.getElementById("nome");
const div = document.querySelector("#log");

// eventos de formulario

//focus
//quand eu entro em algum elemento input

input.addEventListener("focus", (evento) => {
  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Entro no input";
  div.appendChild(p);
});

// blur
// quando eu saio do input

input.addEventListener("blur", (evento) => {
  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Saiu no input";
  div.appendChild(p);
});

//change
// quando eu mudo o conteudo do input
input.addEventListener("change", (evento) => {
  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Mudei o conteudo do input";
  div.appendChild(p);
});

//selet
//

//submit
//quando eu envio o formulario

form.addEventListener("submit", (evento) => {
  // bloquear o comportamento padrao do formulario
  evento.preventDefault();

  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Formulario enviado!";
  div.appendChild(p);
});

//reset
// quando eu "limpo" o formulario

form.addEventListener("reset", (evento) => {
  // bloquear o comportamento padrao
  evento.preventDefault();

  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "input limpo!";
  div.appendChild(p);
});
