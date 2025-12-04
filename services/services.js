app.post("/send", async (req, res) => {
  try {
    let { to, message } = req.body;
    if (!to || !message)
      return res.status(400).json({ error: "to e message são necessários" });

    // permite envio usando número simples (ex: 5511999999999) ou já com chat id
    if (!to.includes("@")) {
      // assume número no formato E.164 (ex: 5511999999999)
      to = `${to}@c.us`;
    }

    // envia mensagem
    const msg = await client.sendMessage(to, message);
    return res.json({ id: msg.id });
  } catch (err) {
    console.error("Erro ao enviar mensagem:", err);
    return res
      .status(500)
      .json({ error: "Erro ao enviar mensagem", details: err.message });
  }
});

// Endpoint opcional para enviar texto para um número (forma alternativa)
app.post("/send-simple", async (req, res) => {
  try {
    const { countryCode = "55", number, message } = req.body;
    if (!number || !message)
      return res
        .status(400)
        .json({ error: "number e message são necessários" });
    const to = `${countryCode}${number}@c.us`;
    const msg = await client.sendMessage(to, message);
    return res.json({ id: msg.id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

/* // index.js
const qrcode = require("qrcode-terminal");
const express = require("express");
const bodyParser = require("body-parser");
const { Client, LocalAuth } = require("whatsapp-web.js");

const app = express();
app.use(bodyParser.json());

// Inicializa o cliente
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true },
});

// Mostrar QR Code no terminal
client.on("qr", (qr) => {
  console.log("QR recebido — escaneie com o WhatsApp");
  qrcode.generate(qr, { small: true });
});

// WhatsApp conectado
client.on("ready", () => {
  console.log("Cliente pronto!");
});

console.clear();
console.log("Conectado com sucesso, prosseguir para funcionalidades");

client.initialize();

// Lista de números autorizados
const AuthNumbers = [
  "5511994064140@c.us",
  "5511944408147@c.us",
  "5511937099986@c.us",
  "5511965410895@c.us",
];

// 🔥 LISTENER ÚNICO PARA MENSAGENS
client.on("message", async (msg) => {
  const Remetente = msg.from;
  const Eu = msg.fromMe;

  console.log(`📩 Mensagem recebida de ${msg.from}: ${msg.body}`);

  // 💬 Se você mesmo mandar mensagem
  if (Eu) {
    await client.sendMessage(Remetente, "oi");
    return;
  }

  // 🔐 Se número autorizado mandar mensagem
  if (AuthNumbers.includes(Remetente)) {
    await client.sendMessage("5511994064140@c.us", "fala galerinha do youtube");
  }
});

// Inicia servidor HTTP
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));
 */
