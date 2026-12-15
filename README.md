# Pink Lion Global Links Company Limited — Website Starter

A responsive HTML/CSS/JavaScript company website with a product catalogue, search, category filters, shopping cart and WhatsApp order hand-off. No online payment is collected.

## Open in VS Code
1. Extract the ZIP file.
2. Open the `pink-lion-global-links` folder in VS Code.
3. Install the **Live Server** extension (optional but recommended).
4. Right-click `index.html` and choose **Open with Live Server**.

## Important setup before publishing

### 1. WhatsApp number
Open `js/main.js` and replace:
```js
whatsappNumber: "233000000000"
```
with the company's WhatsApp number using country code and digits only. Example format: `23324XXXXXXX`. Do not include `+`, spaces or dashes.

### 2. Company contact details
Search in `index.html` for the placeholder phone number, email address and location, then replace them with confirmed company details.

### 3. Products, prices and stock
Open `js/products.js`. Each product has:
- `name`: product display name
- `category`: must match one of the shop categories
- `description`: short product description
- `unit`: e.g. per carton, per pack, per kg
- `price`: numeric price in GHS; use `0` to show “Price on enquiry”
- `available`: `true` or `false`
- `image`: path to the product photo

Add, remove or duplicate product objects in this file. Give each product a unique `id`.

### 4. Replace photos
Put your own photos in `assets/images/` and update the matching paths in `index.html` or `js/products.js`.

| Image file | Used for |
|---|---|
| `hero-frozen-food.svg` | Main hero banner |
| `category-poultry.svg` | Poultry category |
| `category-beef.svg` | Beef & meat category |
| `category-seafood.svg` | Seafood category |
| `category-other.svg` | Other frozen foods category |
| `shop-banner.svg` | Shop / WhatsApp banner |
| `warehouse.svg` | About section |
| `product-*.jpg` | Individual shop products |

The included SVGs are clean visual placeholders so the site displays correctly immediately. Replace them with your own JPG/PNG/WebP photos and update the paths in the HTML or js/products.js. The supplied company logo is in `assets/images/pink-lion-logo.webp`.

### 5. Change colours and fonts
At the top of `css/style.css`, edit the CSS variables:
- `--navy` and `--navy2`
- `--pink`
- `--paper` and `--soft`

Most icons in this starter are editable text symbols. Replace the symbols directly in `index.html` or the corresponding CSS. For more detailed icons, you can paste inline SVG markup where the symbol appears.

## Project structure
```text
pink-lion-global-links/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── products.js
└── assets/
    ├── images/
    │   ├── pink-lion-logo.webp
    │   └── [add your photos here]
    └── icons/
```

## Notes
- The layout adapts for desktop, tablet and mobile screen widths.
- The WhatsApp order message includes customer details, items, quantities and the estimated subtotal.
- If product prices are set to `0`, the order message says price to confirm. The company can confirm final prices and stock in WhatsApp.
- The cart is browser-side only. It is not a central order-management or inventory system.
- The product and company text is starter copy. Confirm all business claims, product details, prices and contact information with the company before publishing.
- A live internet connection is needed for Google Fonts and WhatsApp hand-off.


## Dedicated Shop page
The project now includes `shop.html`, a separate product catalogue page linked from the homepage navigation. Product data remains centrally managed in `js/products.js`, and cart/WhatsApp behaviour is shared through `js/main.js`.
