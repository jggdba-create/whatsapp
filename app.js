const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware para JSON
app.use(express.json());

// Endpoint GET para verificación de Meta
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  // Verificar que el modo y token coincidan
  if (mode && token) {
    if (mode === 'subscribe' && token === process.env.VERIFY_TOKEN) {
      console.log('Webhook verificado correctamente');
      return res.status(200).send(challenge);
    } else {
      console.log('Error en verificación - token no coincide');
      return res.sendStatus(403);
    }
  }

  res.sendStatus(400);
});

// Endpoint POST para recibir mensajes
app.post('/webhook', (req, res) => {
  const body = req.body;

  // Verificar que sea un mensaje de WhatsApp
  if (body.object) {
    if (
      body.entry &&
      body.entry[0].changes &&
      body.entry[0].changes[0].value.messages &&
      body.entry[0].changes[0].value.messages[0]
    ) {
      const message = body.entry[0].changes[0].value.messages[0];
      const from = message.from;
      const messageBody = message.text.body;

      console.log('Mensaje recibido de:', from);
      console.log('Contenido:', messageBody);

      // Aquí puedes agregar lógica para responder
      // Por ejemplo, enviar un mensaje de vuelta usando la API de WhatsApp
    }

    return res.sendStatus(200);
  }

  res.sendStatus(404);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
