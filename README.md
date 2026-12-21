Project Name: PizzaHub — Pizza Ordering & Delivery Platform

Description: 
PizzaHub is a full-stack online pizza ordering platform where customers can explore delicious pizzas from local pizza shops, browse menus, and place orders online.
Vendors can manage their pizza items and customer orders, while administrators can manage users, vendors, menu items, and transactions.PizzaHub provides an easy and convenient food ordering experience with role-based dashboards and secure payment integration.

 Important Features: 
    Authentication--> User registration and login, Secure authentication using Better Auth, Role-based access for Admin, Vendor, and Customer, Profile management, Profile picture upload.
    Customer Features--> Browse available pizza items, Search pizzas by name, category, vendor, and location, Filter menu items by category, Sort pizzas by price (Low to High and High to Low), Place pizza orders, Prevent duplicate active orders, Track order status, View order history, Access personal dashboard.
    Vendor Features--> Vendor dashboard, Add, update, and delete pizza items, Manage menu availability, View customer orders, Accept or reject orders,Premium subscription system,Stripe payment integration.
    Admin Features--> Admin dashboard with statistics and charts, Manage users, Manage vendors and customers, Approve or reject menu items, Search and filter menu items.
    View transaction history.
    Payment Features--> Secure payment integration using Stripe, Stripe Checkout, Payment verification, Stripe webhook integration, Premium subscription activation, Payment success and cancellation pages.
    Additional Features--> Responsive design for mobile, tablet, and desktop, Modern and user-friendly interface, Interactive animations, Dashboard charts and graphs, JWT token verification test API.

Technology Stack:
Frontend-->
Next.js
React.js
JavaScript
Tailwind CSS
Framer Motion
Lucide React
React Toastify
Recharts
Better Auth Client
Backend-->
Node.js
Express.js
MongoDB
MongoDB Native Driver
Better Auth
JSON Web Token (JWT)
Stripe
CORS
dotenv

Installation Steps:
Follow these simple steps to run PizzaHub on your computer:
Install Node.js, npm, Git, and MongoDB.
Clone the Client and Server repositories from GitHub.
Open each project folder in VS Code or CMD.
Run npm install in both folders to install the required packages.
Create .env and .env.local files and add the required environment variables.
Start the Backend server using npm run dev.
Start the Frontend server using npm run dev in another terminal.
Open http://localhost:3000 in your browser to use PizzaHub.

How to run locally:
Step 1: Run the Backend
npm run dev
Backend will run at: http://localhost:5000
Step 2: Run the Frontend
npm run dev
Frontend will run at: http://localhost:3000

 live website link: https://assignment-9-client-two.vercel.app

 Client repository link: https://github.com/Rayhan-Khan-CSE/assignment-9-client

 Server repository link: https://github.com/Rayhan-Khan-CSE/assignment-9-server

Environment variable names:
Server (.env)
DB_URI=YOUR_MONGODB_CONNECTION_STRING
PORT=5000
IMGBB_API_KEY=YOUR_IMGBB_API_KEY
FRONTEND_URL=https://assignment-9-server-eight.vercel.app
STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY
STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_PUBLISHABLE_KEY
PREMIUM_PRICE=YOUR_PREMIUM_PRICE
STRIPE_CURRENCY=usd
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET
JWT_SECRET=YOUR_RANDOM_SECRET
Client (.env.local)
BETTER_AUTH_SECRET=YOUR_RANDOM_SECRET
BETTER_AUTH_URL=https://assignment-9-client-two.vercel.app
IMGBB_API_KEY=YOUR_IMGBB_API_KEY
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
NEXT_PUBLIC_API_URL=https://assignment-9-server-eight.vercel.app
GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET
STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY