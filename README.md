# Harsh Visuals - Photography Website

A modern, responsive single-page website for a professional photographer/cinematographer.

## 🚀 Quick Start

1. Clone or download this repository
2. Add your images to the `images` folder
3. Run `node update-images.js` to generate the image list
4. Open `index.html` in a browser or host it online

## 📁 Project Structure

```
Harsh-Studio/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles
├── js/
│   └── script.js      # JavaScript functionality
├── images/             # Your photos go here
├── images-list.json    # Auto-generated image list
└── update-images.js    # Script to update image list
```

## 🖼️ Adding Images

1. Add images to the `images` folder
2. Run: `node update-images.js`
3. Refresh your website

## 🌐 Hosting Options

### Option 1: GitHub Pages (Free & Recommended) ⭐

**Steps:**

1. **Create a GitHub account** (if you don't have one): https://github.com

2. **Create a new repository:**
   - Click "New" on GitHub
   - Name it: `harsh-visuals` (or any name)
   - Make it **Public**
   - Don't initialize with README
   - Click "Create repository"

3. **Upload your files:**
   - Click "uploading an existing file"
   - Drag and drop all your files:
     - `index.html`
     - `css/` folder
     - `js/` folder
     - `images/` folder
     - `images-list.json`
     - `update-images.js`
   - Click "Commit changes"

4. **Enable GitHub Pages:**
   - Go to Settings → Pages
   - Under "Source", select "main" branch
   - Click "Save"
   - Wait 1-2 minutes

5. **Your website is live!**
   - URL will be: `https://yourusername.github.io/harsh-visuals/`

**To update images:**
- Edit files on GitHub or upload new images
- Run `node update-images.js` locally, then upload the updated `images-list.json`

---

### Option 2: Netlify (Free & Super Easy) ⭐

**Steps:**

1. **Go to:** https://www.netlify.com
2. **Sign up** (free with email/GitHub)
3. **Drag and drop** your entire project folder
4. **Done!** Your site is live instantly
5. **Get a custom domain** (optional, free subdomain included)

**To update:**
- Just drag and drop the folder again, or connect to GitHub for auto-deploy

---

### Option 3: Vercel (Free)

**Steps:**

1. **Go to:** https://vercel.com
2. **Sign up** (free with GitHub)
3. **Import your project** (drag & drop or connect GitHub)
4. **Deploy** - done!

---

### Option 4: Other Free Hosting

- **Firebase Hosting:** https://firebase.google.com
- **Surge.sh:** https://surge.sh (command line)
- **GitLab Pages:** Similar to GitHub Pages

---

## 🔧 Local Development

To test locally:

```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx http-server -p 8000
```

Then open: `http://localhost:8000`

---

## 📝 Customization

- **Brand Name:** Edit `index.html` - search for "Harsh Visuals"
- **Colors:** Edit `css/style.css` - look for `:root` variables
- **Contact Info:** Edit contact section in `index.html`
- **Pricing:** Edit pricing section in `index.html`

---

## 🎨 Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Dynamic image gallery
- ✅ Lightbox for full-screen viewing
- ✅ Smooth scrolling navigation
- ✅ Professional, minimal design
- ✅ Fast loading
- ✅ SEO friendly

---

## 📞 Support

For issues or questions, check the code comments or documentation in each file.

---

**Made with ❤️ for Harsh Visuals**

