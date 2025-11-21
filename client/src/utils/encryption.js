export function encryptMessage(msg) {
  // Simple example, replace with AES for production
  return btoa(msg);
}

export function decryptMessage(msg) {
  return atob(msg);
}
