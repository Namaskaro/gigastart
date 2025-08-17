import fs from 'fs';
import path from 'path';
import { Agent as HttpsAgent } from 'node:https';

let httpsAgent: HttpsAgent;

const certPath = path.resolve('../../giga.crt.cer');

if (fs.existsSync(certPath)) {
  // Если файл сертификата есть, создаём HttpsAgent с проверкой
  const ca = fs.readFileSync(certPath);

  httpsAgent = new HttpsAgent({
    ca,
    rejectUnauthorized: true, // ✅ безопасность включена
    keepAlive: true,
  });

  console.log('✅ HttpsAgent создан с сертификатом НУЦ Минцифры');
} else {
  // Если файла нет, падаем или делаем fallback (например, для dev)
  console.warn('⚠️ Файл сертификата mincifry_root_ca.crt не найден. HTTPS-запросы могут падать.');
  httpsAgent = new HttpsAgent({
    rejectUnauthorized: false, // только dev fallback
    keepAlive: true,
  });
}

export { httpsAgent };
