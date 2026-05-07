# Product Requirements Document (PRD)

## Project: Fresha Sales Report Bot

### Overview
Automated bot to download sales reports from Fresha partner portal (https://partners.fresha.com) using browser automation with persistent sessions and 2FA handling.

### Goals
- Automate daily/weekly sales report downloads from Fresha
- Maintain persistent sessions to avoid repeated logins
- Handle SMS 2FA exceptions via chat notifications (Telegram/Slack)
- Simulate human-like navigation to avoid detection in "Walled Garden" environments

### Target Users
- Business owners using Fresha who need regular sales reports
- Developers automating report collection workflows

### Functional Requirements

#### Phase 1: Preparación (Preparation)
1. **Persistent Profile Creation**
   - Script must use a local profile directory (e.g., `/bot_session`)
   - Store cookies, localStorage, and session tokens
   - Use Playwright's persistent context feature

2. **Manual Initial Login**
   - First run in non-headless mode (visible browser)
   - User performs manual login with credentials and SMS
   - User checks "Keep me signed in"
   - Browser closes safely, saving session data

#### Phase 2: Ejecución Automática (Automatic Execution)
1. **Launch with Persistent Context**
   - Open browser using saved `/bot_session` profile
   - Validate if session is still active

2. **Session Validation**
   - Navigate to main URL
   - Check for Dashboard (session valid) vs Login page (session expired)
   - If session expired, trigger Phase 3

3. **Human-like Navigation**
   - Navigate through UI: Menu > Reports > Export
   - Avoid direct download links to mimic human behavior
   - Use delays between actions

4. **Download Interception**
   - Listen for download events instead of checking download folder
   - Intercept file stream when site sends the file
   - Rename file (e.g., `reporte_mayo_2026.csv`)
   - Move to designated server/cloud location

#### Phase 3: Gestión de Excepciones (Exception Handling)
1. **SMS Detection**
   - Detect SMS code input field selector
   - Pause bot execution when SMS prompt appears

2. **Notification System**
   - Send message via Telegram/Slack/WhatsApp
   - Message: "Sesión expirada. Esperando código..."

3. **Active Listening**
   - Wait in loop or poll database for 2-3 minutes
   - Accept SMS code via webhook from chat

4. **Resume Flow**
   - Input received code into SMS field
   - Continue with download process

### Technical Architecture

| Component | Function |
|-----------|----------|
| Playwright (Node.js) | Browser automation engine for clicks and navigation |
| Persistent Context | Memory storage to avoid daily SMS requests |
| Stealth Plugin | Modify browser properties to avoid bot detection |
| n8n / Webhook | Bridge for SMS notifications and code reception |

### Non-Functional Requirements
- **Reliability**: Bot should handle network errors and retries
- **Security**: Session data must be stored securely locally
- **Stealth**: Browser fingerprinting protection via stealth plugin
- **Logging**: Comprehensive logs for debugging

### Success Metrics
- Bot successfully logs in without SMS for 30+ days
- Reports downloaded automatically on schedule
- SMS exception handled within 3 minutes of expiration

### Out of Scope
- Data processing/analysis of reports
- Multiple Fresha accounts management
- Mobile app automation
