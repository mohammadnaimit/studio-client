# StudioSpace

StudioSpace is a marketplace for discovering, listing, and booking creative studios and production spaces.

- **Live site:** Not deployed yet. Add the public URL here after deployment.
- **Highlights:** Browse studio categories, search and filter listings, save favorites, and view studio details.
- **Host tools:** Create, edit, and delete studio listings; listing management requires a signed-in account.
- **Bookings:** Request a reservation and review or cancel pending bookings.
- **Authentication:** Email/password registration and login with Google sign-in through Better Auth.
- **Tech stack:** Next.js 16, React 19, TypeScript, Tailwind CSS, Better Auth, and MongoDB.

## Local setup

1. Install Node.js 20+ and start the StudioSpace backend (see **Backend requirements** below).
2. Install client dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env.local` and replace the placeholders.
4. Start the client:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

### Client environment

```env
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=replace-with-a-long-random-secret
NEXT_PUBLIC_API_URL=http://localhost:8000
BACKEND_API_URL=http://localhost:8000
MONGODB_URI=your-mongodb-connection-string
GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your-cloudinary-upload-preset
```

Keep database and OAuth credentials private. Configure the Google OAuth callback URL for the local Better Auth endpoint and use the deployed client URL in production.

## Backend requirements

The client expects the API at `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:8000`). The backend must provide:

- `GET /studios?limit=6` (newest or highest-rated first) and `GET /studios?ownerEmail=...`.
- `GET /studio/:id`, `POST /add-studio`, `PATCH /studio/:id`, and `DELETE /studio/:id`.
- `GET /studio/:id/availability?date=YYYY-MM-DD`, returning `{ "availableSlots": ["09:00", "13:00"] }`.
- `POST /booking`, `GET /bookings?bookerEmail=...`, and `PATCH /booking/:id` to cancel a pending booking.
- Studio records with `imageUrl` should store a direct, publicly accessible image URL. The client does not upload image files.
- Studio records with `ownerEmail`, `gallery`, `rating`, `reviewCount`, and `reviews`; booking records with `bookerEmail`, `date`, `startTime`, and `status`.
- Verify the Better Auth session on every private API call. Never trust `ownerEmail` or `bookerEmail` from a query or request body; derive the identity from the verified session, enforce ownership on edit/delete/cancel, and reject unavailable or overlapping booking slots.
- For cross-origin requests, allow the deployed client origin with credentials and configure CORS accordingly. Use HTTPS in production.

## Examiner test account

No shared examiner account is configured. Register an account from `/register` and use those credentials to test sign-in and private pages. Supply a dedicated examiner account before publishing if one is required.
