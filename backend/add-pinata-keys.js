/**
 * Helper script to add Pinata API keys to .env file
 * This script helps you add the required Pinata configuration
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const envPath = path.join(__dirname, '.env');

console.log('🔧 Pinata API Keys Setup Helper\n');
console.log('This script will help you add Pinata API keys to your .env file.\n');
console.log('If you don\'t have Pinata API keys yet:');
console.log('1. Go to https://pinata.cloud');
console.log('2. Sign up for a free account');
console.log('3. Go to "API Keys" section');
console.log('4. Create a new API key');
console.log('5. Copy your API Key and Secret Key\n');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setup() {
  try {
    // Check if .env exists
    let envContent = '';
    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, 'utf8');
      console.log('✅ Found existing .env file\n');
    } else {
      console.log('📝 Creating new .env file\n');
    }

    // Check if keys already exist
    const hasApiKey = envContent.includes('PINATA_API_KEY=');
    const hasSecretKey = envContent.includes('PINATA_SECRET_KEY=');

    if (hasApiKey && hasSecretKey) {
      console.log('⚠️  Pinata keys already exist in .env file.');
      const overwrite = await askQuestion('Do you want to update them? (y/n): ');
      if (overwrite.toLowerCase() !== 'y' && overwrite.toLowerCase() !== 'yes') {
        console.log('\n✅ Keeping existing keys. Exiting...');
        rl.close();
        return;
      }
      // Remove existing keys
      envContent = envContent.replace(/PINATA_API_KEY=.*/g, '');
      envContent = envContent.replace(/PINATA_SECRET_KEY=.*/g, '');
    }

    // Get API keys from user
    console.log('\n📝 Please enter your Pinata API keys:\n');
    const apiKey = await askQuestion('Enter PINATA_API_KEY: ');
    const secretKey = await askQuestion('Enter PINATA_SECRET_KEY: ');

    if (!apiKey || !secretKey || apiKey.trim() === '' || secretKey.trim() === '') {
      console.log('\n❌ Error: Both API key and Secret key are required!');
      rl.close();
      process.exit(1);
    }

    // Validate keys don't contain placeholder text
    if (apiKey.includes('your_') || secretKey.includes('your_') || 
        apiKey.includes('here') || secretKey.includes('here')) {
      console.log('\n⚠️  Warning: It looks like you might have entered placeholder values.');
      console.log('Please make sure you\'re using your actual API keys from https://pinata.cloud\n');
    }

    // Prepare new content
    let newContent = envContent.trim();
    
    // Remove trailing newlines
    while (newContent.endsWith('\n') || newContent.endsWith('\r')) {
      newContent = newContent.slice(0, -1);
    }

    // Add Pinata configuration section if it doesn't exist
    if (!newContent.includes('# Pinata IPFS Configuration')) {
      if (newContent && !newContent.endsWith('\n')) {
        newContent += '\n\n';
      }
      newContent += '# Pinata IPFS Configuration\n';
      newContent += '# Get your keys from https://pinata.cloud\n';
    }

    // Add or update the keys
    if (newContent.includes('PINATA_API_KEY=')) {
      newContent = newContent.replace(/PINATA_API_KEY=.*/g, `PINATA_API_KEY=${apiKey.trim()}`);
    } else {
      newContent += `PINATA_API_KEY=${apiKey.trim()}\n`;
    }

    if (newContent.includes('PINATA_SECRET_KEY=')) {
      newContent = newContent.replace(/PINATA_SECRET_KEY=.*/g, `PINATA_SECRET_KEY=${secretKey.trim()}`);
    } else {
      newContent += `PINATA_SECRET_KEY=${secretKey.trim()}\n`;
    }

    // Write to file
    fs.writeFileSync(envPath, newContent, 'utf8');
    
    console.log('\n✅ Successfully added Pinata API keys to .env file!');
    console.log('\n⚠️  IMPORTANT: Restart your backend server for changes to take effect.');
    console.log('   Stop the server (Ctrl+C) and run: npm start or npm run dev\n');
    
    // Verify
    console.log('🔍 Verifying configuration...');
    require('dotenv').config({ path: envPath });
    if (process.env.PINATA_API_KEY && process.env.PINATA_SECRET_KEY) {
      const maskedApi = process.env.PINATA_API_KEY.length > 8 
        ? `${process.env.PINATA_API_KEY.substring(0, 4)}...${process.env.PINATA_API_KEY.substring(process.env.PINATA_API_KEY.length - 4)}`
        : '***';
      const maskedSecret = process.env.PINATA_SECRET_KEY.length > 8
        ? `${process.env.PINATA_SECRET_KEY.substring(0, 4)}...${process.env.PINATA_SECRET_KEY.substring(process.env.PINATA_SECRET_KEY.length - 4)}`
        : '***';
      console.log(`✅ PINATA_API_KEY: ${maskedApi}`);
      console.log(`✅ PINATA_SECRET_KEY: ${maskedSecret}`);
      console.log('\n🎉 Configuration complete!');
    }

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

setup();

