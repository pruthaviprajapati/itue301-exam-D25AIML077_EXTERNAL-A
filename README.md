# SwiftParcel - Courier Booking & Tracking System
ITUE301 SET A | Roll No: 24IT045 | Batch: A

## Run Instructions

### Backend
```bash
cd backend
npm install
# Create .env from .env.example and fill values
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## MongoDB Setup
- Install MongoDB locally or use MongoDB Atlas
- Set `MONGO_URI` in `backend/.env`
- Hubs are auto-seeded on first run

## Richardson Maturity Model
This API reaches **Level 2** (Resources + HTTP Verbs).  
Resources are identified by URIs (`/api/v1/parcels`, `/api/v1/hubs`), HTTP verbs (GET, POST, PATCH) are used correctly for each operation, and proper status codes (200, 201, 400, 401, 403, 404, 409) are returned. Level 3 (HATEOAS hypermedia links) is not implemented.

## Bundle Size Table (Task 2 - Lazy Loading)
| Build         | Main JS Bundle |
|---------------|---------------|
| Before lazy   | ~XXX KB        |
| After lazy    | ~YYY KB (AgentPanel in separate chunk) |

## Cache Timing Table (Task 5)
| Request | Type | Response Time |
|---------|------|--------------|
| GET /api/v1/hubs (1st) | MISS | ~XX ms |
| GET /api/v1/hubs (2nd) | HIT  | ~XX ms |
| GET /api/v1/hubs (3rd) | HIT  | ~XX ms |

Average MISS: ~XX ms | Average HIT: ~XX ms  
HIT responses are significantly faster because data is served from in-memory node-cache without a MongoDB query.

## Scaling Analysis (Task 5d)
With 3 backend instances behind a load balancer, `node-cache` is in-process memory, so each instance holds its own separate cache. A PATCH to `/hubs/:id` only invalidates the cache on one instance; the other two still serve stale data. Similarly, the EventEmitter lives in-process, so events emitted on one instance are not received by listeners on another. To fix this: replace `node-cache` with a shared **Redis** cache (all instances read/write the same store), and replace the EventEmitter with a message broker such as **Redis Pub/Sub** or **RabbitMQ** (all instances subscribe to the same channel). This aligns with stateless service design — no instance stores state that another instance cannot see.
