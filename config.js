// config.js - Configuración del bot
export default {
  freshaUrl: 'https://partners.fresha.com/reports/report-group/1?category=appointments',
  sessionPath: './bot_session',
  reportPath: './reports',
  headless: false, // true para producción, false para debug
  
  // Delays para evitar detección y rate limiting
  slowMo: 2000, // 2 segundos entre acciones de Playwright
  navigationDelay: 5000, // 5 seg después de navegar
  actionDelay: 3000, // 3 seg entre clics
  retryDelay: 7200000, // 120 min si hay rate limit (2 horas)
  
  // Telegram (opcional para SMS)
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '',
  telegramChatId: process.env.TELEGRAM_CHAT_ID || '',
  
  // Webhook para recibir código SMS
  webhookPort: 3000,
  webhookPath: '/sms-code',
  
  // Timeouts
  smsWaitTimeout: 180000, // 3 minutos
  navigationTimeout: 60000, // 60 segundos (aumentado)
  
  // Selectores (grabados con Playwright Codegen)
  selectors: {
    loginForm: 'form[action*="login"]',
    usernameInput: 'input[placeholder="Enter your email address"]',
    passwordInput: 'input[type="password"]',
    smsInput: 'input[name^="verificationCode"]',
    dashboardIndicator: '[data-testid="dashboard"], .dashboard, nav',
    dateRangeButton: 'button:has-text("Últimos 30 días")',
    dateRangeOption: 'text="La semana pasada"',
    applyButton: 'button:has-text("Aplicar")',
    optionsButton: 'button:has-text("Opciones")',
    exportCSV: 'menuitem:has-text("CSV")',
    exportExcel: 'menuitem:has-text("Excel")',
    keepSignedInCheckbox: 'input[type="checkbox"]'
  }
}
