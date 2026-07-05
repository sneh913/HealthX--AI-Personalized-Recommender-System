import fs from 'fs';
import path from 'path';

const typesPath = '../../apps/pocketbase/pb_data_backup/types.d.ts';
const content = fs.readFileSync(typesPath, 'utf8');

const lines = content.split('\n');
console.log('Total lines in types.d.ts:', lines.length);

const matches = [];
lines.forEach((line, index) => {
  if (line.includes('$os') || line.includes('openRoot')) {
    matches.push({ lineNum: index + 1, content: line.trim() });
  }
});

console.log('Matches count:', matches.length);
matches.slice(0, 30).forEach(m => console.log(`${m.lineNum}: ${m.content}`));
