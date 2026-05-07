# Tasks

## Estado Actual
- ✅ Sesión persistente funcionando (cookies guardadas)
- ⚠️ Rate limited por Fresha (esperar 120 min entre intentos)
- ✅ **Selector del botón exportar identificado** (grabado con codegen)

## Phase1: Preparación
- [x] Draft PRD, README, tasks documentation
- [x] Initialize Node.js project with Playwright dependencies
- [x] Create persistent profile initialization script (manual login mode)
- [x] Test manual login flow and session persistence

## Phase2: Ejecución Automática
- [x] Implement session validation logic
- [x] **Identificar botón de exportar** (selectores grabados con codegen)
- [x] Implement download interception and file renaming/moving
- [x] Add rate limiting protection (2h delay on 429)
- [ ] Add scheduling (Cron job setup)

## Phase3: Gestión de Excepciones
- [x] Implement SMS 2FA prompt detection
- [x] Integrate Telegram/Slack notification system
- [x] Set up webhook endpoint for SMS code input
- [x] Implement code input and flow resumption
- [x] Handle rate limiting (429) gracefully

## Testing
- [ ] End-to-end test of full flow (post-rate-limit)
- [ ] Test session expiration and exception handling
- [ ] Add error logging and monitoring

## Próximos Pasos
1. ✅ Selectores identificados (usar codegen grabado)
2. Esperar 120 min (rate limit de Fresha)
3. Ejecutar: `node bot.js CSV` o `node bot.js Excel`
4. Verificar descarga en carpeta `/reports`
