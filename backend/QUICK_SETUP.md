# Quick Setup Guide - Fix IPFS/Pinata Error

## Current Issue
You're seeing: **"IPFS not configured. Please configure Pinata API keys in backend .env file"**

## Quick Fix (5 minutes)

### Step 1: Get Pinata API Keys

1. Go to **https://pinata.cloud**
2. Sign up for a **free account** (no credit card required)
3. After logging in, click on **"API Keys"** in the left sidebar
4. Click **"New Key"** button
5. Give it a name (e.g., "PixelGenesis Dev")
6. Copy both:
   - **API Key** (starts with something like `abc123...`)
   - **Secret Key** (starts with something like `xyz789...`)

### Step 2: Add Keys to .env File

1. Open the file: `backend/.env`
2. Add these two lines (replace with your actual keys):

```env
PINATA_API_KEY=your_actual_api_key_here
PINATA_SECRET_KEY=your_actual_secret_key_here
```

**Example:**
```env
PINATA_API_KEY=abc123def456ghi789jkl012mno345pqr678
PINATA_SECRET_KEY=xyz789uvw456rst123opq678def012ghi345
```

### Step 3: Verify Configuration

Run this command in the `backend` directory:
```bash
npm run check-env
```

You should see:
```
✅ PINATA_API_KEY: abcd...xyz
✅ PINATA_SECRET_KEY: wxyz...abcd
✅ All required variables are configured!
```

### Step 4: Restart Your Server

**IMPORTANT:** You MUST restart your backend server after updating .env!

1. Stop your server (press `Ctrl+C` in the terminal where it's running)
2. Start it again:
   ```bash
   npm start
   # or
   npm run dev
   ```

3. Look for this message in the console:
   ```
   ✅ Pinata API keys configured
   ```

### Step 5: Test Upload

Try uploading a file again. You should now see:
- ✅ "📤 Uploading to Pinata IPFS..." in backend console
- ✅ "✅ Successfully uploaded to Pinata: [hash]" 
- ✅ Upload succeeds without errors

## Common Mistakes to Avoid

❌ **Wrong variable names:**
```env
PINACA_API_KEY=...     # ❌ Wrong spelling (PINACA instead of PINATA)
PINATA_KEY=...         # ❌ Missing _API_ part
PINATA_SECRET=...      # ❌ Missing _KEY part
```

✅ **Correct variable names:**
```env
PINATA_API_KEY=...     # ✅ Correct
PINATA_SECRET_KEY=...  # ✅ Correct
```

❌ **Wrong format:**
```env
PINATA_API_KEY = "abc123"  # ❌ Spaces and quotes
PINATA_API_KEY="abc123"   # ❌ Quotes (not needed)
```

✅ **Correct format:**
```env
PINATA_API_KEY=abc123      # ✅ No spaces, no quotes
PINATA_SECRET_KEY=xyz789   # ✅ No spaces, no quotes
```

## Still Having Issues?

1. **Check .env file location:**
   - Must be in: `backend/.env` (same folder as `server.js`)

2. **Verify keys are correct:**
   - Go back to https://pinata.cloud
   - Check your API keys are still active
   - Create new keys if needed

3. **Check server console:**
   - When you start the server, you should see: `✅ Pinata API keys configured`
   - If you see: `⚠️ Pinata API keys not configured`, the .env file isn't being read

4. **Run the checker:**
   ```bash
   cd backend
   npm run check-env
   ```

5. **See detailed guide:**
   - Read `IPFS_SETUP.md` for more troubleshooting

## Need Help?

If you're still stuck:
1. Check the backend console for error messages
2. Run `npm run check-env` to see what's missing
3. Verify your .env file is in the correct location
4. Make sure you restarted the server after updating .env

