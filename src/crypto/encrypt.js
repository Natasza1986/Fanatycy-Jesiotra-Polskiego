const crypto = require('crypto');
const algo = 'aes-256-cbc';
function getKey() {
  const raw = process.env.CRYPTO_KEY;
  if (!raw) throw new Error('CRYPTO_KEY is missing');
  const key = Buffer.from(raw.trim(), 'hex');
  if (key.length !== 32) throw new Error('CRYPTO_KEY must be 32 bytes in hex');
  return key;
}
function encrypt(text = '') {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algo, getKey(), iv);
  const enc = Buffer.concat([cipher.update(String(text), 'utf8'), cipher.final()]);
  return `${iv.toString('hex')}:${enc.toString('hex')}`;
}
function decrypt(data = '') {
  if (!data.includes(':')) return data;
  const [ivHex, encHex] = data.split(':');
  const decipher = crypto.createDecipheriv(algo, getKey(), Buffer.from(ivHex, 'hex'));
  return Buffer.concat([decipher.update(Buffer.from(encHex, 'hex')), decipher.final()]).toString('utf8');
}
module.exports = { encrypt, decrypt };
