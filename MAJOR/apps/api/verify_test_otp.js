import PocketBase from 'pocketbase';

const pb = new PocketBase('http://127.0.0.1:8090');

async function test() {
  const otpId = 'grduuzz5smevqh4';
  const code = '42336091';
  console.log('Calling authWithOTP with otpId:', otpId, 'and code:', code);
  try {
    const result = await pb.collection('users').authWithOTP(otpId, code);
    console.log('Verification SUCCESS:', result);
  } catch (err) {
    console.error('Verification FAILED:');
    console.error('Status:', err.status);
    console.error('Data:', JSON.stringify(err.data, null, 2));
    console.error('Raw:', err);
  }
}

test();
