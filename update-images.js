/**
 * Auto-generate images-list.json from all images in the images folder
 * 
 * Run this script whenever you add/remove images:
 * node update-images.js
 * 
 * This will automatically create/update images-list.json with all images
 */

const fs = require('fs');
const path = require('path');

const imagesFolder = path.join(__dirname, 'images');
const outputFile = path.join(__dirname, 'images-list.json');

// Supported image formats
const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];

// Get all image files from images folder
function getAllImages() {
    try {
        const files = fs.readdirSync(imagesFolder);
        const images = files
            .filter(file => {
                const ext = path.extname(file).toLowerCase();
                return imageExtensions.includes(ext);
            })
            .sort(); // Sort alphabetically
        
        return images;
    } catch (error) {
        console.error('❌ Error reading images folder:', error.message);
        return [];
    }
}

// Generate images-list.json
function generateImageList() {
    const images = getAllImages();
    
    if (images.length === 0) {
        console.log('⚠️  No images found in the images folder!');
        console.log('   Add some images (JPG, PNG, WebP) to the images folder and run this script again.');
        return;
    }
    
    // Write to images-list.json (just an array of filenames)
    fs.writeFileSync(outputFile, JSON.stringify(images, null, 2), 'utf8');
    
    console.log('✅ Successfully generated images-list.json!');
    console.log(`   Found ${images.length} image(s):\n`);
    images.forEach((img, index) => {
        console.log(`   ${index + 1}. ${img}`);
    });
    console.log('\n   Your gallery will now automatically display all these images!');
    console.log('   Refresh your website to see them.');
}

// Run the generator
console.log('🖼️  Scanning images folder and generating images-list.json...\n');
generateImageList();

