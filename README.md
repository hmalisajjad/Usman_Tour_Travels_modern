# Usman Tour & Travels — Website

Modernized travel agency website built with semantic HTML5, vanilla CSS, and vanilla JS.
No frameworks, no build tools — open `index.html` in any browser and it works.

---

## 📁 Project Structure

```
usman-tour-travels/
├── index.html              ← Main homepage (all sections)
├── README.md
│
├── pages/
│   ├── vehicles.html       ← Vehicle rental page (filterable grid)
│   ├── tours.html          ← Tour packages page (filterable grid)
│   ├── hotels.html         ← Hotels page (filterable grid)
│   ├── about.html          ← About us, team, stats
│   └── contact.html        ← Contact form + booking enquiry
│
├── css/
│   ├── base.css            ← CSS variables, reset, typography, animations
│   ├── utilities.css       ← Layout helpers, grid, spacing, badges
│   ├── components.css      ← Cards, buttons, forms, modal, filter tabs
│   ├── hero.css            ← Hero section styles
│   └── layout.css          ← Navbar, footer, mobile menu
│
├── js/
│   └── main.js             ← Nav scroll, reveal, filter, modal, forms
│
└── assets/
    ├── images/             ← Drop real photos here (JPG/WebP)
    └── icons/              ← Favicon, custom icons
```

---

## 🚀 Getting Started

1. **Open locally:** Double-click `index.html` — no server needed.
2. **Deploy:** Upload the entire folder to any web host (cPanel, Netlify, Vercel, GitHub Pages).

---

## 🖼️ Adding Real Images

The site currently uses emoji placeholders. To add real photos:

### Vehicle thumbnails
Replace `<div class="vehicle-thumb">🚗</div>` with:
```html
<div class="vehicle-thumb">
  <img data-src="assets/images/corolla.jpg" alt="Toyota Corolla" class="lazy">
</div>
```

### Destination cards
Replace `<div class="dest-placeholder">🏔️</div>` with:
```html
<img class="dest-thumb" data-src="assets/images/hunza.jpg" alt="Hunza Valley">
```

Images are lazy-loaded automatically via `main.js`.

---

## 🎨 Customising Colors

All colors are CSS variables in `css/base.css`:

```css
:root {
  --navy:  #060b18;   /* Page background */
  --gold:  #c8a96e;   /* Primary accent  */
  --cream: #f5f0e6;   /* Main text       */
}
```

Change `--gold` to any brand color — everything updates instantly.

---

## 🔌 Adding a Backend (PHP / Node)

The booking modal and contact form currently show a success message without sending data.
To wire them up:

### PHP example
```php
// booking.php
$name    = $_POST['name'];
$phone   = $_POST['phone'];
$service = $_POST['service'];
mail('info@usmantours.pk', 'New Booking: '.$service, "From: $name\nPhone: $phone");
echo json_encode(['success' => true]);
```

In `main.js`, replace the `submitModal` success block with a `fetch()` call:
```js
const res = await fetch('booking.php', {
  method: 'POST',
  body: new FormData(formElement)
});
const data = await res.json();
if (data.success) { /* show success UI */ }
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout change                        |
|------------|--------------------------------------|
| < 900px    | 3-col → 2-col grids, nav collapses   |
| < 700px    | 2-col → 1-col grids, hotel card stacks |
| < 560px    | All grids → single column            |

---

## ✅ Browser Support

Chrome 80+, Firefox 78+, Safari 13+, Edge 80+

---

## 📄 License

Free to use and modify for personal and commercial projects.
