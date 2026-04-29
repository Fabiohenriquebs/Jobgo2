import {
  listarServicosAbertos,
  aceitarServico,
  finalizarServico,
  listarMeusServicosCliente,
  listarMeusServicosProfissional,
  avaliar
} from "./servicos.js";

import { auth } from "./firebase.js";

// DISPONÍVEIS
export async function carregarServicos() {
  const lista = document.getElementById("listaServicos");
  lista.innerHTML = "";

  const servicos = await listarServicosAbertos();

  servicos.forEach(s => {
    lista.innerHTML += `
      <div class="card">
        <p>${s.descricao}</p>
        <button onclick="aceitar('${s.id}')">Aceitar</button>
      </div>
    `;
  });
}

// MEUS
export async function carregarMeusServicos(tipo) {
  const lista = document.getElementById("meusServicos");
  lista.innerHTML = "";

  const user = auth.currentUser;

  let servicos = [];

  if (tipo === "cliente") {
    servicos = await listarMeusServicosCliente(user.uid);
  } else {
    servicos = await listarMeusServicosProfissional(user.uid);
  }

  servicos.forEach(s => {

    const telefone = tipo === "cliente"
      ? s.profissionalTelefone
      : s.clienteTelefone;

    lista.innerHTML += `
      <div class="card">
        <p>${s.descricao}</p>
        <p>Status: ${s.status}</p>

        ${telefone ? `<button onclick="whats('${telefone}')">WhatsApp</button>` : ""}

        ${tipo === "profissional" && s.status === "andamento"
          ? `<button onclick="finalizar('${s.id}')">Finalizar</button>`
          : ""}

        ${tipo === "cliente" && s.status === "concluido"
          ? `<button onclick="avaliarUI('${s.id}', '${s.profissionalId}')">Avaliar</button>`
          : ""}
      </div>
    `;
  });
}

// AÇÕES
window.aceitar = async function(id) {
  await aceitarServico(id, auth.currentUser.uid);
  alert("Aceito!");
  carregarServicos();
};

window.finalizar = async function(id) {
  await finalizarServico(id);
  alert("Finalizado!");
  carregarMeusServicos("profissional");
};

window.whats = function(numero) {
  window.open(`https://wa.me/${numero}`, "_blank");
};

window.avaliarUI = async function(servicoId, profissionalId) {
  const nota = prompt("Nota de 1 a 5:");

  if (!nota) return;

  await avaliar(servicoId, auth.currentUser.uid, profissionalId, Number(nota));

  alert("Avaliado!");
};