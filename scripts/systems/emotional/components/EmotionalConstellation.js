// Component for the Emotional Constellation visualization
export class EmotionalConstellation {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.emotions = [
            { name: 'sadness', color: '#6495ED', x: 30, y: 40 },
            { name: 'anger', color: '#FF6347', x: 70, y: 30 },
            { name: 'anxiety', color: '#FFD700', x: 50, y: 20 },
            { name: 'peace', color: '#7CFC00', x: 20, y: 70 },
            { name: 'acceptance', color: '#9370DB', x: 80, y: 60 }
        ];
    }
    
    // Initialize the constellation
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'emotional-constellation';
        
        // Create SVG container
        const svgNS = "http://www.w3.org/2000/svg";
        this.svg = document.createElementNS(svgNS, "svg");
        this.svg.setAttribute("width", "100%");
        this.svg.setAttribute("height", "100%");
        this.svg.setAttribute("viewBox", "0 0 100 100");
        
        // Create star elements
        this.stars = [];
        this.emotions.forEach(emotion => {
            const star = document.createElementNS(svgNS, "circle");
            star.setAttribute("cx", emotion.x);
            star.setAttribute("cy", emotion.y);
            star.setAttribute("r", 1); // Initial size
            star.setAttribute("fill", emotion.color);
            star.setAttribute("class", "constellation-star");
            star.dataset.emotion = emotion.name;
            
            this.svg.appendChild(star);
            this.stars.push(star);
        });
        
        // Connect stars with lines
        for (let i = 0; i < this.emotions.length; i++) {
            for (let j = i + 1; j < this.emotions.length; j++) {
                const line = document.createElementNS(svgNS, "line");
                line.setAttribute("x1", this.emotions[i].x);
                line.setAttribute("y1", this.emotions[i].y);
                line.setAttribute("x2", this.emotions[j].x);
                line.setAttribute("y2", this.emotions[j].y);
                line.setAttribute("stroke", "#ffffff33");
                line.setAttribute("stroke-width", "0.3");
                this.svg.appendChild(line);
            }
        }
        
        this.element.appendChild(this.svg);
        container.appendChild(this.element);
        
        // Initial update
        this.update(this.stateManager.player.emotionalState);
    }
    
    // Update constellation based on emotional state
    update(emotionalState) {
        if (!this.stars) return;
        
        this.stars.forEach(star => {
            const emotion = star.dataset.emotion;
            const intensity = emotionalState[emotion] || 0;
            
            // Scale the star based on emotion intensity
            const radius = 1 + (intensity * 4);
            star.setAttribute("r", radius);
            
            // Animate the star pulsing if the emotion is strong
            if (intensity > 0.7) {
                star.classList.add("pulse");
            } else {
                star.classList.remove("pulse");
            }
        });
    }
}

