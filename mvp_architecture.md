# MVP Solution Architecture: Trinidad Unit Trust Client Portal

## 1. Executive Summary
This document defines the Minimum Viable Product (MVP) architecture for the Trinidad Unit Trust Client Portal. The goal is to deliver a functional, secure, and scalable platform that allows clients to purchase unit trusts and admins to manage the process, with minimal complexity for the initial launch.

## 2. Scope of MVP

### In-Scope
*   **User Authentication**: Email/Password login for Clients and Admins.
*   **Product Browsing**: List view of available Unit Trust policies.
*   **Purchase Flow**: Add to cart, checkout, basic form validation.
*   **Admin Dashboard**: View pending requests, Approve/Reject actions.
*   **Basic Email Notifications**: Confirmation emails on purchase and approval/rejection.

### Out-of-Scope (for MVP)
*   Real-time Payment Gateway Integration (Mocked for MVP).
*   Complex Analytics/Reporting.
*   User Profile Management (Edit Profile, Change Password - basic implementation only).
*   Mobile App (Responsive Web only).

## 3. Technology Stack

### 3.1 Frontend
*   **Framework**: React (Vite)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS (for rapid UI development and responsiveness)
*   **State Management**: React Context API or Zustand (lightweight)
*   **Routing**: React Router

### 3.2 Backend
*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Language**: TypeScript
*   **API Style**: RESTful API

### 3.3 Database
*   **Database**: PostgreSQL
*   **ORM**: Prisma (for type-safe database access)

### 3.4 Infrastructure (Deployment)
*   **Frontend Hosting**: Vercel or Netlify
*   **Backend Hosting**: Railway, Render, or AWS Elastic Beanstalk
*   **Database Hosting**: Supabase or AWS RDS

## 4. System Architecture Diagram

![Conceptual Solution Architecture](/home/ab/.gemini/antigravity/brain/9d579530-8168-4bf1-a332-badbce49061a/solution_architecture_diagram_1764263734655.png)

```mermaid
graph TD
    Client[Client Browser] -->|HTTPS| CDN[CDN / Frontend Host]
    Client -->|API Calls| LB[Load Balancer / API Gateway]
    
    subgraph "Backend Services"
        LB --> API[Node.js API Server]
        API --> Auth[Auth Service (JWT)]
        API --> Core[Core Business Logic]
    end
    
    subgraph "Data Layer"
        Core --> DB[(PostgreSQL Database)]
    end
    
    subgraph "External Services"
        Core --> Email[Email Service (SendGrid/Resend)]
        Core --> Payment[Payment Gateway (Mock)]
    end
```

## 5. Data Model (MVP)

![Database Diagram](/home/ab/.gemini/antigravity/brain/9d579530-8168-4bf1-a332-badbce49061a/database_diagram_1764263696025.png)

```mermaid
erDiagram
    USER {
        UUID id PK
        String email
        String password_hash
        String role "CLIENT | ADMIN"
        DateTime created_at
    }
    
    PRODUCT {
        UUID id PK
        String name
        String description
        Decimal price
        Boolean is_active
    }
    
    ORDER {
        UUID id PK
        UUID user_id FK
        String status "PENDING | APPROVED | REJECTED"
        Decimal total_amount
        DateTime created_at
    }
    
    ORDER_ITEM {
        UUID id PK
        UUID order_id FK
        UUID product_id FK
        Integer quantity
        Decimal unit_price
    }

    USER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : included_in
```

## 6. API Design (Key Endpoints)

### Authentication
*   `POST /api/auth/register` - Register new client
*   `POST /api/auth/login` - Login (returns JWT)

### Products
*   `GET /api/products` - List all active products
*   `POST /api/products` - Create product (Admin only)

### Orders
*   `POST /api/orders` - Create new purchase request
*   `GET /api/orders` - List my orders (Client) or all pending (Admin)
*   `PATCH /api/orders/:id/status` - Approve/Reject order (Admin only)

## 7. Security Considerations
*   **JWT Authentication**: Stateless authentication for API.
*   **Input Validation**: Zod or Joi for validating all incoming data.
*   **CORS**: Restricted to frontend domain.
*   **Environment Variables**: Secrets management for DB credentials and API keys.
*   **HTTPS**: Enforced for all communication.
