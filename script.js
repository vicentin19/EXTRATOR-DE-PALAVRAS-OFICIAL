const PALAVRAS_RUINS = new Set([
  "que", "para", "com", "não", "uma", "por", "mais", "dos", "como", "mas", "foi",
  "ele", "das", "tem", "seu", "sua", "ser", "quando", "muito", "está", "também",
  "pelo", "pela", "até", "isso", "ela", "entre", "era", "depois", "sem", "mesmo",
  "aos", "ter", "seus", "quem", "nas", "esse", "eles", "estão", "você", "tinha",
  "foram", "essa", "num", "nem", "suas", "meu", "minha", "têm", "numa", "pelos",
  "elas", "havia", "seja", "qual", "será", "nós", "tenho", "lhe", "deles", "essas",
  "esses", "pelas", "este", "fosse", "dele", "vocês", "vos", "lhes", "meus", "minhas",
  "teu", "tua", "teus", "tuas", "nosso", "nossa", "nossos", "nossas", "dela", "delas",
  "esta", "estes", "estas", "aquele", "aquela", "aqueles", "aquelas", "isto", "aquilo",
  "estou", "estamos", "estive", "esteve", "estivemos", "estiveram", "estava", "estávamos",
  "estavam", "e", "ou", "onde", "embora", "apesar", "porque", "enquanto", "contudo",
  "entretanto", "portanto", "além", "antes", "todavia", "inclusive", "diante", "sobre",
  "quanto", "apenas", "desde", "uma vez", "segundo", "junto"
]);

document.addEventListener("DOMContentLoaded", () => {
  const botao = document.querySelector('#botao-palavrachave');
  const campoTexto = document.querySelector('#entrada-de-texto');
  const campoResultado = document.querySelector('#resultado-palavrachave');

  botao.addEventListener('click', () => {
    const texto = campoTexto.value.trim();
    if (!texto) {
      campoResultado.textContent = "Por favor, insira um texto.";
      return;
    }

    const palavrasChave = extrairPalavrasChave(texto);
    campoResultado.textContent = palavrasChave.length 
      ? palavrasChave.join(', ') 
      : "Nenhuma palavra-chave relevante foi encontrada.";
  });

  function extrairPalavrasChave(texto) {
    const palavras = texto
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z\s]/gi, "")
      .split(/\s+/)
      .filter(palavra => palavra.length > 2 && !PALAVRAS_RUINS.has(palavra));

    const frequencias = new Map();

    for (const palavra of palavras) {
      frequencias.set(palavra, (frequencias.get(palavra) || 0) + 1);
    }

    return Array.from(frequencias.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(entry => entry[0]);
  }
});
