# Images Folder - Dynamic Gallery

## 🎯 How It Works

**Just add or remove images from this folder - that's it!**

The website automatically loads all images dynamically from this folder.

## ✅ Super Simple Process:

1. **Add your images** to this `images` folder
2. **Run:** `node update-images.js` (one time, or whenever you add/remove images)
3. **Refresh your website** - all images appear automatically!

## 📝 Quick Start:

### Step 1: Add Images
- Add any images (JPG, PNG, WebP, GIF) to this folder
- Name them anything you want

### Step 2: Update the List
Run this command in your project folder:
```bash
node update-images.js
```

This automatically scans the folder and creates `images-list.json` with all your images.

### Step 3: Done!
Refresh your website - all images will appear in the gallery!

## 📋 Image Specifications

- **Formats:** JPG, JPEG, PNG, WebP, GIF
- **Size:** Any size (800x600px or larger recommended)
- **Aspect Ratio:** Any ratio works
- **File Size:** Keep under 2MB per image for fast loading
- **Naming:** Any name works! No restrictions.

## 💡 Tips

- **Add as many images as you want** - unlimited!
- **Remove images** from folder, then run `node update-images.js` to update
- **No need to edit any files manually** - the script does everything
- **Run the script whenever you add/remove images** to keep the gallery updated

## 🔄 Workflow

1. Add new images → Run `node update-images.js` → Refresh website
2. Remove images → Run `node update-images.js` → Refresh website

**That's it! Super simple!** 🎉
