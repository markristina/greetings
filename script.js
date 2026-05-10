document.addEventListener('DOMContentLoaded', () => {
    const leafContainer = document.getElementById('leafContainer');
    const celebrateBtn = document.getElementById('celebrateBtn');
    
    // Function to create a falling leaf/heart
    function createLeaf(isHeart = false) {
        const leaf = document.createElement('div');
        leaf.classList.add('leaf');
        
        // Choose between leaves and hearts
        const items = ['🌿', '🍃', '🍵', '💚', '✨'];
        const heartItems = ['💚', '💖', '🌸', '❤️', '🌹'];
        
        const source = isHeart ? heartItems : items;
        leaf.innerText = source[Math.floor(Math.random() * source.length)];
        
        // Randomize position and animation
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 3 + 3; // 3-6 seconds
        const size = Math.random() * 20 + 10; // 10-30px
        const opacity = Math.random() * 0.5 + 0.5;
        
        leaf.style.left = `${startX}px`;
        leaf.style.fontSize = `${size}px`;
        leaf.style.opacity = opacity;
        leaf.style.animationDuration = `${duration}s`;
        
        leafContainer.appendChild(leaf);
        
        // Remove after animation finishes
        setTimeout(() => {
            leaf.remove();
        }, duration * 1000);
    }

    // Continuous subtle background leaves and hearts
    setInterval(() => {
        createLeaf(false);
    }, 600); // Increased frequency

    setInterval(() => {
        createLeaf(true); // Falling hearts/flowers as well
    }, 1500);

    // Celebration burst when clicking the button
    celebrateBtn.addEventListener('click', () => {
        // Change button text temporarily
        const originalText = celebrateBtn.innerText;
        celebrateBtn.innerText = "Happy Mother's Day! 🎉";
        celebrateBtn.style.backgroundColor = '#1A5319';
        
        // Burst of hearts and leaves
        for (let i = 0; i < 50; i++) { // More items in burst
            setTimeout(() => {
                createLeaf(true);
            }, i * 30);
        }

        // Reset button
        setTimeout(() => {
            celebrateBtn.innerText = originalText;
            celebrateBtn.style.backgroundColor = '';
        }, 3000);
    });

    // Add a subtle entrance for text lines
    const elements = document.querySelectorAll('.image-frame, .title, .name, .message, .extra-message, .friendship-message, .comfort-message, .divider, .sub-message, .footer');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 500 + (index * 200));
    });
});
