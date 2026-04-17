# 🛒 E-Commerce Backend (Node.js + Express + MongoDB)

A RESTful backend for an e-commerce application supporting authentication, product management, cart, wishlist, categories, and subcategories.

---

## 🚀 Tech Stack
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt (password hashing)
- Multer (file uploads)
- CORS

---

## 📁 Project Structure

server.js
 └── src/
      ├── config/
      ├── controllers/
      ├── models/
      ├── routes/
      └── middleware/

---

## 🔐 Authentication

- JWT-based authentication
- Token sent via `Authorization: Bearer <token>`
- Middleware: `verifyToken`
- Role-based access: `verifyRole`

---

## 👤 User Features

- Register user (with profile image)
- Login user
- Update profile
- Delete user (soft delete)
- Fetch user / all users
- Change password

---

## 🏷 Category Module

- Add category (admin only)
- Fetch categories with subcategories (aggregation)
- Update category (image replace supported)
- Soft delete category

---

## 🧩 SubCategory Module

- Add subcategory
- Fetch all / single subcategory
- Update subcategory
- Delete subcategory (soft delete)

---

## 📦 Product Module

- Add product (multiple images)
- Update product (replace images + delete old files)
- Fetch products with:
  - category + subcategory join
  - search
  - sorting
- Soft delete product

---

## 🛒 Cart Module

- Add to cart
- Increase quantity if product exists
- Remove cart item
- Get cart
- Auto calculate total amount

---

## ❤️ Wishlist Module

- Toggle wishlist (add/remove in single API)
- Fetch wishlist

---

## 📂 File Upload

Handled using Multer

Storage path:
public/Image

Access URL:
 /Image/<filename>

---

## 🗄 Database Models

### User
- userName
- emailId
- password
- role (user/admin)
- profileImage
- isDeleted

### Product
- productName
- price
- productImage[]
- subCategoryId

### Category
- categoryName
- categoryImage
- isDeleted

### SubCategory
- categoryId
- subCategoryName
- isDeleted

### Cart
- userId
- items [{ productId, quantity }]
- totalAmount

### Wishlist
- userId
- items [{ productId }]

---

## 🌐 Base API

/api

---

## 🔑 API Routes

### Auth
POST /api/register  
POST /api/login  

### User
PUT /api/user/update-user  
GET /api/user/fetch-user  
PUT /api/user/change-password  

### Category
POST /api/category/add-category  
GET /api/category/fetch-category  
PUT /api/category/update-category/:id  
DELETE /api/category/delete-category/:id  

### Product
POST /api/product/add-product  
GET /api/product/fetch-product  
PUT /api/product/update-product/:id  
DELETE /api/product/delete-product/:id  

### Cart
POST /api/cart/add-to-cart  
GET /api/cart/get-cart  
PUT /api/cart/remove-cart-item  

### Wishlist
GET /api/wishlist/fetch-wishlist  
PUT /api/wishlist/toggle-wishlist-product  

---

## ⚙️ Setup

1. Install dependencies:
npm install

2. Run server:
npm run dev

---

## ⚠️ Notes / Improvements

- Move JWT secret to .env
- Move MongoDB URI to .env
- Add pagination for products
- Improve cart total recalculation safety
- Add validation layer
- Optimize wishlist using $addToSet

---

## 📌 Author
Backend built with Node.js + MongoDB