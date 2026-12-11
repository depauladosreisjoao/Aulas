//fetch("https://viacep.com.br/ws/07273000/json/")
// converte a resposta para um ubjeto do javaScript
//.then((Response) => Response.json())
// mostra os dados da resposta
//.then((dados) => {
// console.log(dados);
// })
//
//.catch((erro) => {
// console.log(erro);
//});

const btnEnviar = document.querySelector("#btnEnviar");
console.log(btnEnviar);

btnEnviar.addEventListener("click", (evento) => {
  evento.preventDefault();
});

async function viaCep() {
  const cep = document.querySelector("cep");
  const resultado = document.querySelectorAll(".dados");

  const api = await fatch(`https://viacep.com.br/ws/ ${cep.value} /json/`);
  const dados = await api.json();

  if (dados.erro) {
    resultado[0].textContent = " CEP não encontardo";
    return;
  }

   resultado[0].textContent = `Endereço: ${dados.logradouro}`;
    resultado[1].textContent = `Cep: ${dados.cep}`;
    resultado[2].textContent = `Bairro: ${dados.bairro}`;
    resultado[3].textContent = `Cidade: ${dados.localidade}`;
    resultado[4].textContent = `Estado: ${dados.estado}`;
    resultado[5].textContent = `Região: ${dados.regiao}`;
} catch (error) {
    resultado[0].textContent = `Erro: ${error.message}`;
  };

