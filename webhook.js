// webhook.js - Servidor webhook para recibir códigos SMS
import express from 'express';
import config from './config.js';
import TelegramBot from 'node-telegram-bot-api';

const app = express();
app.use(express.json());

let latestCode = null;
let codeReceived = null;

// Inicializar bot de Telegram si hay token
let telegramBot = null;
if (config.telegramBotToken) {
  telegramBot = new TelegramBot(config.telegramBotToken, { polling: true });
  
  telegramBot.on('message', (msg) => {
    const code = msg.text?.trim();
    if (code && /^\d{4,8}$/.test(code)) {
      latestCode = code;
      if (codeReceived) {
        codeReceived(code);
      }
      telegramBot.sendMessage(msg.chat.id, `✅ Código ${code} recibido`);
    }
  });
}

// Endpoint para recibir código SMS
app.post(config.webhookPath, (req, res) => {
  const { code } = req.body;
  
  if (!code) {
    return res.status(400).json({ error: 'Código requerido' });
  }
  
  latestCode = code;
  if (codeReceived) {
    codeReceived(code);
  }
  
  res.json({ success: true });
});

// Función para esperar código (usada por bot.js)
export function waitForCode(timeout = config.smsWaitTimeout) {
  return new Promise((resolve, reject) => {
    if (latestCode) {
      const code = latestCode;
      latestCode = null;
      return resolve(code);
    }
    
    codeReceived = (code) => {
      codeReceived = null;
      resolve(code);
    };
    
    setTimeout(() => {
      codeReceived = null;
      reject(new Error('Timeout esperando código SMS'));
    }, timeout);
  });
}

// Notificar vía Telegram
export function notifySMSRequired() {
  if (telegramBot && config.telegramChatId) {
    telegramBot.sendMessage(
      config.telegramChatId,
      '🔐 Sesión expirada en Fresha Bot.\nPor favor, envía el código SMS.'
    );
  }
}

const PORT = config.webhookPort;
app.listen(PORT, () => {
  console.log(`🚀 Webhook escuchando en http://localhost:${PORT}${config.webhookPath}`);
  console.log('📱 Esperando códigos SMS...');
});
