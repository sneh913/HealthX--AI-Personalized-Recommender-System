import PocketBase from 'pocketbase';

const pb = new PocketBase('http://127.0.0.1:8090');

async function test() {
  const email = 'test-realtime-otp@example.com';
  
  // Create user if not exists
  try {
    const tempPassword = 'PassWord123!' + Math.random();
    await pb.collection('users').create({
      email: email,
      password: tempPassword,
      passwordConfirm: tempPassword,
    });
    console.log('Created user successfully');
  } catch (e) {
    console.log('User might already exist:', e.message || e);
  }

  console.log('Calling requestOTP for email:', email);
  try {
    const result = await pb.collection('users').requestOTP(email);
    console.log('requestOTP result:', result);
  } catch (err) {
    console.error('requestOTP error status:', err.status);
    console.error('requestOTP error data:', JSON.stringify(err.data, null, 2));
    console.error('requestOTP error raw:', err);
  }
}

test();
