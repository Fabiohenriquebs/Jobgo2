import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { carregarMeusServicos } from "./servicos-list-ui.js";
import "./servicos-create-ui.js";

onAuthStateChanged(auth, (user) => {

  if (!user) {
    window.location.href = "index.html";
    return;
  }

  document.body.style.display = "block";

  carregarMeusServicos("cliente");
});

window.logout = async function () {
  await signOut(auth);
  window.location.href = "index.html";
};