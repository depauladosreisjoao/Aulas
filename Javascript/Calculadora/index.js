const tecla = document.querySelectorAll(".teclaF");
const operadoresEspeciais = document.querySelectorAll(".especial");

tecla.forEach((tecla) => {
  tecla.addEventListener("mouseover", (evento) => {
    evento.target.style.bacgroundColor = "#000";
    evento.target.style.color = "#fff";
    evento.target.style.border = "2px solid gray";
    evento.target.style.cursor = "pointer";
    evento.target.style.transition = "all 0.3s ease";
  });

  elemento.addEventListener("mouseleave", => {
    evento.target.style..bacgroundColor = "red";
    evento.target.style.color = "#000"
  })
});



//const btnDelete = document.getElementById("btnDelete");

//btnDelete.addEventListener("click", () => {
//btnDelete.textContent = "olá";
//});

//btnDelete.addEventListener("dblclick", () => {
//btnDelete.textContent = "Del";
//});



