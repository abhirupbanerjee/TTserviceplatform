# Trinidad Unit Trust Client Portal

A full-stack web application for managing Unit Trust investments with separate client and admin portals.

## 🚀 Features

### Client Features
- Browse available Unit Trust products
- Add products to shopping cart
- Purchase unit trusts with quantity selection
- View order history and status
- Track pending, approved, and rejected orders

### Admin Features
- Create, edit, and delete Unit Trust products
- View all purchase requests
- Approve or reject client orders
- Automatic refund initiation on rejection
- Real-time order management

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: SQLite (Prisma ORM)
- **Authentication**: JWT + Bcrypt
- **Validation**: Zod

### Frontend
- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Icons**: Lucide React

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Backend Setup

```bash
# Install dependencies
npm install

# Run database migrations
npx prisma migrate dev

# Generate Prisma Client
npx prisma generate

# Start the server
npx ts-node src/server.ts
```

The backend API will run on `http://localhost:3000`

### Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Products
- `GET /api/products` - List all active products (public)
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Soft delete product (Admin only)

### Orders
- `POST /api/orders` - Create purchase order (Client)
- `GET /api/orders` - List orders (role-based filtering)
- `PATCH /api/orders/:id/status` - Approve/Reject order (Admin only)

## 👥 User Roles

### Client
- Default role for new registrations
- Can browse products and place orders
- View personal order history

### Admin
- Manage product catalog
- Review and approve/reject orders
- Full system access

## 🧪 Testing

Run the API verification script:

```bash
node scripts/test-api.js
```

This will test all endpoints including:
- User registration (Client & Admin)
- Authentication
- Product creation
- Order placement
- Order approval

## 📁 Project Structure

```
TTServicePlatform/
├── src/                    # Backend source
│   ├── routes/            # API route handlers
│   ├── middleware/        # Auth middleware
│   └── server.ts          # Express server
├── prisma/                # Database schema & migrations
├── client/                # Frontend React app
│   └── src/
│       ├── components/    # Reusable components
│       ├── pages/         # Page components
│       ├── layouts/       # Layout components
│       ├── context/       # React context (Auth)
│       └── App.tsx        # Main app component
└── scripts/               # Utility scripts
```

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-here"
PORT=3000
```

## 🎨 Design Documents

- `design_document.md` - Functional & System Design
- `mvp_architecture.md` - MVP Solution Architecture
- `wireframes.md` - UI Wireframes

## 📝 License

MIT

## 👨‍💻 Development

To run both backend and frontend concurrently:

```bash
# Terminal 1 - Backend
npx ts-node src/server.ts

# Terminal 2 - Frontend
cd client && npm run dev
```

Visit `http://localhost:5173` to access the application.

## 🚧 Future Enhancements

- Email notifications for order status
- Payment gateway integration
- Advanced analytics dashboard
- Mobile responsive improvements
- User profile management
- Password reset functionality
- Two-factor authentication
