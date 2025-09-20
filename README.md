# ChocoDelight - Premium Chocolate E-Commerce Website

## Overview

ChocoDelight is a modern, responsive e-commerce website specializing in premium handcrafted chocolates. Built with HTML5, CSS3, and vanilla JavaScript, this single-page application provides a seamless shopping experience for chocolate enthusiasts.

## Features

### 🎨 User Interface
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern Aesthetics**: Chocolate-themed color scheme with elegant gradients and animations
- **Interactive Elements**: Smooth transitions, hover effects, and visual feedback

### 🔐 Authentication System
- Simple login system with demo credentials
- Session persistence using localStorage
- Secure logout functionality

### 🛍️ Product Management
- **Product Catalog**: Display of featured products with images, descriptions, and prices
- **Product Details**: Modal view for detailed product information
- **Add/Remove Products**: Admin functionality to manage product inventory
- **Image Fallbacks**: Graceful handling of missing product images

### 🛒 Shopping Cart
- **Add to Cart**: Add products with quantity selection
- **Cart Management**: Update quantities, remove items, and view totals
- **Persistent Storage**: Cart contents saved between sessions
- **Checkout Process**: Order summary with tax calculation

### 📱 Navigation
- Single-page application with smooth page transitions
- Fixed navigation bar with active state indicators
- Quick access to all sections: Home, Products, About, Add Product, and Cart

## Technical Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Bootstrap 5.3.0 with custom CSS
- **Icons**: Bootstrap Icons + Font Awesome
- **Sliders**: Swiper.js for hero section carousel
- **Notifications**: SweetAlert2 for alerts and modals
- **Storage**: localStorage for data persistence

## File Structure

```
project/
├── index.html          # Main application file
├── home.html           # Alternative home page (Dior-themed)
├── script.js           # Main JavaScript functionality
├── styles.css          # Custom styles and theme
└── images/             # Product images directory
```

## Installation & Setup

1. **Clone or Download** the project files
2. **Open** `index.html` in a web browser
3. **Login** using demo credentials:
   - Email: `admin@test.com`
   - Password: `123456`

## Usage

### For Customers:
1. Browse featured products on the home page
2. View all products in the Products section
3. Click on products to see details
4. Add items to cart with desired quantities
5. Review cart and proceed to checkout

### For Administrators:
1. Navigate to "Add Product" page
2. Fill in product details (name, price, description, image URL)
3. Submit to add new products to inventory
4. Manage existing products with delete functionality

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Customization

### Theme Colors
Modify CSS variables in `styles.css`:
```css
:root {
  --primary-color: #8B4513;       /* Dark chocolate brown */
  --secondary-color: #A0522D;     /* Sienna brown */
  --accent-color: #D2691E;        /* Chocolate orange */
  --light-color: #FFF8DC;         /* Cream background */
  --highlight-color: #FFD700;     /* Gold accents */
}
```

### Adding Products
Use the admin interface or modify the `products` array in `script.js`:
```javascript
let products = [
  {
    id: 1,
    name: "Product Name",
    price: 19.99,
    image: "path/to/image.jpg",
    description: "Product description"
  }
];
```

## Features in Detail

### Authentication System
- Simple email/password validation
- Session management
- Automatic redirect based on login status

### Shopping Cart
- Real-time quantity updates
- Tax calculation (10%)
- Order confirmation
- Persistent storage across sessions

### Responsive Design
- Mobile-first approach
- Flexible grid system
- Adaptive typography and spacing

## Browser Storage

The application uses localStorage for:
- User session persistence
- Shopping cart contents
- Product data (in a real application, this would connect to a backend)

## Future Enhancements

Potential improvements for a production version:
- Backend API integration
- User registration system
- Payment processing
- Order history
- Product categories and filtering
- Search functionality
- User reviews and ratings
- Wishlist feature
- Email notifications

## License

This project is for educational and demonstration purposes. Feel free to modify and use as needed.

## Support

For questions or issues, please check the browser console for error messages and ensure all files are properly linked in your local environment.


