# Store-Tech 🛒

A modern e-commerce web application built with **Next.js and React**, allowing customers to browse products, manage their shopping carts, and place orders. It also provides a seller dashboard for managing products and tracking customer orders.

🔗 **Live Demo:** [Store-Tech](https://store-tech-gray.vercel.app/)

## Features

### Customer
- Browse and explore available products.
- View product details.
- Add products to the shopping cart.
- Update product quantities and manage the cart.
- Place orders with delivery information.
- View order history.

### Seller Dashboard
- Add and manage products.
- Upload product images.
- View available products.
- View and manage customer orders.

### Authentication
- Secure user authentication with Clerk.
- Seller access control and protected routes.

## Tech Stack

- **Frontend:** Next.js, React.js, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB, Mongoose
- **Authentication:** Clerk
- **Background Jobs:** Inngest
- **HTTP Requests:** Axios
- **Notifications:** React Hot Toast
- **Deployment:** Vercel

## Getting Started

### Prerequisites

Make sure you have installed:
- Node.js
- npm
- MongoDB database
- Clerk account

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Miloud73/Store-Tech.git
```

2. Navigate to the project directory:

```bash
cd Store-Tech
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env.local` file in the root directory and configure your environment variables:

```env
MONGODB_URI=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=
```

Add any other environment variables required by your application, such as image-storage credentials.

5. Start the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
Store-Tech/
├── app/
│   ├── api/              # Backend API routes
│   ├── seller/           # Seller dashboard
│   ├── product/          # Product pages
│   ├── cart/             # Shopping cart
│   └── my-orders/        # Customer order history
├── components/           # Reusable UI components
├── config/               # Database configuration
├── context/              # React context and global state
├── lib/                  # Helper functions
├── models/               # Mongoose database models
├── public/               # Static assets
└── package.json
```

## Deployment

The application is deployed on **Vercel**.

Live application: https://store-tech-gray.vercel.app/

For deployment documentation, visit the [Next.js Deployment Guide](https://nextjs.org/docs/app/building-your-application/deploying).

## Author

**Miloud Bendjedda**

- GitHub: [@Miloud73](https://github.com/Miloud73)
- LinkedIn: [Miloud Bendjedda](https://linkedin.com/in/miloud-bendjedda73)
- Portfolio: [miloud-bendjedda.me](https://miloud-bendjedda.me)