// bot.js - Bot principal para descarga automática
import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import config from './config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sessionPath = path.resolve(__dirname, config.sessionPath);
const reportPath = path.resolve(__dirname, config.reportPath);

// Crear carpeta de reportes si no existe
if (!fs.existsSync(reportPath)) {
  fs.mkdirSync(reportPath, { recursive: true });
}

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms + Math.random() * ms));
}

async function runBot(format = 'BOTH') {
  console.log('🤖 Iniciando Fresha Bot...');
  
  const browser = await chromium.launchPersistentContext(sessionPath, {
    headless: config.headless,
    slowMo: config.slowMo,
    args: ['--disable-blink-features=AutomationControlled']
  });

  const page = await browser.newPage();
  
  try {
    const { selectors } = config;
    
    console.log('🌐 Navegando a reportes...');
    await page.goto(config.freshaUrl, { 
      waitUntil: 'networkidle',
      timeout: config.navigationTimeout 
    });
    
    console.log(`📍 URL: ${page.url()}`);
    await delay(config.navigationDelay);
    
    // Verificar si estamos en login (sesión expiró)
    const isLoginPage = page.url().includes('sign-in');
    if (isLoginPage) {
      console.log('❌ Sesión expirada. Requiere login manual.');
      if (!config.headless) {
        console.log('⏸️  Completa el login y presiona Ctrl+C cuando termines.');
        await new Promise(() => {});
      }
      throw new Error('Sesión expirada');
    }
    
    // Seleccionar rango de fechas (solo una vez)
    console.log('📅 Ajustando rango de fechas...');
    await page.getByRole('button', { name: /Últimos 30 días/ }).click();
    await delay(config.actionDelay);
    await page.getByRole('option', { name: 'La semana pasada' }).click();
    await delay(1000);
    await page.getByRole('button', { name: 'Aplicar' }).click();
    await delay(config.actionDelay);
    
    // Determinar qué formatos descargar
    const formats = format.toUpperCase() === 'BOTH' ? ['CSV', 'Excel'] : [format];
    
    for (const fmt of formats) {
      console.log(`\n📥 Descargando ${fmt}...`);
      
      // Clic en Opciones
      await page.getByRole('button', { name: 'Opciones' }).click();
      await delay(1000);
      
      // Configurar listener de descarga
      const downloadPromise = page.waitForEvent('download', { timeout: 30000 });
      
      // Seleccionar formato
      if (fmt === 'CSV') {
        console.log('📊 Seleccionando CSV...');
        await page.getByRole('menuitem', { name: 'CSV' }).click();
      } else {
        console.log('📊 Seleccionando Excel...');
        await page.getByRole('menuitem', { name: 'Excel' }).click();
      }
      
      console.log('⏳ Esperando descarga...');
      const download = await downloadPromise;
      
      const date = new Date();
      const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const extension = fmt === 'CSV' ? 'csv' : 'xlsx';
      const newFilename = `reporte_${formattedDate}.${extension}`;
      const filePath = path.join(reportPath, newFilename);
      
      await download.saveAs(filePath);
      console.log(`✅ ${fmt} guardado: ${newFilename}`);
      
      await delay(2000);
    }
    
    console.log('\n✅ Todas las descargas completadas');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    await page.screenshot({ path: 'error_screenshot.png', fullPage: true });
    console.log('📸 Screenshot guardado: error_screenshot.png');
    
    // Si es rate limit, esperar 120 min
    if (error.message.includes('429') || error.status === 429) {
      console.log('⏳ Rate limit detectado. Esperando 120 minutos...');
      await delay(config.retryDelay);
      console.log('🔄 Reintentando...');
      return runBot(format); // Reintentar
    }
    
    throw error;
  } finally {
    if (config.headless) {
      await browser.close();
    } else {
      console.log('\n⏸️  Navegador abierto. Presiona Ctrl+C para cerrar.');
      await new Promise(() => {});
    }
  }
}

// Ejecutar si es el archivo principal
const isMain = process.argv[1]?.endsWith('bot.js');
if (isMain) {
  const format = process.argv[2] || 'BOTH'; // CSV, EXCEL, o BOTH
  runBot(format).catch(console.error);
}

export { runBot };
