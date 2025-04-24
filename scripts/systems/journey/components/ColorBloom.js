// Component for the Color Bloom visualization
export class ColorBloom {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.svg = null;
        this.flowers = [];
        
        // Map emotions to colors
        this.emotionColors = {
            sadness: '#0077be',
            anger: '#ff4500',
            anxiety: '#ffcc00',
            peace: '#66cc66',
            acceptance: '#9966cc'
        };
    }
    
    // Initialize the color bloom
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'color-bloom';
        
        // Create SVG for the color bloom
        const svgNS = "http://www.w3.org/2000/svg";
        this.svg = document.createElementNS(svgNS, "svg");
        this.svg.setAttribute("viewBox", "0 0 400 200");
        this.svg.setAttribute("width", "100%");
        this.svg.setAttribute("height", "100%");
        
        // Create ground
        const ground = document.createElementNS(svgNS, "rect");
        ground.setAttribute("x", "0");
        ground.setAttribute("y", "180");
        ground.setAttribute("width", "400");
        ground.setAttribute("height", "20");
        ground.setAttribute("fill", "#2d2d2d");
        this.svg.appendChild(ground);
        
        // Create flowers for each emotion
        const emotions = Object.keys(this.emotionColors);
        this.flowers = emotions.map((emotion, index) => {
            const x = 50 + (index * 80);
            return this.createFlower(svgNS, emotion, x, 180, this.emotionColors[emotion]);
        });
        
        this.element.appendChild(this.svg);
        container.appendChild(this.element);
        
        // Initial update
        this.update(this.stateManager.player.emotionalState);
    }
    
    // Create a flower element
    createFlower(svgNS, emotion, x, y, color) {
        const group = document.createElementNS(svgNS, "g");
        group.setAttribute("class", "flower");
        group.dataset.emotion = emotion;
        
        // Stem
        const stem = document.createElementNS(svgNS, "line");
        stem.setAttribute("x1", x);
        stem.setAttribute("y1", y);
        stem.setAttribute("x2", x);
        stem.setAttribute("y2", y - 50);
        stem.setAttribute("stroke", "#4a6741");
        stem.setAttribute("stroke-width", "2");
        group.appendChild(stem);
        
        // Flower petals (initially small/closed)
        const petalSize = 5; // Starting small
        
        for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2;
            const petalX = x + Math.cos(angle) * petalSize;
            const petalY = (y - 50) + Math.sin(angle) * petalSize;
            
            const petal = document.createElementNS(svgNS, "circle");
            petal.setAttribute("cx", petalX);
            petal.setAttribute("cy", petalY);
            petal.setAttribute("r", petalSize);
            petal.setAttribute("fill", color);
            petal.setAttribute("class", "petal");
            
            group.appendChild(petal);
        }
        
        // Flower center
        const center = document.createElementNS(svgNS, "circle");
        center.setAttribute("cx", x);
        center.setAttribute("cy", y - 50);
        center.setAttribute("r", 3);
        center.setAttribute("fill", "#ffff99");
        group.appendChild(center);
        
        // Emotion label
        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", x);
        text.setAttribute("y", y + 15);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("fill", "#ffffff");
        text.setAttribute("font-size", "12");
        text.textContent = emotion;
        group.appendChild(text);
        
        this.svg.appendChild(group);
        return group;
    }
    
    // Update flowers based on emotional state
    update(emotionalState) {
        if (!this.flowers.length) return;
        
        this.flowers.forEach(flower => {
            const emotion = flower.dataset.emotion;
            const intensity = emotionalState[emotion] || 0;
            
            // Update petals based on emotion intensity
            const petals = flower.querySelectorAll(".petal");
            const petalSize = 5 + (intensity * 15); // Scale from 5 to 20
            
            petals.forEach((petal, i) => {
                const angle = (i / petals.length) * Math.PI * 2;
                const x = parseFloat(flower.querySelector("text").getAttribute("x"));
                const stemHeight = 50;
                const y = 180 - stemHeight;
                
                const petalX = x + Math.cos(angle) * petalSize;
                const petalY = y + Math.sin(angle) * petalSize;
                
                petal.setAttribute("cx", petalX);
                petal.setAttribute("cy", petalY);
                petal.setAttribute("r", petalSize / 2);
                
                // Add bloom animation for significant increases
                if (intensity > 0.7) {
                    petal.classList.add("bloom-animation");
                } else {
                    petal.classList.remove("bloom-animation");
                }
            });
        });
    }
}

