import fs from 'fs';

const typesPath = '../../apps/pocketbase/pb_data_backup/types.d.ts';
const content = fs.readFileSync(typesPath, 'utf8');

const lines = content.split('\n');
console.log('Finding writeFile:');
lines.forEach((line, index) => {
  if (line.includes('interface writeFile') || line.includes('writeFile(')) {
    console.log(`${index + 1}: ${line.trim()}`);
    // Print 10 lines below
    for (let j = 1; j <= 5; j++) {
      console.log(`  +${j}: ${lines[index + j]}`);
    }
  }
});
