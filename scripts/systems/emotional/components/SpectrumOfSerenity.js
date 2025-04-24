// Component for the Spectrum of Serenity visualization
export class SpectrumOfSerenity {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.spectrum = null;
        this.indicator = null;
    }
    
    // Initialize the spectrum
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'spectrum-of-serenity';
        
        // Create SVG for the spectrum
        const svgNS = "http://www.w3.org/2000/svg";
        this.svg = document.createElementNS(svgNS, "svg");
        this.svg.setAttribute("width", "100%");
        this.svg.setAttribute("height", "100%");
        this.svg.setAttribute("viewBox", "0 0 300 60");
        
        // Create gradient
        const defs = document.createElementNS(svgNS, "defs");
        const gradient = document.createElementNS(svgNS, "linearGradient");
        gradient.setAttribute("id", "serenityGradient");
        gradient.setAttribute("x1", "0%");
        gradient.setAttribute("y1", "0%");
        gradient.setAttribute("x2", "100%");
        gradient.setAttribute("y2", "0%");
        
        // Add gradient stops
        const stops = [
            { offset: "0%", color: "#ff4500" },    // Anxiety/Distress
            { offset: "25%", color: "#ff9900" },   // Worry
            { offset: "50%", color: "#ffcc00" },   // Neutral
            { offset: "75%", color: "#99cc33" },   // Calm
            { offset: "100%", color: "#66cc66" }   // Serenity
        ];
        
        stops.forEach(stop => {
            const stopElement = document.createElementNS(svgNS, "stop");
            stopElement.setAttribute("offset", stop.offset);
            stopElement.setAttribute("stop-color", stop.color);
            gradient.appendChild(stopElement);
        });
        
        defs.appendChild(gradient);
        this.svg.appendChild(defs);
        
        // Create the spectrum rectangle
        this.spectrum = document.createElementNS(svgNS, "rect");
        this.spectrum.setAttribute("x", "10");
        this.spectrum.setAttribute("y", "20");
        this.spectrum.setAttribute("width", "280");
        this.spectrum.setAttribute("height", "20");
        this.spectrum.setAttribute("rx", "10");
        this.spectrum.setAttribute("ry", "10");
        this.spectrum.setAttribute("fill", "url(#serenityGradient)");
        this.svg.appendChild(this.spectrum);
        
        // Create indicator (current position)
        this.indicator = document.createElementNS(svgNS, "circle");
        this.indicator.setAttribute("cx", "150");
        this.indicator.setAttribute("cy", "30");
        this.indicator.setAttribute("r", "15");
        this.indicator.setAttribute("fill", "#ffffff");
        this.indicator.setAttribute("stroke", "#333333");
        this.indicator.setAttribute("stroke-width", "2");
        this.svg.appendChild(this.indicator);
        
        this.element.appendChild(this.svg);
        container.appendChild(this.element);
        
        // Initial update
        this.update(this.stateManager.player.emotionalState);
    }
    
    // Update spectrum based on emotional state
    update(emotionalState) {
        if (!this.indicator) return;
        
        // Calculate position based on peace & anxiety values
        const peaceValue = emotionalState.peace || 0;
        const anxietyValue = emotionalState.anxiety || 0;
        
        // Calculate serenity as a balance between peace and anxiety
        // More peace and less anxiety = more serenity
        const serenityValue = (peaceValue * 0.7) - (anxietyValue * 0.3) + 0.5;
        const clampedValue = Math.max(0, Math.min(1, serenityValue));
        
        // Position indicator along spectrum (10 to 290 range)
        const position = 10 + (clampedValue * 280);
        this.indicator.setAttribute("cx", position);
    }
}

