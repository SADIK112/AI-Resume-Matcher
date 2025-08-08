export function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export function getFileExtension(filename: string) {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2);
}

export function isPdfFile(filename: string) {
  return getFileExtension(filename).toLowerCase() === 'pdf';
}

export function isDocFile(filename: string) {
  const docExtensions = ['doc', 'docx'];
  const ext = getFileExtension(filename).toLowerCase();
  return docExtensions.includes(ext);
}
