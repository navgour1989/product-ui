# Product Management UI

A simple React application for managing products with full CRUD operations.

## Features

- ✅ **View All Products** - Display all products in a table format
- ✅ **Create Product** - Add new products with name, description, price, and quantity
- ✅ **Update Product** - Edit existing product details
- ✅ **Delete Product** - Remove products from the system
- ✅ **Search Products** - Search products by name in real-time
- ✅ **Form Validation** - Client-side validation for all inputs
- ✅ **Responsive Design** - Works on desktop and mobile devices
- ✅ **Toast Notifications** - Success and error messages

## Tech Stack

- **React 18** - UI framework
- **Axios** - HTTP client for API calls
- **Bootstrap 5** - CSS framework
- **CSS3** - Custom styling

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps

1. Navigate to the project directory:
   ```bash
   cd product-ui
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000`

## Configuration

Before running the app, make sure your backend API is running on `http://localhost:8080`.

If your backend is on a different URL, update the `API_BASE_URL` in `src/services/productAPI.js`:

```javascript
const API_BASE_URL = 'http://your-backend-url:port/api/products';
```

## API Endpoints

The app consumes the following REST API endpoints:

- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get a specific product
- `POST /api/products` - Create a new product
- `PUT /api/products/{id}` - Update a product
- `DELETE /api/products/{id}` - Delete a product
- `GET /api/products/search?name=keyword` - Search products by name

## Project Structure

```
product-ui/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ProductManager.js      # Main component managing state
│   │   ├── ProductForm.js         # Form for create/update
│   │   ├── ProductList.js         # Table view of products
│   │   └── SearchBar.js           # Search component
│   ├── services/
│   │   └── productAPI.js          # API calls
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Run the app in development mode
- `npm build` - Build the app for production
- `npm test` - Run tests (if configured)

## Features Explained

### 1. **Get All Products**
   - Automatically fetches all products when the app loads
   - Displays them in a responsive table

### 2. **Add New Product**
   - Click "Add New Product" button
   - Fill in the product details
   - Submit the form
   - New product appears in the table

### 3. **Edit Product**
   - Click the "Edit" button on any product row
   - Form pre-fills with current data
   - Update the fields
   - Click "Update Product"

### 4. **Delete Product**
   - Click the "Delete" button on any product row
   - Confirm the deletion
   - Product is removed immediately

### 5. **Search Products**
   - Use the search bar at the top
   - Type a product name
   - Results update in real-time
   - Clear search to see all products

## Error Handling

- Connection errors are displayed with helpful messages
- Form validation prevents invalid submissions
- All API errors are caught and displayed to the user

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- Make sure CORS is enabled on your backend (already configured in your controller with `@CrossOrigin(origins = "*")`)
- The backend must be running before using the React app
- All timestamps (createdAt, updatedAt) are handled by the backend

## Future Enhancements

- Add pagination
- Add sorting options
- Add filtering by price range
- Add export to CSV
- Add product categories
- Add user authentication

