/**
 * Zero-dependency pure TypeScript ZIP builder (PKZIP Store format) for
 * packaging Spiced Spoon's exported JSON configuration and local assets
 * into a GitHub-ready deployment archive.
 */

export interface ZipInputFile {
  path: string;
  data: Uint8Array;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function writeUint16LE(view: DataView, offset: number, value: number) {
  view.setUint16(offset, value & 0xffff, true);
}

function writeUint32LE(view: DataView, offset: number, value: number) {
  view.setUint32(offset, value >>> 0, true);
}

export function buildZipBlob(files: ZipInputFile[]): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  const now = new Date();
  const dosTime =
    ((now.getHours() & 0x1f) << 11) |
    ((now.getMinutes() & 0x3f) << 5) |
    ((now.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((Math.max(now.getFullYear(), 1980) - 1980) & 0x7f) << 9) |
    (((now.getMonth() + 1) & 0x0f) << 5) |
    (now.getDate() & 0x1f);

  for (const file of files) {
    const cleanPath = file.path.replace(/^\/+/, '');
    const nameBytes = encoder.encode(cleanPath);
    const crc = crc32(file.data);
    const size = file.data.length;

    // Local file header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lhView = new DataView(localHeader.buffer);
    writeUint32LE(lhView, 0, 0x04034b50);
    writeUint16LE(lhView, 4, 20);
    writeUint16LE(lhView, 6, 0x0800); // UTF-8 filename flag
    writeUint16LE(lhView, 8, 0); // Store (no compression)
    writeUint16LE(lhView, 10, dosTime);
    writeUint16LE(lhView, 12, dosDate);
    writeUint32LE(lhView, 14, crc);
    writeUint32LE(lhView, 18, size);
    writeUint32LE(lhView, 22, size);
    writeUint16LE(lhView, 26, nameBytes.length);
    writeUint16LE(lhView, 28, 0);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, file.data);

    // Central directory header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cdView = new DataView(centralHeader.buffer);
    writeUint32LE(cdView, 0, 0x02014b50);
    writeUint16LE(cdView, 4, 20);
    writeUint16LE(cdView, 6, 20);
    writeUint16LE(cdView, 8, 0x0800);
    writeUint16LE(cdView, 10, 0);
    writeUint16LE(cdView, 12, dosTime);
    writeUint16LE(cdView, 14, dosDate);
    writeUint32LE(cdView, 16, crc);
    writeUint32LE(cdView, 20, size);
    writeUint32LE(cdView, 24, size);
    writeUint16LE(cdView, 28, nameBytes.length);
    writeUint16LE(cdView, 30, 0);
    writeUint16LE(cdView, 32, 0);
    writeUint16LE(cdView, 34, 0);
    writeUint16LE(cdView, 36, 0);
    writeUint32LE(cdView, 38, 0);
    writeUint32LE(cdView, 42, offset);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + size;
  }

  let centralSize = 0;
  for (const part of centralParts) {
    centralSize += part.length;
  }

  // End of central directory record (22 bytes)
  const eocd = new Uint8Array(22);
  const eocdView = new DataView(eocd.buffer);
  writeUint32LE(eocdView, 0, 0x06054b50);
  writeUint16LE(eocdView, 4, 0);
  writeUint16LE(eocdView, 6, 0);
  writeUint16LE(eocdView, 8, files.length);
  writeUint16LE(eocdView, 10, files.length);
  writeUint32LE(eocdView, 12, centralSize);
  writeUint32LE(eocdView, 16, offset);
  writeUint16LE(eocdView, 20, 0);

  const blobParts: BlobPart[] = [
    ...localParts.map((u) => new Uint8Array(u)),
    ...centralParts.map((u) => new Uint8Array(u)),
    new Uint8Array(eocd),
  ];

  return new Blob(blobParts, {type: 'application/zip'});
}
