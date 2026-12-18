export async function bufferToBase64(buffer: Buffer): Promise<string> {
  return buffer.toString('base64');
}