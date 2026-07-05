import { spawn } from 'child_process';
import os from 'os';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read apps/api/.env manually to extract variables
try {
    const envPath = path.resolve(__dirname, '../api/.env');
    if (fs.existsSync(envPath)) {
        const envContent = fs.readFileSync(envPath, 'utf8');
        envContent.split(/\r?\n/).forEach(line => {
            const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
            if (match) {
                const key = match[1];
                let value = match[2] || '';
                if (value.length > 0 && value.charAt(0) === '"' && value.charAt(value.length - 1) === '"') {
                    value = value.replace(/\\n/gm, '\n');
                }
                value = value.replace(/(^['"]|['"]$)/g, '').trim();
                process.env[key] = value;
            }
        });
    }
} catch (e) {
    console.error("Failed to load environment variables from apps/api/.env:", e);
}

// Fallback defaults for local development
process.env.PB_SUPERUSER_EMAIL = process.env.PB_SUPERUSER_EMAIL || 'admin@admin.com';
process.env.PB_SUPERUSER_PASSWORD = process.env.PB_SUPERUSER_PASSWORD || 'AdminPassword123!';

const isWin = os.platform() === 'win32';
const bin = isWin ? 'pocketbase.exe' : './pocketbase';

const args = ['serve', '--http=127.0.0.1:8090', '--hooksWatch=false'];

// If the user specified an encryption key in the environment, use it.
// Otherwise, run unencrypted for simple local development.
if (process.env.PB_ENCRYPTION_KEY) {
    args.push('--encryptionEnv=PB_ENCRYPTION_KEY');
    console.log("🔒 Starting PocketBase in encrypted mode using PB_ENCRYPTION_KEY");
} else {
    console.log("🔓 Starting PocketBase in unencrypted mode (local dev)");
}

const child = spawn(bin, args, { stdio: 'inherit', shell: isWin });
child.on('close', (code) => {
    process.exit(code);
});
