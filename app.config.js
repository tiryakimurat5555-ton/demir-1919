// app.json'a ek: Firebase dosyası varsa Android bildirimleri açılır. Dosya depoya konmaz (depo herkese açık);
// Expo'da GOOGLE_SERVICES_JSON adlı dosya değişkeni olarak durur.
module.exports = ({ config }) => {
  const dosya = process.env.GOOGLE_SERVICES_JSON;
  return dosya ? { ...config, android: { ...config.android, googleServicesFile: dosya } } : config;
};
