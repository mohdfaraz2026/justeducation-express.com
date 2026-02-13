# MongoDB Connection Troubleshooting

## Current Error
```
❌ MongoDB connection failed: querySrv ECONNREFUSED _mongodb._tcp.database.5lmqytp.mongodb.net
```

## What This Means
- `querySrv` = MongoDB is trying to look up DNS SRV records
- `ECONNREFUSED` = DNS lookup is failing
- This is a **network/DNS issue**, not a database configuration issue

## Possible Causes

### 1. Internet Connection
Your computer might not have internet access or DNS resolution is blocked.

**Test:**
```bash
# Test internet connectivity
ping google.com

# Test DNS resolution
nslookup database.5lmqytp.mongodb.net
```

### 2. VPN/Proxy Issues
If you're using a VPN or proxy, it might be blocking MongoDB Atlas connections.

**Fix:**
- Disable VPN temporarily
- Configure proxy settings if using corporate network

### 3. Firewall/Antivirus
Windows Firewall or antivirus might be blocking MongoDB connections.

**Fix:**
- Temporarily disable Windows Firewall
- Add Node.js to firewall exceptions
- Check antivirus settings

### 4. DNS Cache Issue
Your DNS cache might have stale entries.

**Fix (Windows PowerShell):**
```powershell
# Clear DNS cache
ipconfig /flushdns

# Restart winsock
netsh winsock reset
```

### 5. MongoDB Atlas Cluster Status
Even if you say database is OK, the cluster might be:
- Paused (auto-pause after inactivity)
- Being updated
- In a different region with network routing issues

**Check:**
1. Go to https://cloud.mongodb.com
2. Check if cluster shows "Active" status
3. Verify cluster isn't paused

### 6. Network Provider DNS Issue
Your ISP's DNS servers might not be resolving MongoDB Atlas addresses.

**Fix - Use Google DNS:**

**Windows:**
1. Open Network Settings
2. Change adapter options
3. Right-click your network → Properties
4. Select IPv4 → Properties
5. Use these DNS servers:
   - Preferred: `8.8.8.8`
   - Alternate: `8.8.4.4`

## Quick Fixes to Try (In Order)

### Fix 1: Use Standard Connection String Instead of SRV
```env
# Current (SRV format - requires DNS)
MONGODB_URI=mongodb+srv://user:pass@database.5lmqytp.mongodb.net/?appName=database

# Try standard format (without DNS SRV)
MONGODB_URI=mongodb://useredu:A17W83RC0gKXbtYL@ac-xxxxxxx-shard-00-00.5lmqytp.mongodb.net:27017,ac-xxxxxxx-shard-00-01.5lmqytp.mongodb.net:27017,ac-xxxxxxx-shard-00-02.5lmqytp.mongodb.net:27017/?ssl=true&replicaSet=atlas-xxxxx-shard-0&authSource=admin
```

### Fix 2: Flush DNS (Run in PowerShell as Admin)
```powershell
ipconfig /flushdns
ipconfig /registerdns
```

### Fix 3: Restart Backend
```bash
# Ctrl+C to stop
# Then restart
npm run dev
```

### Fix 4: Test with Different Network
- Try mobile hotspot
- Try different WiFi network
- Use phone tethering

## How to Get Standard Connection String

1. Go to MongoDB Atlas → Database → Connect
2. Click "Connect your application"
3. Choose "Driver: Node.js"
4. Copy the connection string
5. You'll see a dropdown that says "Include full driver code example"
6. Look for the standard format (starts with `mongodb://` not `mongodb+srv://`)

## Still Not Working?

If DNS continues to fail, you have two options:

### Option A: Use Local MongoDB
```bash
# Install MongoDB locally
# Then use:
MONGODB_URI=mongodb://localhost:27017/justeducation
```

### Option B: Wait and Retry
Sometimes MongoDB Atlas or your network provider has temporary issues. Try again in 5-10 minutes.

## Check If It's Really a Network Issue

Run this test script:

**create: test-dns.js**
```javascript
const dns = require('dns');

dns.resolveSrv('_mongodb._tcp.database.5lmqytp.mongodb.net', (err, addresses) => {
  if (err) {
    console.log('❌ DNS Lookup Failed:', err.message);
    console.log('This confirms it\'s a network/DNS issue');
  } else {
    console.log('✅ DNS Lookup Success:', addresses);
    console.log('DNS is working, issue is elsewhere');
  }
});
```

**Run:**
```bash
node test-dns.js
```

## Most Likely Solution for You

Based on your error, try these in order:

1. **Flush DNS cache** (most common fix)
2. **Disable VPN** if using one
3. **Check MongoDB Atlas** - ensure cluster is active
4. **Try different network** - mobile hotspot
5. **Use Google DNS** (8.8.8.8, 8.8.4.4)

One of these should resolve it!
