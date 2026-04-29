import { criarServico } from "./servicos.js";
import { auth } from "./firebase.js";

window.criarServicoUI = async function () {

  const descricao = document.getElementById("descricao").value;

  if (!descricao) return alert("Digite algo");

  const user = auth.currentUser;

  await criarServico(descricao, user.uid);

  alert("Criado!");

  document.getElementById("descricao").value = "";
};