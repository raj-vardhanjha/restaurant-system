# Restaurant System (MVP)

This is a full-stack restaurant web system with:

- Table booking with double-booking prevention
- Digital menu & ordering
- Kitchen dashboard with live orders via Socket.io
- Lightweight admin overview
- Mobile-friendly, animated UI (React + Tailwind + Framer Motion)

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose), Socket.io, JWT
- **DB:** MongoDB (Atlas or local)

---

## 1. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:

```env
MONGO_URI=YOUR_MONGODB_URI_HERE
JWT_SECRET=supersecretkey
CLIENT_URL=http://localhost:5173
```

Then run:

```bash
npm run dev
```

Backend will run on `http://localhost:5000`.

A default manager user is seeded automatically:

- Email: `admin@restaurant.com`
- Password: `admin123`

(Used if you later extend the admin panel with login.)

---

## 2. Seed basic data (tables + menu)

Open a REST client like Postman or VS Code REST and call:

1. **Create some tables** (needs manager token, so for now you can add them directly in MongoDB or temporarily remove the `protect(["manager"])` middleware in `tableRoutes.js`).

Example documents:

```json
{ "tableNumber": 1, "capacity": 2, "location": "Indoor" }
{ "tableNumber": 2, "capacity": 4, "location": "Indoor" }
{ "tableNumber": 3, "capacity": 4, "location": "Outdoor" }
{ "tableNumber": 4, "capacity": 6, "location": "Indoor" }
```

2. **Create some menu items** (same note as above for auth):

```json
{ "name": "Margherita Pizza", "description": "Classic cheese pizza", "price": 320, "category": "Main" }
{ "name": "Paneer Tikka", "description": "Smoky cottage cheese cubes", "price": 260, "category": "Starters" }
{ "name": "Cold Coffee", "description": "Chilled, creamy coffee", "price": 120, "category": "Beverages" }
```

Once these exist, the UI becomes fully usable.

---

## 3. Setup Frontend

In a new terminal:

```bash
cd frontend
npm install
```

Create a `vite` env file `frontend/.env` (optional but recommended):

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Run dev server:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`.

---

## 4. Using the app

- Open `http://localhost:5173` in your browser.
- Go to **Book Table**:
  - Choose date, time slot, guests.
  - It checks availability from backend and prevents double booking on same table & slot.
- Go to **Order**:
  - Browse menu from backend.
  - Add items to cart and place order.
- Go to **Kitchen**:
  - See orders live (new orders appear via Socket.io).
  - Update status from `PLACED → PREPARING → READY → SERVED`.
- Go to **Admin**:
  - See counts of tables, bookings, and menu items.

---

## 5. Build for deployment

### Backend

For production build (usually on a VPS / Render / Railway):

```bash
cd backend
npm install
npm run start   # make sure .env is set with production DB + CLIENT_URL
```

### Frontend

To create a static build:

```bash
cd frontend
npm install
npm run build
npm run preview
```

You can deploy the `frontend/dist` folder to services like Vercel, Netlify, etc.,
and deploy the backend to a Node-friendly host.

Make sure to update `VITE_API_URL` and `VITE_SOCKET_URL` to your deployed backend URL.
