import { auth, db } from "./firebase.js";
import { doc, updateDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 💾 SALVAR FOTO
window.salvarFoto = async function () {

  const link = document.getElementById("linkFoto").value;

  if (!link) {
    alert("Cole o link da imagem!");
    return;
  }

  if (!link.includes("http")) {
    alert("Link inválido!");
    return;
  }

  const user = auth.currentUser;

  if (!user) {
    alert("Usuário não logado");
    return;
  }

  try {
    await updateDoc(doc(db, "usuarios", user.uid), {
      foto: link
    });

    document.getElementById("foto").src = link;

    alert("Foto salva com sucesso!");

  } catch (error) {
    alert("Erro: " + error.message);
  }
};

// 📥 CARREGAR FOTO
window.carregarFoto = async function () {

  const user = auth.currentUser;

  if (!user) return;

  const snap = await getDoc(doc(db, "usuarios", user.uid));

  if (snap.exists()) {
    const data = snap.data();

    if (data.foto) {
      document.getElementById("foto").src = data.foto;
    }
  }
};