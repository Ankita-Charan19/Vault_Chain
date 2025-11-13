# IPFS Setup Guide

## Why You're Getting Mock/Test Hashes

If you're seeing warnings about "test/mock hash", it means your backend is not configured with a real IPFS service. The system is generating mock hashes for development purposes, which won't work on real IPFS gateways.

## Solution: Configure Pinata (Recommended)

Pinata is a reliable IPFS pinning service that ensures your files are always accessible.

### Step 1: Get Pinata API Keys

1. Go to [Pinata Cloud](https://pinata.cloud)
2. Sign up for a free account
3. Go to **API Keys** section
4. Create a new API key
5. Copy your **API Key** and **Secret Key**

### Step 2: Configure Backend

1. Navigate to your backend directory:
   ```bash
   cd backend
   ```

2. Create or edit `.env` file:
   ```bash
   # Add these lines to your .env file
   PINATA_API_KEY=your_pinata_api_key_here
   PINATA_SECRET_KEY=your_pinata_secret_key_here
   ```

3. Restart your backend server:
   ```bash
   npm start
   # or
   npm run dev
   ```

### Step 3: Verify Configuration

After configuring Pinata, when you upload a document:
- You should see "📤 Uploading to Pinata IPFS..." in the backend console
- You should see "✅ Successfully uploaded to Pinata: [hash]" 
- The IPFS hash will be exactly 46 characters (CIDv0 format)
- The hash will work on all IPFS gateways

## Alternative: Use Local IPFS Node

If you prefer to use a local IPFS node:

1. Install IPFS:
   ```bash
   # Using npm
   npm install -g ipfs
   
   # Or download from https://ipfs.io/install
   ```

2. Initialize and start IPFS:
   ```bash
   ipfs init
   ipfs daemon
   ```

3. Add to your backend `.env`:
   ```env
   USE_LOCAL_IPFS=true
   IPFS_HOST=127.0.0.1
   IPFS_PORT=5001
   ```

## Troubleshooting

### Error: "IPFS upload failed. Please configure Pinata API keys" or "IPSF error"

**Common Causes & Solutions:**

1. **Variable names are incorrect (common typo: PINACA instead of PINATA)**
   - ✅ Correct: `PINATA_API_KEY` and `PINATA_SECRET_KEY`
   - ❌ Wrong: `PINACA_API_KEY`, `PINATA_KEY`, `PINATA_SECRET`, etc.
   - Check your `.env` file in the `backend` directory and ensure exact spelling

2. **.env file is in the wrong location**
   - The `.env` file must be in the `backend` directory (same folder as `server.js`)
   - Path should be: `backend/.env`

3. **Server not restarted after adding .env variables**
   - After adding or modifying `.env` file, you MUST restart your backend server
   - Stop the server (Ctrl+C) and restart with `npm start` or `npm run dev`

4. **API keys are placeholder values**
   - Make sure you've replaced `your_pinata_api_key_here` with your actual API key
   - Get real keys from https://pinata.cloud

5. **API keys are incorrect or expired**
   - Verify your keys at https://pinata.cloud
   - Create new API keys if needed
   - Make sure there are no extra spaces or quotes around the values in `.env`

**Example of correct .env format:**
```env
PINATA_API_KEY=abc123def456ghi789
PINATA_SECRET_KEY=xyz789uvw456rst123
```

**NOT like this:**
```env
PINATA_API_KEY="abc123def456ghi789"  # ❌ No quotes needed
PINACA_API_KEY=abc123def456ghi789    # ❌ Wrong spelling
PINATA_KEY=abc123def456ghi789        # ❌ Wrong variable name
```

### Error: "Pinata authentication failed" (401/403)

**Solution**: 
- Your API keys are incorrect or expired
- Go to https://pinata.cloud and verify your API keys
- Create new API keys if needed
- Make sure you copied both the API Key AND Secret Key correctly

### Error: "form-data package is required for Pinata uploads"

**Solution**: Install the form-data package:
```bash
cd backend
npm install form-data
```

### Error: "Network error: Could not connect to Pinata API"

**Solution**:
- Check your internet connection
- Verify you can access https://pinata.cloud in your browser
- Check if your firewall or proxy is blocking the connection

### Warning: "This appears to be a test/mock hash"

**Solution**: This means your backend is using mock hashes. Configure Pinata or a local IPFS node as described above.

### Still having issues?

1. Check the backend console logs when you start the server - you should see:
   - `✅ Pinata API keys configured` (if keys are set correctly)
   - `⚠️  Pinata API keys not configured` (if keys are missing)

2. Verify your .env file is being loaded:
   - Add a test variable like `TEST_VAR=hello` to your .env
   - Check if `process.env.TEST_VAR` is accessible in your code

3. Make sure there are no syntax errors in your .env file:
   - No spaces around the `=` sign
   - No quotes unless the value contains spaces
   - Each variable on its own line

## Free Pinata Account Limits

- Free tier: 1 GB storage, unlimited requests
- Perfect for development and testing
- Upgrade for production use

## Verification

After setup, upload a new document and check:
- ✅ IPFS hash is exactly 46 characters
- ✅ No "test/mock hash" warning
- ✅ Can view document on IPFS gateways
- ✅ Verification works correctly

