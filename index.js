// index.js
const qrcode = require("qrcode-terminal");
const express = require("express");
const bodyParser = require("body-parser");
const { Client, LocalAuth } = require("whatsapp-web.js");
const fs = require("fs");

const app = express();
app.use(bodyParser.json());

const transacoesPath = "./transacoes.json";

function carregarTransacoes() {
  if (!fs.existsSync(transacoesPath)) return [];
  const data = fs.readFileSync(transacoesPath);
  return JSON.parse(data);
}

function salvarTransacoes(transacoes) {
  fs.writeFileSync(transacoesPath, JSON.stringify(transacoes, null, 2));
}

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-accelerated-2d-canvas",
      "--no-first-run",
      "--no-zygote",
      "--single-process",
      "--disable-gpu",
    ],
    headless: true,
    timeout: 60000,
  },
});

client.on("qr", (qr) => {
  console.log(
    "QR recebido — escaneie com o WhatsApp (Dispositivos conectados > Conectar novo dispositivo)"
  );
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("Cliente pronto!");
});

console.clear();

console.log("conectado com sucesso, prosseguir para funcionalidades");

const AuthNumbers = [
  "5511994064140@c.us",
  "5511944408147@c.us",
  "5511937099986@c.us",
  "5511965410895@c.us",
];

console.log("teste");
client.on("message_create", async (message) => {
  let Remetente = message.from;
  let ativo = true;
  const Eu = message.fromMe;
  const conteudo = message.body.trim().split(" ");
  let ToAnswer = [];
  const nova = {
    id: Date.now(),
    descricao: conteudo[0],
    categoria: conteudo[1],
    valor: conteudo[2],
    criadoEm: new Date().toISOString(),
    autor: Remetente,
  };

  if (message.body.includes("Sys")) {
    return;
  }

  AuthNumbers.includes(Remetente)
    ? console.log("Usuário autorizado")
    : AuthNumbers.push(Remetente) &&
      console.log("Novo usuário autorizado adicionado");

  console.log(message.body);

  /* Testes para visualizar as mensagens */
  if (Eu) {
    console.log(`🟦 (EU) ${message.body}`);
  } else {
    console.log(`🟩 (${Remetente}) ${message.body}`);
  }

  if (message.body.toLowerCase() === "!off") {
    ativo = false;
    if (AuthNumbers.includes(Remetente)) {
      await client.sendMessage(
        "no momento o Enzo esta ocupado, tente mais tarde."
      );
      ToAnswer = Remetente;
    }
  }

  if (message.body.toLowerCase() === "!on") {
    ativo = true;
    ToAnswer.forEach((contato) => {
      return client.sendMessage("o enzo esta disponivel agora");
    });
  }

  /* Função salvar transação */
  if (message.body.toLowerCase().startsWith("!st") && Eu) {
    AuthNumbers[Remetente] = "esperando dados";
    return await client.sendMessage(
      Remetente,
      "Sys \nDigite a descrição da transação a categoria e o valor."
    );
  }

  if (AuthNumbers[Remetente] === "esperando dados") {
    const transacoes = carregarTransacoes();
    conteudo < 3
      ? client.sendMessage(
          "Sys \n❗ Dados insuficientes. Use assim: pão\n comida\n 20"
        )
      : null;
    if (!conteudo)
      return client.sendMessage(
        Remetente,
        "Sys \n ❗ Use assim:\n\n!salvar transação descrição da transação"
      );

    transacoes.push(nova);
    salvarTransacoes(transacoes);
    AuthNumbers[Remetente] = " ";

    return client.sendMessage(
      Remetente,
      `Sys \n ✅ Transação salva!\n\n📌 *Descrição:* ${conteudo}`
    );
  }

  /* Função ver transações */
  if (message.body.toLowerCase().startsWith("!vt")) {
    const transacoes = carregarTransacoes();

    if (transacoes.length === 0)
      return client.sendMessage(Remetente, "📭 Nenhuma transação encontrada.");

    let resposta = "Sys \n 📒 *Transações salvas:*\n\n";

    for (const t of transacoes) {
      resposta += `🆔 *${t.id}*\n📌 ${t.descricao}\n ${t.categoria} \n ${
        t.valor
      }\n📅 ${new Date(t.criadoEm).toLocaleString("pt-BR")}\n—\n`;
    }

    return client.sendMessage(Remetente, resposta);
  }

  /* Função deletar transação */
  if (message.body.toLowerCase().startsWith("!d")) {
    const partes = conteudo;

    if (partes.length < 2) {
      return client.sendMessage(
        Remetente,
        "Sys \n ❗ Para Usar apenas digite o ID apos o !d"
      );
    }

    const id = partes[1];
    const transacoes = carregarTransacoes();

    const existe = transacoes.find((t) => t.id == id);

    if (!existe) {
      return client.sendMessage(
        Remetente,
        "Sys \n ❗ Nenhuma transação encontrada com esse ID."
      );
    }

    const novas = transacoes.filter((t) => t.id != id);
    salvarTransacoes(novas);

    return client.sendMessage(
      Remetente,
      "Sys \n 🗑️ Transação deletada com sucesso!"
    );
  }
});

client.initialize();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));
