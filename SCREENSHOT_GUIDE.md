# SwiftParcel Screenshot Guide - ALL TASKS

## 📸 TASK 1 - React Components & Routing

### Screenshot 1.1 - MyParcelsPage with ParcelCards
1. Open: **http://localhost:5173**
2. Login: `pruthavi@test.com` / `Test1234`
3. Click **My Parcels** in navbar
4. You should see ParcelCards with:
   - Blue BOOKED status badges
   - Tracking IDs
   - Destination cities
   - Weight, service type, charge
   - EXPRESS tag on express parcels
   - Cancel button on booked parcels
5. **Status filter dropdown** should be visible at top
6. 📸 **Take screenshot showing cards + filter**

---

## 📸 TASK 2 - API + Lazy Loading

### Screenshot 2.1 - Build Output (AgentPanel chunk)
1. Open **PowerShell/Terminal**
2. Run:
```
cd "c:\Users\Pruthavi\Downloads\awdf external exam\itue301-exam-24IT045-A\frontend"
npm run build
```
3. You'll see output like:
```
dist/assets/AgentPanel-BDdHtwKF.js    1.56 kB    ← SEPARATE CHUNK!
dist/assets/index-CsgSyE4k.js       172.02 kB    ← MAIN BUNDLE
```
4. 📸 **Take screenshot of terminal showing both files**

### Screenshot 2.2 - Network Tab Slow 3G (AgentPanel lazy loads)
1. Open **http://localhost:5173** in Chrome
2. Press **F12** → **Network** tab
3. Select **Slow 3G** from throttle dropdown
4. Click **Clear** (🚫 icon)
5. Login as agent: `agent@swiftparcel.com` / `Agent1234`
6. Click **Agent Panel** in navbar
7. Watch Network tab → `AgentPanel-BDdHtwKF.js` loads NOW (not before)
8. 📸 **Take screenshot showing AgentPanel chunk loading**

---

## 📸 TASK 3 - Postman Backend API

**FRESH TOKEN (copy this):**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMThlNTI2NWJlOTQ3MzkwZDRkMTViYiIsInJvbGUiOiJjdXN0b21lciIsImlhdCI6MTc5Njc5NjQzMywiZXhwIjoxNzk2ODAwMDMzfQ.T29zcM5J6pNGKebUBzlXBRT6nljfAwgaWhDo7cZwKJo
```

### Screenshot 3.1 - POST /api/v1/parcels → 201
**In Postman:**
- Method: `POST`
- URL: `http://localhost:3000/api/v1/parcels`
- **Headers:**
  - `Authorization`: `Bearer <token from above>`
  - `Content-Type`: `application/json`
- **Body (raw JSON):**
```json
{
  "originHubId": "6b18e2985be947390d4d15b0",
  "destinationCity": "Bangalore",
  "weightKg": 3,
  "serviceType": "express"
}
```
- Click **Send** → Response shows **201 Created**
- 📸 **Take screenshot showing 201 status + response body with trackingId**

### Screenshot 3.2 - 409 Error (duplicate email)
- Method: `POST`
- URL: `http://localhost:3000/api/v1/auth/register`
- **Body (raw JSON):**
```json
{
  "name": "Test User",
  "email": "pruthavi@test.com",
  "password": "Test1234",
  "phone": "9876543210"
}
```
- Click **Send** → Response shows **409 Conflict**
- 📸 **Take screenshot showing 409 + "Email already registered" message**

---

## 📸 TASK 4 - MongoDB Document

### Screenshot 4.1 - Parcel in MongoDB Compass
1. Open **MongoDB Compass**
2. Connect to: `mongodb://localhost:27017`
3. Click database: `swiftparcel`
4. Click collection: `parcels`
5. You'll see parcel documents with:
   - trackingId (SP...)
   - customerId
   - originHubId
   - destinationCity
   - weightKg
   - serviceType
   - charge
   - status
6. 📸 **Take screenshot showing at least one parcel document**

---

## 📸 TASK 5 - Caching & Event-Driven

### Screenshot 5.1 - X-Cache MISS then HIT
**In Postman:**
- Method: `GET`
- URL: `http://localhost:3000/api/v1/hubs`
- Click **Send** → Go to **Headers** tab in response → Find `X-Cache: MISS`
- 📸 **Screenshot 1: showing X-Cache: MISS**
- Click **Send** again → `X-Cache: HIT`
- 📸 **Screenshot 2: showing X-Cache: HIT**

### Screenshot 5.2 - Console Log [NOTIFY] 
**Check backend terminal:**
After booking a parcel, you'll see logs like:
```
[POST] /api/v1/parcels [201] 45ms        ← appears FIRST
[NOTIFY] start - SMS for SP...
[NOTIFY] done - Simulated SMS sent...    ← appears AFTER
```
This proves the response is sent BEFORE the notification completes (non-blocking EventEmitter).
- 📸 **Take screenshot of terminal showing this sequence**

---

## Final Checklist
- [ ] Task 1: MyParcelsPage with cards + filter
- [ ] Task 2.1: Build output with AgentPanel chunk
- [ ] Task 2.2: Network tab Slow 3G with lazy load
- [ ] Task 3.1: Postman 201 response
- [ ] Task 3.2: Postman 409 error
- [ ] Task 4: MongoDB Compass parcel document
- [ ] Task 5.1: X-Cache MISS
- [ ] Task 5.2: X-Cache HIT
- [ ] Task 5.3: Console [NOTIFY] log

**Total: 9 screenshots needed**
