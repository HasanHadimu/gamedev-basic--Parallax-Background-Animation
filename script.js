const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');

// Ukuran canvas
let CANVAS_WIDTH = 800;
let CANVAS_HEIGHT = 600;
const gameSpeed = 4; // Speed tetap 4

// Background layers
const layers = [];
const speeds = [0.2, 0.4, 0.6, 0.8, 1.0]; // Parallax speeds
let positions = [0, 0, 0, 0, 0];

// Variabel untuk menyimpan dimensi asli gambar
let imageWidth = 0;
let imageHeight = 0;
let imagesLoaded = 0;
const totalImages = 5;

// Load semua background layers
for (let i = 1; i <= 5; i++) {
    const img = new Image();
    img.src = `/assets/layer-${i}.png`;
    
    img.onload = function() {
        imagesLoaded++;
        console.log(`Layer ${i} loaded: ${this.width}x${this.height}`);
        
        // Set ukuran canvas berdasarkan gambar pertama yang load
        if (i === 1 && !imageWidth) {
            imageWidth = this.width;
            imageHeight = this.height;
            
            // Set canvas size sesuai gambar asli
            CANVAS_WIDTH = canvas.width = imageWidth;
            CANVAS_HEIGHT = canvas.height = imageHeight;
            
            console.log(`Canvas size set to: ${CANVAS_WIDTH}x${CANVAS_HEIGHT}`);
        }
        
        // Jika semua gambar sudah load, mulai animasi
        if (imagesLoaded === totalImages) {
            console.log('All layers loaded, starting animation...');
            animate();
        }
    };
    
    img.onerror = function() {
        console.error(`Failed to load layer-${i}.png`);
        // Fallback: gunakan ukuran default
        if (!imageWidth) {
            CANVAS_WIDTH = canvas.width = 800;
            CANVAS_HEIGHT = canvas.height = 600;
            animate();
        }
    };
    
    layers.push(img);
}

// Animasi parallax
function animate() {
    if (!CANVAS_WIDTH || !CANVAS_HEIGHT) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // Update dan gambar setiap layer
    for (let i = 0; i < layers.length; i++) {
        if (layers[i].complete) {
            // Update posisi berdasarkan kecepatan
            positions[i] -= gameSpeed * speeds[i];
            
            // Reset posisi untuk seamless looping
            if (positions[i] <= -CANVAS_WIDTH) {
                positions[i] = 0;
            }
            
            // Gambar layer pertama
            ctx.drawImage(
                layers[i], 
                positions[i], 
                0, 
                CANVAS_WIDTH, 
                CANVAS_HEIGHT
            );
            
            // Gambar layer kedua untuk seamless looping
            ctx.drawImage(
                layers[i], 
                positions[i] + CANVAS_WIDTH, 
                0, 
                CANVAS_WIDTH, 
                CANVAS_HEIGHT
            );
        }
    }
    
    requestAnimationFrame(animate);
}

// Fallback jika gambar tidak kunjung load (timeout)
setTimeout(() => {
    if (imagesLoaded < totalImages) {
        console.warn('Timeout: Starting animation with partially loaded images');
        if (!imageWidth) {
            CANVAS_WIDTH = canvas.width = 800;
            CANVAS_HEIGHT = canvas.height = 600;
        }
        animate();
    }
}, 5000);

console.log('Script loaded, waiting for images...');