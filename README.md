<p align="center">
  <a href="https://soul23.mx">
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcset="https://raw.githubusercontent.com/marcogll/mg_data_storage/refs/heads/main/soul23/logo/soul23_logo_wh.png">
      <source
        media="(prefers-color-scheme: light)"
        srcset="https://raw.githubusercontent.com/marcogll/mg_data_storage/refs/heads/main/soul23/logo/soul23_logo_blk.png">
      <img
        src="https://raw.githubusercontent.com/marcogll/mg_data_storage/refs/heads/main/soul23/logo/soul23_logo_blk.png"
        width="110"
        alt="Soul:23">
    </picture>
  </a>
</p>

<h1 align="center">Fresha Sales Report Bot</h1>


[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/main/LICENSE)

<p align="center">
  Automatización para la descarga y procesamiento de reportes de ventas en Fresha.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-3a3a3a?style=flat-square&logo=nodedotjs&logoColor=white">
  <img src="https://img.shields.io/badge/Playwright-3a3a3a?style=flat-square&logo=playwright&logoColor=white">
  <img src="https://img.shields.io/badge/JavaScript-3a3a3a?style=flat-square&logo=javascript&logoColor=white">
  <img src="https://img.shields.io/badge/Telegram-3a3a3a?style=flat-square&logo=telegram&logoColor=white">
  <img src="https://img.shields.io/badge/n8n-3a3a3a?style=flat-square&logo=n8n&logoColor=white">
</p>

---

## Description

Automatización para la descarga y procesamiento de reportes de ventas en Fresha: descarga automatizada con Playwright, procesamiento de datos y envío de reportes por Telegram e integración con n8n.

Construido con Node.js y JavaScript.

## Características

- ✅ Sesiones persistentes (evita login diario)
- ✅ Navegación humana (evita detección)
- ✅ Manejo de SMS 2FA vía Telegram/Slack
- ✅ Intercepción de descargas en tiempo real
- ✅ Renombrado automático de archivos

## Requisitos

- Node.js 18+
- npm o yarn
- Cuenta en Fresha con acceso a reportes

## Instalación

```bash
# Clonar o crear directorio del proyecto
cd fresha_botReports

# Inicializar proyecto
npm init -y

# Instalar Playwright
npm install playwright playwright-extra puppeteer-extra-plugin-stealth

# Instalar navegadores
npx playwright install chromium
```

## Uso

### 1. Preparación (Primera vez)

```bash
# Ejecutar en modo visible para login manual
node init_session.js
```

Esto abrirá un navegador donde debes:
1. Hacer login con tu usuario y contraseña
2. Ingresar el código SMS
3. Marcar "Mantener sesión iniciada"
4. Cerrar el navegador (las cookies se guardan solas)

### 2. Ejecución Automática

```bash
# Ejecutar bot en modo headless (automático)
node bot.js
```

### 3. Programación (Cron)

```bash
# Editar crontab
crontab -e

# Ejecutar cada día a las 8 AM
0 8 * * * cd /path/to/fresha_botReports && node bot.js
```

## Configuración

Edita `config.js` con tus valores:

```javascript
export default {
  freshaUrl: 'https://partners.fresha.com/reports/table/appointment-list',
  sessionPath: './bot_session',
  reportPath: './reports',
  headless: true, // false para debug
  telegramBotToken: 'TU_TOKEN', // opcional para SMS
  telegramChatId: 'TU_CHAT_ID'
}
```

## Estructura del Proyecto

```
fresha_botReports/
├── README.md
├── PRD.md
├── tasks.md
├── package.json
├── config.js
├── init_session.js    # Login manual inicial
├── bot.js             # Bot principal
├── find_export_button.js  # Utilidad para encontrar botón exportar
├── debug_session.js   # Debug de sesión
├── webhook.js         # Endpoint para recibir códigos
├── bot_session/       # Sesión persistente (ignorar)
└── reports/           # Reportes descargados
```

## Estado Actual

- ✅ Sesión persistente funcionando
- ✅ Cookies guardadas correctamente
- ⚠️ **Botón de exportar**: Pendiente identificar selector correcto
- ⚠️ **Rate Limited**: Fresha bloqueó por 120 min (usar delays más largos)

## Pendientes

1. **Identificar botón de exportar**: Usar inspector del navegador
2. **Evitar detección**: Aumentar delays entre requests (5-10 min)
3. **Stealth mejorado**: Configurar User-Agent y fingerprints
4. **Reintentos**: Manejar 429 (Too Many Requests)
5. **SMS webhook**: Completar integración con Telegram

## Flujo de Trabajo

### Fase 1: Preparación
- Crear perfil persistente en `/bot_session`
- Login manual inicial
- Guardar cookies y tokens

### Fase 2: Ejecución
- Validar sesión activa
- Navegar: Menú > Reportes > Exportar
- Interceptar descarga
- Renombrar archivo (ej. `reporte_mayo_2026.csv`)

### Fase 3: Excepciones
- Detectar campo SMS
- Notificar vía Telegram/Slack
- Esperar código (2-3 min)
- Reanudar flujo

## Tecnologías

| Componente | Función |
|-----------|----------|
| Playwright | Motor de automatización |
| Persistent Context | Memoria de sesión |
| Stealth Plugin | Evitar detección |
| n8n / Webhook | Puente SMS |

## Troubleshooting

**Sesión expirada frecuentemente:**
- Verifica que marcaste "Mantener sesión iniciada"
- Revisa que `/bot_session` no se borre

**Detección de bot:**
- Aumenta los delays entre acciones
- Verifica que stealth plugin esté activo

**SMS no llega:**
- Revisa configuración de Telegram/Slack
- Verifica que el webhook funcione

## Licencia

MIT
