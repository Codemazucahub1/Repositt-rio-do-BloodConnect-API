const API = "http://localhost:3000";
async function requisicao(url, opcoes = {}) {
  const resposta = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(opcoes.headers || {}) },
    ...opcoes
  });
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(dados.mensagem || dados.detalhe || dados.erro || "Não foi possível concluir a operação.");
  return dados;
}
function mostrarMensagem(elemento, texto, erro = false) {
  if (!elemento) return;
  elemento.textContent = texto;
  elemento.style.color = erro ? "#a51f32" : "#276738";
}
