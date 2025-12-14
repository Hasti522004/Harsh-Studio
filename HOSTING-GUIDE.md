# 🌐 Complete Hosting Guide for Harsh Visuals Website

This guide will help you host your photography website online for free.

---

## 🎯 Recommended: GitHub Pages (100% Free)

### Why GitHub Pages?
- ✅ Completely free
- ✅ No credit card required
- ✅ Easy to update
- ✅ Professional URL
- ✅ Fast and reliable

### Step-by-Step Instructions:

#### Step 1: Create GitHub Account
1. Go to https://github.com
2. Click "Sign up"
3. Create your account (free)

#### Step 2: Create New Repository
1. Click the **"+"** icon (top right) → **"New repository"**
2. Repository name: `harsh-visuals` (or any name you like)
3. Make sure it's set to **"Public"** (required for free hosting)
4. **Don't** check "Initialize with README"
5. Click **"Create repository"**

#### Step 3: Upload Your Files
1. On the new repository page, click **"uploading an existing file"**
2. Drag and drop these files/folders:
   ```
   ✅ index.html
   ✅ css/ (entire folder)
   ✅ js/ (entire folder)
   ✅ images/ (entire folder with all your photos)
   ✅ images-list.json
   ✅ update-images.js (optional, for future updates)
   ```
3. Scroll down, click **"Commit changes"**

#### Step 4: Enable GitHub Pages
1. Click **"Settings"** tab (top menu)
2. Scroll down to **"Pages"** (left sidebar)
3. Under **"Source"**, select **"main"** branch
4. Click **"Save"**
5. Wait 1-2 minutes

#### Step 5: Your Website is Live! 🎉
- Your URL will be: `https://yourusername.github.io/harsh-visuals/`
- Share this link with anyone!

### Updating Your Website:

**Option A: Through GitHub Website**
1. Go to your repository
2. Click on the file you want to edit
3. Click the pencil icon (✏️) to edit
4. Make changes and click "Commit changes"

**Option B: Update Images**
1. Add/remove images in the `images` folder locally
2. Run `node update-images.js` locally
3. Upload the updated `images-list.json` to GitHub

---

## 🚀 Alternative: Netlify (Even Easier!)

### Why Netlify?
- ✅ Drag and drop - no Git needed
- ✅ Instant deployment
- ✅ Free custom domain
- ✅ Automatic HTTPS

### Steps:

1. **Go to:** https://www.netlify.com
2. **Sign up** (free, can use GitHub account)
3. **Drag your entire project folder** onto the Netlify dashboard
4. **Done!** Your site is live in seconds
5. **Get your URL:** `https://random-name.netlify.app`

### To Update:
- Just drag and drop the folder again
- Or connect to GitHub for automatic updates

---

## 📦 Alternative: Vercel

1. Go to https://vercel.com
2. Sign up with GitHub
3. Import your repository
4. Click Deploy
5. Done!

---

## 🔒 Custom Domain (Optional)

### GitHub Pages:
1. Buy a domain (Namecheap, GoDaddy, etc.)
2. In GitHub Pages settings, add your custom domain
3. Update DNS records as instructed

### Netlify:
1. In Netlify dashboard → Domain settings
2. Add your custom domain
3. Follow DNS setup instructions

---

## ⚡ Quick Comparison

| Feature | GitHub Pages | Netlify | Vercel |
|---------|-------------|---------|--------|
| Free | ✅ Yes | ✅ Yes | ✅ Yes |
| Easy Setup | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Custom Domain | ✅ Free | ✅ Free | ✅ Free |
| Auto HTTPS | ✅ Yes | ✅ Yes | ✅ Yes |
| Update Method | Git/Upload | Drag & Drop | Git |

---

## 🎯 My Recommendation

**For beginners:** Use **Netlify** - just drag and drop!

**For developers:** Use **GitHub Pages** - more control, free forever

---

## 📝 Before Hosting Checklist

- [ ] All images are in the `images` folder
- [ ] Ran `node update-images.js` to generate `images-list.json`
- [ ] Tested website locally (open `index.html` in browser)
- [ ] Updated contact information in `index.html`
- [ ] Updated social media links in `index.html`
- [ ] Updated pricing (if needed) in `index.html`

---

## 🆘 Troubleshooting

**Images not showing?**
- Make sure `images-list.json` is uploaded
- Check image file paths are correct
- Ensure images are in the `images` folder

**Website not loading?**
- Wait 2-3 minutes after enabling GitHub Pages
- Check repository is set to "Public"
- Clear browser cache

**Need help?**
- Check GitHub Pages documentation
- Contact GitHub support (free)

---

**Good luck with your website! 🎉**

