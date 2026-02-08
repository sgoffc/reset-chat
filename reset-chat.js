const express = require("express");
const { MongoClient } = require("mongodb");
const app = express();

const uri = "mongodb+srv://sgoffc:e%2Dsports@cluster0.ojl9qde.mongodb.net/chat";
const client = new MongoClient(uri);

async function resetChat() {
  try {
    await client.connect();
    const db = client.db("chat");
    const messages = db.collection("messages");
    const result = await messages.deleteMany({});
    return `Histórico apagado: ${result.deletedCount} mensagens removidas.`;
  } catch (err) {
    return "Erro ao resetar chat.";
  } finally {
    await client.close();
  }
}

app.get("/reset-chat", async (req, res) => {
  const msg = await resetChat();
  res.send(msg);
});

app.listen(process.env.PORT || 3000);
