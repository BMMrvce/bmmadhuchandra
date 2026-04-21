import { mkdir, copyFile } from 'node:fs/promises';

const sourceFile = new URL('./portfolio.html', import.meta.url);
const outputDirectory = new URL('./dist/', import.meta.url);
const outputFile = new URL('./dist/index.html', import.meta.url);

await mkdir(outputDirectory, { recursive: true });
await copyFile(sourceFile, outputFile);

console.log('Built dist/index.html from portfolio.html');