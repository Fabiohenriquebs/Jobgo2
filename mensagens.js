const mensagens = [
  "Deus nunca desiste de você.",
  "Arrependa-se e recomece.",
  "A fé move montanhas.",
  "Confie no tempo de Deus.",
  "Hoje é dia de recomeçar.",
  "A graça de Deus te sustenta.",
  "Busque a Deus enquanto se pode achar."
];

function abrirMensagem(){
  window.location.href = "mensagens.html";
}

function pegarMensagem(){
  const dia = new Date().getDate();
  return mensagens[dia % mensagens.length];
}