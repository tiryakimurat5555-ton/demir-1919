// oyun/oyun.html dosyasını uygulamanın içine gömülecek JS dosyasına çevirir.
// Kullanım: node araclar/html-gom.js
const fs = require('fs');
const path = require('path');
const kok = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(kok, 'oyun', 'oyun.html'), 'utf8');
const cikti = '// Bu dosya araclar/html-gom.js ile oyun/oyun.html dosyasından üretilir. Elle düzenlemeyin.\n' +
  'export default ' + JSON.stringify(html) + ';\n';
fs.writeFileSync(path.join(kok, 'src', 'oyunHtml.js'), cikti);
console.log('src/oyunHtml.js yazıldı:', cikti.length, 'bayt');
