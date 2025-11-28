# 🎄 Secret Santa Gift Shop

Prompt:
Build me a site for sending someone a Christmas present anonymously. The site should include:
•	A selection of at least 6-8 products displayed in a grid, each with an image, name, price, and "Select Gift" button
•	Product categories or filters (e.g., under $25, $25-$50, over $50)
•	A gift selection flow where users can choose a product, add a personal anonymous message, and enter recipient details (name and address)
•	An order form that collects: recipient name, delivery address, optional gift message, and a sender alias (or "Anonymous")
•	Order summary page showing the selected gift, message preview, and delivery details before final submission
•	Visual feedback when an order is successfully placed (confirmation message with an order number)
•	Christmas-themed styling with festive colors and appropriate imagery
•	Responsive design that works on both desktop and mobile
The interface should be intuitive and guide users through the gift-sending process step-by-step.


An elegant, Christmas-themed website for sending anonymous gifts to loved ones during the holiday season.

## Features

✨ **Product Selection**
- 8 carefully curated gift options ranging from $19.99 to $79.99
- Beautiful product cards with images, descriptions, and prices
- Category filters: All Gifts, Under $25, $25-$50, Over $50

🎁 **Gift Customization**
- Add personal anonymous messages (up to 200 characters)
- Choose a sender alias or remain completely "Anonymous"
- Preview selected gifts before proceeding

📦 **Recipient Details**
- Complete address form with validation
- Support for apartment/suite numbers
- City, state, and ZIP code fields

📋 **Order Summary**
- Review all details before submission
- See gift preview, message, and delivery address
- Transparent pricing with free shipping

✅ **Order Confirmation**
- Success animation with festive visuals
- Unique order number generation
- Expected delivery date
- Option to send another gift

## Design Highlights

🎨 **Christmas Theme**
- Festive gradient backgrounds (purple to red)
- Animated snowflakes falling in the background
- Red and purple color scheme throughout
- Holiday-inspired typography and icons

📱 **Responsive Design**
- Works seamlessly on desktop, tablet, and mobile
- Adaptive grid layout for product cards
- Mobile-optimized forms and navigation
- Touch-friendly buttons and interactions

## How to Use

1. **Open the Website**
   - Simply open `index.html` in any modern web browser
   - No server or installation required

2. **Browse Gifts**
   - View all 8 products on the main page
   - Use category filters to narrow down options
   - Click on products to see details

3. **Select a Gift**
   - Click "Select Gift" button on your chosen product
   - You'll be taken to the gift details page

4. **Add Personal Touch**
   - Write an optional message (up to 200 characters)
   - Choose your sender name or keep "Anonymous"
   - Fill in recipient's delivery address

5. **Review Order**
   - Check the order summary page
   - Verify gift, message, and address details
   - Click "Place Order" to submit

6. **Confirmation**
   - Receive order confirmation with unique order number
   - Get expected delivery date
   - Send another gift if desired

## File Structure

```
Intermediate/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Technical Details

**Technologies Used:**
- Pure HTML5 for structure
- CSS3 with animations and responsive design
- Vanilla JavaScript (no frameworks required)
- External images from Unsplash

**Browser Compatibility:**
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

**Features Implemented:**
- Step-by-step wizard flow
- Form validation
- Dynamic content rendering
- State management
- Smooth animations and transitions
- Character counter for messages
- Order number generation

## Customization

You can easily customize the site by modifying:

1. **Products** - Edit the `products` array in `script.js`
2. **Colors** - Update CSS variables in `styles.css`
3. **Shipping** - Modify pricing logic in `displayOrderSummary()`
4. **Messages** - Change text content in `index.html`

## Future Enhancements

Potential additions for a production version:
- Backend integration for real order processing
- Payment gateway integration
- Email confirmation system
- Order tracking functionality
- Admin dashboard for order management
- User accounts and order history
- More product categories and filters

## License

This is a demo project created for educational purposes.

---

**Merry Christmas! 🎅 Spread joy anonymously! 🎁**

