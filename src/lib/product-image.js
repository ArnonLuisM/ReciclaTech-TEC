import "server-only";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const IMAGE_TYPES = {
  "image/jpeg": { ext: "jpg", signature: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  "image/png": { ext: "png", signature: (b) => b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) },
  "image/webp": { ext: "webp", signature: (b) => b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP" },
};

function stripJpegMetadata(input) {
  const parts = [input.subarray(0, 2)];
  let offset = 2;
  while (offset < input.length) {
    const start = offset;
    if (input[offset] !== 0xff) throw new Error("A imagem JPEG está inválida.");
    while (input[offset] === 0xff) offset += 1;
    const marker = input[offset++];
    if (marker === 0xda) {
      parts.push(input.subarray(start));
      break;
    }
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7) || marker === 0x01) {
      parts.push(input.subarray(start, offset));
      continue;
    }
    if (offset + 2 > input.length) throw new Error("A imagem JPEG está inválida.");
    const length = input.readUInt16BE(offset);
    const end = offset + length;
    if (length < 2 || end > input.length) throw new Error("A imagem JPEG está inválida.");
    if (marker !== 0xe1 && marker !== 0xed) parts.push(input.subarray(start, end));
    offset = end;
  }
  return Buffer.concat(parts);
}

function stripPngMetadata(input) {
  const parts = [input.subarray(0, 8)];
  let offset = 8;
  const metadataChunks = new Set(["eXIf", "tEXt", "iTXt", "zTXt"]);
  while (offset + 12 <= input.length) {
    const length = input.readUInt32BE(offset);
    const end = offset + length + 12;
    if (end > input.length) throw new Error("A imagem PNG está inválida.");
    const type = input.toString("ascii", offset + 4, offset + 8);
    if (!metadataChunks.has(type)) parts.push(input.subarray(offset, end));
    offset = end;
    if (type === "IEND") break;
  }
  if (offset !== input.length) throw new Error("A imagem PNG está inválida.");
  return Buffer.concat(parts);
}

function stripWebpMetadata(input) {
  const parts = [input.subarray(0, 12)];
  let offset = 12;
  while (offset + 8 <= input.length) {
    const length = input.readUInt32LE(offset + 4);
    const paddedLength = length + (length % 2);
    const end = offset + 8 + paddedLength;
    if (end > input.length) throw new Error("A imagem WebP está inválida.");
    const type = input.toString("ascii", offset, offset + 4);
    if (type !== "EXIF" && type !== "XMP ") parts.push(input.subarray(offset, end));
    offset = end;
  }
  if (offset !== input.length) throw new Error("A imagem WebP está inválida.");
  const output = Buffer.concat(parts);
  output.writeUInt32LE(output.length - 8, 4);
  return output;
}

export async function saveProductImage(file) {
  if (!file || typeof file.arrayBuffer !== "function" || file.size === 0) {
    throw new Error("Envie uma imagem do produto.");
  }
  if (file.size > MAX_IMAGE_BYTES) throw new Error("A imagem deve ter no máximo 5 MB.");
  const imageType = IMAGE_TYPES[file.type];
  if (!imageType) throw new Error("Use uma imagem JPEG, PNG ou WebP.");
  const source = Buffer.from(await file.arrayBuffer());
  if (!imageType.signature(source)) throw new Error("O arquivo enviado não é uma imagem válida.");
  const buffer = file.type === "image/jpeg" ? stripJpegMetadata(source)
    : file.type === "image/png" ? stripPngMetadata(source)
      : stripWebpMetadata(source);

  const filename = `${randomUUID()}.${imageType.ext}`;
  const directory = path.join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, filename), buffer, { flag: "wx" });
  return `/uploads/${filename}`;
}
