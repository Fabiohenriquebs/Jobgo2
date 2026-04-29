import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  query,
  where,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// CRIAR SERVIÇO
export async function criarServico(descricao, userId) {

  // pega telefone do cliente
  const userSnap = await getDoc(doc(db, "usuarios", userId));
  const userData = userSnap.data();

  await addDoc(collection(db, "servicos"), {
    descricao,
    clienteId: userId,
    clienteTelefone: userData.telefone,
    profissionalId: null,
    profissionalTelefone: "",
    status: "aberto",
    valor: 0,
    criadoEm: new Date()
  });
}

// LISTAR ABERTOS
export async function listarServicosAbertos() {
  const q = query(collection(db, "servicos"), where("status", "==", "aberto"));
  const snap = await getDocs(q);

  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ACEITAR
export async function aceitarServico(id, profissionalId) {

  const userSnap = await getDoc(doc(db, "usuarios", profissionalId));
  const userData = userSnap.data();

  await updateDoc(doc(db, "servicos", id), {
    status: "andamento",
    profissionalId,
    profissionalTelefone: userData.telefone
  });
}

// FINALIZAR
export async function finalizarServico(id) {
  await updateDoc(doc(db, "servicos", id), {
    status: "concluido"
  });
}

// MEUS (CLIENTE)
export async function listarMeusServicosCliente(userId) {
  const q = query(collection(db, "servicos"), where("clienteId", "==", userId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// MEUS (PROFISSIONAL)
export async function listarMeusServicosProfissional(userId) {
  const q = query(collection(db, "servicos"), where("profissionalId", "==", userId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ⭐ AVALIAR
export async function avaliar(servicoId, clienteId, profissionalId, nota) {
  await addDoc(collection(db, "avaliacoes"), {
    servicoId,
    clienteId,
    profissionalId,
    nota,
    criadoEm: new Date()
  });
}