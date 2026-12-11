# 🧥 Winterwear Storefront

Winterwear Storefront is a fashion storefront homepage built with HTML, CSS, and vanilla JavaScript. It was created as a front-end practice and portfolio project.

## ✨ Features

### Layout & Navigation

- Fixed header that switches to a white background with a shadow on scroll.
- Full-width mobile navigation panel that opens below the header, with a hamburger icon that switches to a close icon.
- Winter collection hero with a cover image and a down arrow that jumps to the trending products section.

### Trending Products

- Eight product cards arranged in a responsive CSS Grid.
- Cards display product images, names, price ranges, and star ratings.
- Promotional labels and heart icons accompany the product cards, and product images scale down slightly on hover.

### Reviews, Updates & Footer

- Customer review section with a portrait, testimonial, and attribution.
- Three update cards with images, dates, and short excerpts.
- Footer with contact information, store categories, and social icons.

The storefront is a static UI demo. Search, account, cart, and wishlist icons are visual placeholders.

## 🛠️ Technologies

- **HTML5** for the storefront sections and product markup.
- **CSS3** with Flexbox, CSS Grid, media queries, and transitions.
- **Vanilla JavaScript** for scroll and click events and CSS class toggling.
- **Font Awesome** for icons and **Google Fonts** for Jost.

## 🔗 Live Demo

[View Winterwear Storefront](https://anahita-valipour.github.io/winterwear-storefront/)

This is the planned demo URL. It will become available after the repository is created and GitHub Pages is enabled.

## 📸 Preview

Place the two preview images in a `screenshots/` folder next to `README.md`.

|                                                         Desktop                                                         |                                                        Mobile                                                        |
| :---------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------: |
| <img src="./screenshots/desktop.png" alt="Winterwear Storefront homepage at a 1440-pixel desktop viewport" width="640"> | <img src="./screenshots/mobile.png" alt="Winterwear Storefront homepage at a 390-pixel mobile viewport" width="220"> |

## 📁 Project Structure

```text
winterwear-storefront/
├── .vscode/               # Local VS Code settings
├── images/                # Hero, product, review, and news images
├── img/                   # Additional assets included in the source archive
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
├── index.html             # Storefront homepage
├── main.js                # Scroll and mobile menu behavior
├── style.css              # Storefront styles and responsive layout
└── README.md
```

## 🚀 How to Run

Extract the project and open `index.html` in your browser, or open the project folder in VS Code and run it with Live Server. Font Awesome and Jost load from external CDNs.

Once the repository is published, you can clone it with:

```bash
git clone https://github.com/anahita-valipour/winterwear-storefront.git
cd winterwear-storefront
```

## 🎯 Learning Goals

- Build a storefront layout with Flexbox, CSS Grid, and responsive breakpoints.
- Use scroll and click events to update the header and mobile navigation.
- Style reusable product cards and add hover transitions.

## 👩‍💻 Author

**Anahita Valipour** · [GitHub](https://github.com/anahita-valipour) · [winterwear-storefront](https://github.com/anahita-valipour/winterwear-storefront)
