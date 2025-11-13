/**
 * Environment Setup Helper Script
 * This script helps verify and set up your .env file for Pinata IPFS configuration
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config();

console.log('🔍 Checking .env configuration...\n');

const envPath = path.join(__dirname, '.env');
const requiredVars = {
  'PINATA_API_KEY': 'Pinata API Key (get from https://pinata.cloud)',
  'PINATA_SECRET_KEY': 'Pinata Secret Key (get from https://pinata.cloud)'
};

const optionalVars = {
  'PORT': 'Server port (default: 8000)',
  'MONGODB_URI': 'MongoDB connection string',
  'RPC_URL': 'Ethereum RPC URL',
  'FRONTEND_URL': 'Frontend URL for CORS'
};

let hasErrors = false;
let missingVars = [];

console.log('📋 Required Variables:');
console.log('─'.repeat(50));
for (const [varName, description] of Object.entries(requiredVars)) {
  const value = process.env[varName];
  if (!value || value.includes('your_') || value === '') {
    console.log(`❌ ${varName}: MISSING or placeholder value`);
    console.log(`   ${description}`);
    missingVars.push(varName);
    hasErrors = true;
  } else {
    // Show first and last 4 characters for security
    const masked = value.length > 8 
      ? `${value.substring(0, 4)}...${value.substring(value.length - 4)}`
      : '***';
    console.log(`✅ ${varName}: ${masked}`);
  }
}

console.log('\n📋 Optional Variables:');
console.log('─'.repeat(50));
for (const [varName, description] of Object.entries(optionalVars)) {
  const value = process.env[varName];
  if (value) {
    console.log(`✅ ${varName}: Set`);
  } else {
    console.log(`⚪ ${varName}: Not set (using default)`);
  }
}

if (hasErrors) {
  console.log('\n❌ Configuration Issues Found!\n');
  console.log('To fix this, add the following to your backend/.env file:\n');
  console.log('# Pinata IPFS Configuration');
  console.log('# Get your keys from https://pinata.cloud');
  console.log('# 1. Sign up for a free account');
  console.log('# 2. Go to API Keys section');
  console.log('# 3. Create a new API key');
  console.log('# 4. Copy your API Key and Secret Key\n');
  
  for (const varName of missingVars) {
    console.log(`${varName}=your_${varName.toLowerCase()}_here`);
  }
  
  console.log('\n⚠️  Important:');
  console.log('1. Replace the placeholder values with your actual keys');
  console.log('2. Make sure variable names are exactly: PINATA_API_KEY and PINATA_SECRET_KEY');
  console.log('3. No spaces around the = sign');
  console.log('4. No quotes around the values');
  console.log('5. Restart your server after updating .env file\n');
  
  process.exit(1);
} else {
  console.log('\n✅ All required variables are configured!');
  console.log('🚀 Your IPFS/Pinata setup looks good.\n');
  process.exit(0);
}

