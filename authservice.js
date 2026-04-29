import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

window.cadastrar = async function () {
  const emailVal = document.getElementById("email").value;
  const senhaVal = document.getElementById("senha").value;

  const nome = prompt("Seu nome:");
  const telefone = prompt("Seu WhatsApp (ex: 5511999999999):");

  if (!emailVal || !senhaVal || !nome || !telefone) {
    alert("Preencha tudo!");
    return;
  }

  const cred = await createUserWithEmailAndPassword(auth, emailVal, senhaVal);

  await setDoc(doc(db, "usuarios", cred.user.uid), {
    email: emailVal,
    tipo: tipoSelecionado,
    nome,
    telefone,
    criadoEm: new Date()
  });

  alert("Cadastro concluído!");
};

window.login = async function () {

  const emailVal = document.getElementById("email").value;
  const senhaVal = document.getElementById("senha").value;

  try {
    const cred = await signInWithEmailAndPassword(auth, emailVal, senhaVal);
    const user = cred.user;

    const snap = await getDoc(doc(db, "usuarios", user.uid));
    const data = snap.data();

    if (data.tipo !== tipoSelecionado) {
      alert("Tipo incorreto!");
      await auth.signOut();
      return;
    }

    if (data.tipo === "cliente") {
      window.location.href = "cliente.html";
    } else {
      window.location.href = "profissional.html";
    }

  } catch (error) {
    alert("Erro: " + error.message);
  }
};