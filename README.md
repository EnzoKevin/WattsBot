📄 README.md — WattsBot
# 🤖 WattsBot  
Bot para WhatsApp usando **whatsapp-web.js**, com suporte a comandos, salvamento de transações e interação automática.

---

## 📌 Visão Geral

O **WattsBot** é um bot para WhatsApp desenvolvido em **Node.js**, capaz de:

- Conectar ao WhatsApp via QR Code  
- Ler e responder mensagens automaticamente  
- Processar comandos personalizados  
- Salvar dados localmente (JSON)  
- Criar, listar, atualizar e deletar **transações**  
- Criar, listar e deletar **listas**  
- Controlar o fluxo da conversa (aguardar respostas)

Ideal para automações pessoais, organização financeira ou expansão para sistemas maiores.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Função |
|-----------|--------|
| **Node.js** | Ambiente de execução |
| **whatsapp-web.js** | API não oficial do WhatsApp Web |
| **qrcode-terminal** | Exibe QR Code no terminal |
| **Express** | Backend / API opcional |
| **fs** | Persistência em arquivos JSON |
| **body-parser** | Tratamento do corpo de requisições |

---

## 📦 Estrutura do Projeto



WattsBot/
├── index.js
├── package.json
├── transacoes.json
└── services/


---

## 🚀 Como Executar

### 1️⃣ Instale as dependências

```sh
npm install
```

### 2️⃣ Execute o bot
node index.js

### 3️⃣ Leia o QR Code

No terminal aparecerá um QR Code.
Escaneie no WhatsApp em:

Configurações → Aparelhos Conectados → Conectar novo dispositivo

## 📩 Comandos Disponíveis
🔹 1. Salvar transação
!st
O bot pedirá:

Digite descrição, categoria e valor.

Exemplo de resposta:

Almoço comida 35

## 🔹 2. Ver transações
!vt

## 🔹 3. Atualizar transação
!at <id> <nova descrição> <nova categoria> <novo valor>

Exemplo:

!at 123 taxi transporte 50

## 🔹 4. Deletar transação
!d <id>

Bot pedirá:

Digite nome, categoria e quantidade.

## 🔹 6. Ver listas
!ver listas

## 🔹 7. Deletar item da lista
!deletar lista <id>

## 🧠 Funcionamento Interno
✔ Persistência

Os dados são salvos em dois arquivos:

transacoes.json

listas.json

Cada objeto salvo contém:

Para transações:
{
  "id": 171717171,
  "descricao": "Almoço",
  "categoria": "comida",
  "valor": "35",
  "criadoEm": "2025-01-01T12:00:00.000Z",
  "autor": "5511999999999@c.us"
}

Para listas:
{
  "id": 171717171,
  "nome": "Arroz",
  "categoria": "mercado",
  "quantidade": "2"
}

## ✔ Controle de Estado

O bot identifica quando um usuário está:

realizando um cadastro de transação

atualizando algo

Isso evita que comandos e respostas se misturem.

## 🧪 Exemplo de Fluxo Completo

Usuário:

!st

Bot:

Digite descrição, categoria e valor.

Usuário:

Café comida 8

Bot:

Transação salva!

## ⚠ Observações Importantes

O bot não funciona em produção sem sistemas de contêiner, filas e múltiplas instâncias.

Se fechar o terminal, o bot desconecta.

Não funciona com múltiplos números WhatsApp ao mesmo tempo.

## 📚 Referências

https://wwebjs.dev

https://nodejs.org

https://expressjs.com

## 📜 Licença

Livre para uso pessoal e acadêmico.


---
