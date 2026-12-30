# Product Explorer App

Mini e-commerce product explorer built with React, React Router, Context API + useReducer, and Tailwind CSS.

API: https://dummyjson.com/products

## Features
- Product list with loading and error states
- Debounced search (500ms, custom `useDebounce` hook)
- Category filter dropdown
- Product detail page (`/product/:id`)
- Shopping cart with add, remove, update quantity, and clear (Context API + `useReducer`)
- Navbar shows total cart item count
- Cart saved in `localStorage` (survives page refresh)
- Styled with Tailwind CSS

## Tech Stack
React (functional components + hooks), Vite, React Router, Tailwind CSS

## Setup
1. `git clone https://github.com/eman083/product.git`
2. `cd product`
3. `npm install`
4. `npm run dev`
5. Open `http://localhost:5173`

## Folder Structure
- `src/components/` — `Navbar.jsx`, `ProductCard.jsx`, `Status.jsx`
- `src/hooks/` — `useDebounce.js`
- `src/context/` — `CartContext.jsx`
- `src/pages/` — `Home.jsx`, `ProductDetail.jsx`, `Cart.jsx`

## Screenshots
![Home](screenshots/home.png)
![Detail](screenshots/detail.png)
![Cart](screenshots/cart.png)
