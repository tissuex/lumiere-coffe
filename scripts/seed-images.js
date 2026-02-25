// Script to copy hero image as placeholder for missing images
const fs = require('fs');
const path = require('path');

const srcHero = path.join(__dirname, 'public/images/hero.jpg');
const srcStory = path.join(__dirname, 'public/images/story.jpg');

const menuImages = [
    'menu-espresso.jpg', 'menu-latte.jpg', 'menu-matcha.jpg',
    'menu-flatwhite.jpg', 'menu-coldbrew.jpg', 'menu-macchiato.jpg',
    'menu-piccolo.jpg', 'menu-taro.jpg', 'menu-lyche.jpg',
    'menu-croissant.jpg', 'menu-avotoast.jpg', 'menu-cake.jpg',
];

const igImages = ['ig-1.jpg', 'ig-2.jpg', 'ig-3.jpg', 'ig-4.jpg', 'ig-5.jpg', 'ig-6.jpg'];

const aboutImages = ['about.jpg'];

const allImages = [...menuImages, ...igImages, ...aboutImages];
const dir = path.join(__dirname, 'public/images');

let copied = 0;
for (const img of allImages) {
    const dest = path.join(dir, img);
    if (!fs.existsSync(dest)) {
        // alternate between hero and story
        const src = copied % 2 === 0 ? srcHero : srcStory;
        fs.copyFileSync(src, dest);
        console.log(`Copied: ${img}`);
        copied++;
    } else {
        console.log(`Exists: ${img}`);
    }
}
console.log('Done!');
