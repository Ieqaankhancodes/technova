# E-Commerce Website - React JS Project Documentation

This document is created to help our team of 5 understand the project, run it, and prepare the presentation (PPTX).

## 1. Team Roles & Responsibilities
To efficiently divide the work and explain the project during the college presentation, here are the roles:

1. **Team Lead / Project Manager:** Explains the overall project goal (to create a functional e-commerce frontend), architecture, and manages the presentation flow.
2. **UI/UX Frontend Developer:** Explains the design choices (modern, premium CSS), how responsive design was achieved, and the layout structure (Header, Footer, Grid layouts).
3. **Frontend Logic Developer:** Explains React concepts used: `useState` and `useEffect` hooks, `react-router-dom` for switching pages, and how the Shopping Cart logic works.
4. **Data Integrator / Backend Simulator:** Explains the mock data structure (`src/data/products.js`), how data is loaded into components, and simulating an API.
5. **QA Tester & Deployment:** Explains the testing process, ensuring the site works on mobile and desktop, and explains the final build/deployment process using Vite.

## 2. Project File Structure
Here is how our project is organized so everyone can find the code:

```text
ecommerce-project/
├── index.html            # Main HTML file where React injects the app
├── package.json          # Keeps track of dependencies (react, react-router-dom)
├── vite.config.js        # Configuration for the Vite build tool
├── src/                  # *All our React code lives here*
│   ├── main.jsx          # Entry point. Renders the App component.
│   ├── App.jsx           # Main component setting up Routes (Pages) & Context
│   ├── index.css         # Global styles (Colors, Fonts, Reset)
│   ├── data/
│   │   └── products.js   # Mock database of products (JSON format)
│   ├── context/
│   │   └── CartContext.jsx  # Global state for the cart (Add/Remove items)
│   ├── components/       # Reusable UI parts
│   │   ├── Navbar.jsx    # Top navigation bar
│   │   ├── Footer.jsx    # Bottom footer
│   │   ├── ProductCard.jsx  # Card displaying single product
│   │   └── CartModal.jsx # Popup showing cart items
│   └── pages/            # Main page layouts
│       ├── Home.jsx      # Homepage (Hero section, featured products)
│       ├── Products.jsx  # All products listing
│       └── Checkout.jsx  # Final checkout page
```

## 3. Key Concepts to Explain in PPTX

### A. Routing (Page Navigation)
Instead of reloading the whole page when clicking a link, we use **React Router**. It swaps out the components (Pages) instantly, making it a "Single Page Application" (SPA).
* **Where to find it:** `src/App.jsx`

### B. State Management (Shopping Cart)
We use the **Context API** (`CartContext.jsx`). Instead of passing cart data up and down every component, we created a "global store". Any component (like `Navbar` to show count, or `ProductCard` to add items) can access the cart directly using `useContext`.
* **Where to find it:** `src/context/CartContext.jsx`

### C. UI & Styling
We used **pure CSS** (`index.css`) with modern features:
- **Flexbox & Grid:** For responsive layouts.
- **Glassmorphism:** Slight transparency and blur effects on the Navbar for a premium look.
- **Lucide React:** For modern, clean SVG icons (Cart icon, menu icon).

## 4. How to Run the Project Locally
If any team member needs to run the code on their laptop:
1. Make sure Node.js is installed.
2. Open terminal in the project folder.
3. Run `npm install` (Installs all libraries).
4. Run `npm run dev` (Starts the developer server).
5. Open the `http://localhost:5173` link in the browser.
