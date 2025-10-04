# CraftSphere Community

A modern craft marketplace web application built with HTML, CSS, and vanilla JavaScript.

## Features

- **Landing Page** - Beautiful teal gradient with custom logo positioning
- **User Authentication** - Login and signup forms with validation
- **Home Page** - Product categories with colorful cards
- **Product Management** - Add, view, and manage products
- **User Account** - Profile management with reviews and ratings
- **Inbox** - Customer message management
- **Dashboard** - Analytics with charts and order tracking
- **Responsive Design** - Works on desktop and mobile devices

## Logo Implementation

The CraftSphere logo is implemented with precise positioning:
```css
/* Group 5 - CraftSphere Logo */
.craftsphere-logo {
    position: absolute;
    width: 221px;
    height: 203px;
    left: calc(50% - 221px/2 + 40.99px);
    top: calc(50% - 203px/2 - 120px);
}
```

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, Custom Properties)
- Vanilla JavaScript (ES6+)
- Local Storage for data persistence
- CSS Animations and Transitions

## File Structure

```
craftsphere-community/
├── index.html          # Main HTML file with all pages
├── style.css           # Complete styling and responsive design
├── app.js             # JavaScript routing and functionality
└── README.md          # This file
```

## Getting Started

1. Extract all files to a folder
2. Open `index.html` in a web browser
3. Navigate through the application using the interface

## Features Overview

### Authentication
- Email/password login and signup
- Form validation
- Session management

### Product Management
- Add new products with images, descriptions, and prices
- View product listings with earnings tracking
- Category-based organization

### User Interface
- Modern card-based design
- Teal (#008B8B) primary color scheme
- Custom logo positioning
- Smooth page transitions
- Mobile-responsive layout

### Navigation
- Client-side routing using hash-based URLs
- Single Page Application (SPA) architecture
- Protected routes for authenticated users

## Logo Details

The logo is integrated in three locations:
1. **Landing page** - Large centered logo with exact positioning
2. **Navigation bar** - Smaller logo in header
3. **Home page** - Brand logo in header

Logo URL: https://user-gen-media-assets.s3.amazonaws.com/seedream_images/2a789ab5-8bbe-437c-a949-3caf60d03fb2.png

## Browser Compatibility

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## License

This project is open source and available under the MIT License.

## Git Commands

To push to your repository:
```bash
git init
git add .
git commit -m "Initial commit: CraftSphere Community with logo"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```