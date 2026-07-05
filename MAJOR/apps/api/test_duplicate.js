import PocketBase from 'pocketbase';

const pb = new PocketBase('http://127.0.0.1:8090');

async function test() {
  const email = 'duplicate-test-' + Math.random() + '@example.com';
  const pass = 'Password123!';
  
  // Create first user
  console.log('Creating first user with email:', email);
  try {
    await pb.collection('users').create({
      email: email,
      password: pass,
      passwordConfirm: pass
    });
    console.log('First user created successfully.');
  } catch (err) {
    console.error('Failed to create first user:', err);
    return;
  }

  // Create duplicate user
  console.log('Attempting to create duplicate user...');
  try {
    await pb.collection('users').create({
      email: email,
      password: pass,
      passwordConfirm: pass
    });
    console.log('Warning: Duplicate user created without error!');
  } catch (err) {
    console.log('Error status:', err.status);
    console.log('Error data stringified:', JSON.stringify(err.data, null, 2));
  }
}

test();
