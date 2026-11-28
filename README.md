# PizzaHub --- Client

PizzaHub is a pizza ordering platform where customers can browse menus
and place orders, vendors can manage their menu and incoming orders, and
admins can manage the platform.

The client is built with Next.js and communicates with a separate
Express API.

## Project Links

-   **Client repository:** https://github.com/armani990/assignment-09
-   **Server repository:**
    https://github.com/armani990/assignment-09-server
-   **Live website:** Not deployed yet

## Main Features

### Customer

-   Create an account with email and password or Google.
-   Browse approved menu items.
-   Search by item name and filter by category or location.
-   Sort menu items by price.
-   View menu item and vendor details.
-   Place an order with a delivery date, address, and optional message.
-   View order history and track order status.
-   Cancel an order while it is pending.
-   Update profile information.

### Vendor

-   Create a vendor account and manage profile information.
-   Add menu items with images uploaded to ImgBB.
-   Edit, delete, and activate or deactivate owned menu items.
-   View approval status for submitted items.
-   Manage incoming orders by accepting or rejecting pending requests.
-   Use the Free plan with up to three active menu items.
-   Subscribe to Premium for unlimited active menu items, a Premium
    badge, and priority placement in the featured menu.

### Admin

-   View dashboard statistics and recent orders.
-   Search users by name or email and filter by role.
-   Review, approve, reject, and delete menu items.
-   View vendor subscription transactions.

### Other

-   Responsive layout for desktop and mobile.
-   Dark and light themes.
-   Page transitions and scroll animations.
-   Separate dashboards for customers, vendors, and admins.

## Tech Stack

-   Next.js 16 (App Router)
-   React 19
-   JavaScript
-   Tailwind CSS 4
-   Better Auth
-   MongoDB adapter for Better Auth
-   Framer Motion
-   Recharts
-   Lucide React
-   React Hot Toast
-   ImgBB for menu image hosting

## Run Locally

### Requirements

-   Node.js and npm
-   MongoDB database access
-   The PizzaHub server running locally
-   Google OAuth credentials (only if you want to test Google sign-in)
-   An ImgBB API key (for uploading menu images)

### 1. Clone the repository

``` bash
git clone https://github.com/armani990/assignment-09.git
cd assignment-09
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Create the environment file

Create a `.env.local` file in the project root:

``` env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000

BETTER_AUTH_DB_URI=mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Replace the example values with your own credentials. The MongoDB URI is
used by Better Auth. Configure the Google OAuth redirect URI to match
your local Better Auth setup.

`NEXT_PUBLIC_API_BASE_URL` should point to the running Express server.
`NEXT_PUBLIC_BETTER_AUTH_URL` should point to this Next.js application.

The ImgBB key is used by the browser for image uploads. Do not commit
`.env.local` or any file containing real credentials.

### 4. Start the development server

Make sure the backend is running first. Then run:

``` bash
npm run dev
```

Open <http://localhost:3000>.

## Available Scripts

  Command           Description
  ----------------- --------------------------------------
  `npm run dev`     Start the Next.js development server
  `npm run build`   Create a production build
  `npm run start`   Start the production server
  `npm run lint`    Run ESLint

## Notes

-   The customer order flow does not charge customers through Stripe. It
    submits an order request.
-   Stripe Checkout is used for vendor Premium subscriptions only.
-   Premium access is confirmed by the backend after Stripe webhook
    processing.
-   Admin access must be assigned securely; public registration is for
    customer and vendor accounts.
-   The live website link will be added after deployment.
