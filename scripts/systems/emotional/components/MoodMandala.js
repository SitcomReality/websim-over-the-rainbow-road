// Component for the customizable Mood Mandala
export class MoodMandala {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.svg = null;
        this.patterns = [];
        this.colors = {
            sadness: '#0077be',
            anger: '#ff4500',
            anxiety: '#ffcc00',
            peace: '#66cc66',
            acceptance: '#9966cc'
        };
    }
    
    // Initialize the mandala
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'mood-mandala';
        
        // Create SVG element
        const svgNS = "http://www.w3.org/2000/svg";
        this.svg = document.createElementNS(svgNS, "svg");
        this.svg.setAttribute("viewBox", "0 0 200 200");
        this.svg.setAttribute("width", "100%");
        this.svg.setAttribute("height", "100%");
        
        // Create mandala base (outer circle)
        const baseCircle = document.createElementNS(svgNS, "circle");
        baseCircle.setAttribute("cx", "100");
        baseCircle.setAttribute("cy", "100");
        baseCircle.setAttribute("r", "95");
        baseCircle.setAttribute("fill", "#ffffff11");
        baseCircle.setAttribute("stroke", "#ffffff33");
        baseCircle.setAttribute("stroke-width", "2");
        this.svg.appendChild(baseCircle);
        
        // Create patterns for each emotion
        const emotions = Object.keys(this.colors);
        this.patterns = emotions.map((emotion, index) => {
            // Create path for this emotion's pattern
            const numSegments = emotions.length;
            const segment = document.createElementNS(svgNS, "path");
            
            // Calculate path for a segment of the mandala
            const startAngle = (index / numSegments) * Math.PI * 2;
            const endAngle = ((index + 1) / numSegments) * Math.PI * 2;
            
            // Inner and outer radius
            const innerRadius = 40;
            const outerRadius = 90;
            
            // Calculate points
            const x1 = 100 + innerRadius * Math.cos(startAngle);
            const y1 = 100 + innerRadius * Math.sin(startAngle);
            const x2 = 100 + outerRadius * Math.cos(startAngle);
            const y2 = 100 + outerRadius * Math.sin(startAngle);
            const x3 = 100 + outerRadius * Math.cos(endAngle);
            const y3 = 100 + outerRadius * Math.sin(endAngle);
            const x4 = 100 + innerRadius * Math.cos(endAngle);
            const y4 = 100 + innerRadius * Math.sin(endAngle);
            
            // Define path
            const path = `M ${x1} ${y1} L ${x2} ${y2} A ${outerRadius} ${outerRadius} 0 0 1 ${x3} ${y3} L ${x4} ${y4} A ${innerRadius} ${innerRadius} 0 0 0 ${x1} ${y1}`;
            
            segment.setAttribute("d", path);
            segment.setAttribute("fill", this.colors[emotion]);
            segment.setAttribute("fill-opacity", "0.2"); // Initial state
            segment.setAttribute("stroke", this.colors[emotion]);
            segment.setAttribute("stroke-width", "1");
            segment.dataset.emotion = emotion;
            
            this.svg.appendChild(segment);
            return segment;
        });
        
        // Create center circle
        const centerCircle = document.createElementNS(svgNS, "circle");
        centerCircle.setAttribute("cx", "100");
        centerCircle.setAttribute("cy", "100");
        centerCircle.setAttribute("r", "30");
        centerCircle.setAttribute("fill", "#ffffff22");
        centerCircle.setAttribute("stroke", "#ffffff44");
        centerCircle.setAttribute("stroke-width", "1");
        this.svg.appendChild(centerCircle);
        
        this.element.appendChild(this.svg);
        container.appendChild(this.element);
        
        // Initial update
        this.update(this.stateManager.player.emotionalState);
    }
    
    // Update mandala based on emotional state
    update(emotionalState) {
        if (!this.patterns) return;
        
        this.patterns.forEach(segment => {
            const emotion = segment.dataset.emotion;
            const intensity = emotionalState[emotion] || 0;
            
            // Update opacity based on intensity
            segment.setAttribute("fill-opacity", 0.2 + (intensity * 0.8));
            
            // Update pattern complexity based on intensity
            // This would be more complex in a real implementation
        });
    }
}

