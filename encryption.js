const crypto = require("crypto");

const algorithm = "aes-256-cbc";

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

function encrypt(text) {
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  return {
    iv: iv.toString("hex"),
    encryptedData: encrypted,
  };
}

function decrypt(encryptedData, iv) {
  const decipher = crypto.createDecipheriv(
    algorithm,
    key,
    Buffer.from(iv, "hex")
  );
  let decrypted = decipher.update(encryptedData, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
}

console.log("Encrypted Data : ");
const sensitiveData = "My credit card: 1234 5678 9012 3456";
console.log("Original Data: ", sensitiveData);

const encrypted = encrypt(sensitiveData);
console.log("Encrypted: ", encrypted);

console.log("Decryption Data : ");
const decrypted = decrypt(encrypted.encryptedData, encrypted.iv);
console.log("Decrypted: ", decrypted);
console.log("Match: ", decrypted === sensitiveData);
