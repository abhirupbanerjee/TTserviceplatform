# Functional and System Design Document: Trinidad Unit Trust Client Portal

## 1. Introduction
This document outlines the functional and system design for the Trinidad Unit Trust Client Portal. The portal aims to provide a platform for clients to view and purchase unit trust products, and for administrators to manage products and client requests.

## 2. Functional Requirements

### 2.1 Public Pages
*   **Home Page**: Overview of the Unit Trust, featured products, and call to action.
*   **About Us**: Information about the organization.
*   **Services**: Details on the services provided.
*   **Contact Us**: Contact form and contact details.
*   **Login**: Authentication entry point for both Clients and Admins.

### 2.2 User Roles
*   **Client**: Individual investor.
*   **Admin**: System administrator/manager.

### 2.3 Client Features
*   **Product Catalog**: View available Unit Trust products.
*   **Shopping Cart**: Add products to a cart for purchase.
*   **Checkout Flow**:
    *   Review Cart.
    *   Input Personal/KYC Information.
    *   Payment Processing (Mock/Integration).
*   **Dashboard**: View purchase status and history.

### 2.4 Admin Features
*   **Policy Management**:
    *   Create new Unit Trust policies.
    *   Edit existing policies.
    *   Delete policies.
*   **Client Management**:
    *   View client list.
    *   Approve or Deactivate client accounts.
*   **Request Management**:
    *   Review purchase requests.
    *   **Approve**: Finalizes the transaction.
    *   **Reject**: System automatically initiates a refund (simulated).

## 3. System Design

### 3.1 Architecture
*   **Frontend**: Single Page Application (SPA) built with React (via Vite).
*   **Styling**: TailwindCSS or Vanilla CSS (per user preference/guidelines).
*   **Backend (Simulated/Planned)**: Node.js/Express or Serverless functions.
*   **Database**: Relational Database (PostgreSQL) or NoSQL (Firebase/Supabase) for storing Users, Products, and Transactions.

### 3.2 Data Model (High Level)

#### Users Table
*   `id`: UUID
*   `email`: String
*   `password_hash`: String
*   `role`: Enum ('CLIENT', 'ADMIN')
*   `status`: Enum ('PENDING', 'ACTIVE', 'DEACTIVATED')
*   `profile_data`: JSON (Name, Address, etc.)

#### Products (Unit Trusts) Table
*   `id`: UUID
*   `name`: String
*   `description`: Text
*   `price_per_unit`: Decimal
*   `min_investment`: Decimal

#### Orders/Requests Table
*   `id`: UUID
*   `user_id`: UUID (FK)
*   `status`: Enum ('PENDING', 'APPROVED', 'REJECTED', 'REFUNDED')
*   `total_amount`: Decimal
*   `items`: JSON (List of products and quantities)
*   `created_at`: Timestamp

## 4. User Interface Flow

1.  **Visitor** lands on Home -> Navigates to Services/About -> Goes to Login/Register.
2.  **Client** Logs in -> Sees Dashboard/Product List -> Adds to Cart -> Checks out -> Enters Info -> Pays -> Request becomes 'PENDING'.
3.  **Admin** Logs in -> Sees Dashboard (Pending Requests) -> Reviews Request -> Approves (Order Complete) or Rejects (Order Refunded).
