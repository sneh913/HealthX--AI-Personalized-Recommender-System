import fs from 'fs';

const typesPath = '../../apps/pocketbase/pb_data_backup/types.d.ts';
const content = fs.readFileSync(typesPath, 'utf8');

const lines = content.split('\n');
console.log('Printing lines 980 to 1080:');
for (let i = 980; i < 1080; i++) {
  console.log(`${i + 1}: ${lines[i]}`);
}
