import fs from 'fs';

const typesPath = '../../apps/pocketbase/pb_data_backup/types.d.ts';
const content = fs.readFileSync(typesPath, 'utf8');

const lines = content.split('\n');
console.log('Printing lines 2240 to 2260:');
for (let i = 2239; i < 2260; i++) {
  console.log(`${i + 1}: ${lines[i]}`);
}
