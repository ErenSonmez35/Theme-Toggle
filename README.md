# 🌓 Theme Toggle - Dark/Light Mode Switcher

A modern, accessible, and fully Vanilla JavaScript theme switcher. No frameworks or libraries required.

### ✨ Features

- 🎨 **Modern theme management** with CSS Variables
- 💾 **Persistent theme preference** with LocalStorage
- 🌓 **Automatic system preference** detection (`prefers-color-scheme`)
- 🔄 **Smooth transitions** and animations
- ♿ **Full accessibility** support (ARIA labels, keyboard navigation)
- 📱 **Responsive** design - perfect on all devices
- 🚀 **0 Dependencies** - Pure Vanilla JavaScript
- ⚡ **Performant** and lightweight
- 🎯 **Production-ready** code quality

### 📦 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/Theme-Toggle.git
cd Theme-Toggle
```

2. **Open the project:**
   - Open `index.html` in your browser
   - Or use a local server:
```bash
# With Python
python -m http.server 8000

# With Node.js
npx serve
```

### 🚀 Usage

#### Basic Usage

Simply include the files in your project:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Theme toggle button -->
    <button id="themeToggle" class="toggle-btn">
        <!-- SVG icons here -->
    </button>
    
    <script src="script.js"></script>
</body>
</html>
```

#### Programmatic Usage

Manage themes from JavaScript console or your code:

```javascript
// Get current theme
window.themeManager.getCurrentTheme()  // 'dark' or 'light'

// Manually set theme
window.themeManager.setTheme('dark')
window.themeManager.setTheme('light')

// Reset theme (return to system preference)
window.themeManager.resetTheme()

// Get saved theme
window.themeManager.getSavedTheme()

// Get system theme preference
window.themeManager.getSystemTheme()
```

#### Theme Change Event

Listen to theme changes:

```javascript
document.addEventListener('themeChange', (event) => {
    const { theme } = event.detail;
    console.log(`Theme changed to: ${theme}`);
    // Add your custom logic here
});
```

### 🎨 Customization

Customize colors by editing CSS variables in `style.css`:

```css
:root {
    /* Light Theme */
    --bg-primary: #f8f9fa;
    --text-primary: #212529;
    --accent-color: #4c6ef5;
    /* ... */
}

[data-theme="dark"] {
    /* Dark Theme */
    --bg-primary: #1a1b1e;
    --text-primary: #e9ecef;
    --accent-color: #5c7cfa;
    /* ... */
}
```

### 📂 Project Structure

```
Theme-Toggle/
├── index.html          # Main HTML file
├── style.css           # Styles and theme definitions
├── script.js           # Theme management logic
├── README.md           # Documentation
└── LICENSE             # MIT License
```

### 🔧 Browser Support

- ✅ Chrome/Edge 76+
- ✅ Firefox 67+
- ✅ Safari 12.1+
- ✅ Opera 63+

### 📸 Screenshots

**Light Mode:**
![Light Mode](https://via.placeholder.com/600x300/f8f9fa/212529?text=Light+Mode)

**Dark Mode:**
![Dark Mode](https://via.placeholder.com/600x300/1a1b1e/e9ecef?text=Dark+Mode)

### 🤝 Contributing

Contributions are welcome! Please:

1. Fork the project
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### 📝 License

This project is licensed under the [MIT License](LICENSE).

### 👤 Author

**Eren**
- GitHub: [@yourusername](https://github.com/yourusername)

### 🙏 Acknowledgments

Thank you for using this project! Don't forget to give it a ⭐

---

<div align="center">
  <p>Made with ❤️ using Vanilla JavaScript</p>
  <p>© 2026 Eren. All rights reserved.</p>
</div>
