import fs from 'fs';
import path from 'path';

const JOKE = "Our company told us to bring our whole selves to work, so I brought my burnout; HR said it was already on the payroll.";

let outputDir;
if (process.env.OUTPUT_DIR) {
	outputDir = process.env.OUTPUT_DIR;
} else {
	outputDir = '/output';
}

fs.mkdirSync(outputDir, { recursive: true });

const filePath = path.join(outputDir, 'entry.txt');
fs.writeFileSync(filePath, JOKE, 'utf-8');
