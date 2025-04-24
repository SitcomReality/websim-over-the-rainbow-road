// Component for the Rainbow Road visualization
export class RainbowRoad {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.svg = null;
        this.pathElement = null;
        this.weatherEffects = {
            rain: null,
            mist: null
        };
    }
    
    // Initialize the rainbow road
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'rainbow-road';
        
        // Create SVG for the road
        const svgNS = "http://www.w3.org/2000/svg";
        this.svg = document.createElementNS(svgNS, "svg");
        this.svg.setAttribute("viewBox", "0 0 1000 300");
        this.svg.setAttribute("width", "100%");
        this.svg.setAttribute("height", "100%");
        this.svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
        
        // Create defs for patterns and gradients
        const defs = document.createElementNS(svgNS, "defs");
        
        // Rainbow gradient
        const gradient = document.createElementNS(svgNS, "linearGradient");
        gradient.setAttribute("id", "rainbowGradient");
        gradient.setAttribute("x1", "0%");
        gradient.setAttribute("y1", "0%");
        gradient.setAttribute("x2", "100%");
        gradient.setAttribute("y2", "0%");
        
        // Add rainbow colors
        const colors = [
            { offset: "0%", color: "#ff0000" },
            { offset: "14%", color: "#ff7f00" },
            { offset: "28%", color: "#ffff00" },
            { offset: "42%", color: "#00ff00" },
            { offset: "57%", color: "#0000ff" },
            { offset: "71%", color: "#4b0082" },
            { offset: "85%", color: "#8b00ff" },
            { offset: "100%", color: "#ff0000" }
        ];
        
        colors.forEach(color => {
            const stop = document.createElementNS(svgNS, "stop");
            stop.setAttribute("offset", color.offset);
            stop.setAttribute("stop-color", color.color);
            gradient.appendChild(stop);
        });
        
        defs.appendChild(gradient);
        
        // Rain pattern
        const rainPattern = document.createElementNS(svgNS, "pattern");
        rainPattern.setAttribute("id", "rainPattern");
        rainPattern.setAttribute("width", "100");
        rainPattern.setAttribute("height", "100");
        rainPattern.setAttribute("patternUnits", "userSpaceOnUse");
        
        // Add rain drops
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const length = 10 + Math.random() * 20;
            
            const drop = document.createElementNS(svgNS, "line");
            drop.setAttribute("x1", x);
            drop.setAttribute("y1", y);
            drop.setAttribute("x2", x);
            drop.setAttribute("y2", y + length);
            drop.setAttribute("stroke", "#a0d8ef");
            drop.setAttribute("stroke-width", "1");
            drop.setAttribute("stroke-opacity", "0.7");
            
            rainPattern.appendChild(drop);
        }
        
        defs.appendChild(rainPattern);
        
        // Mist pattern
        const mistPattern = document.createElementNS(svgNS, "pattern");
        mistPattern.setAttribute("id", "mistPattern");
        mistPattern.setAttribute("width", "200");
        mistPattern.setAttribute("height", "200");
        mistPattern.setAttribute("patternUnits", "userSpaceOnUse");
        
        // Add mist circles
        for (let i = 0; i < 30; i++) {
            const x = Math.random() * 200;
            const y = Math.random() * 200;
            const radius = 10 + Math.random() * 30;
            
            const mistCircle = document.createElementNS(svgNS, "circle");
            mistCircle.setAttribute("cx", x);
            mistCircle.setAttribute("cy", y);
            mistCircle.setAttribute("r", radius);
            mistCircle.setAttribute("fill", "#ffffff");
            mistCircle.setAttribute("fill-opacity", "0.1");
            
            mistPattern.appendChild(mistCircle);
        }
        
        defs.appendChild(mistPattern);
        this.svg.appendChild(defs);
        
        // Create the path
        this.pathElement = document.createElementNS(svgNS, "path");
        this.pathElement.setAttribute("d", "M0,150 C200,50 400,250 600,100 S800,150 1000,150");
        this.pathElement.setAttribute("fill", "none");
        this.pathElement.setAttribute("stroke", "url(#rainbowGradient)");
        this.pathElement.setAttribute("stroke-width", "20");
        this.pathElement.setAttribute("stroke-linecap", "round");
        this.svg.appendChild(this.pathElement);
        
        // Create weather effect overlays
        // Rain
        this.weatherEffects.rain = document.createElementNS(svgNS, "rect");
        this.weatherEffects.rain.setAttribute("x", "0");
        this.weatherEffects.rain.setAttribute("y", "0");
        this.weatherEffects.rain.setAttribute("width", "1000");
        this.weatherEffects.rain.setAttribute("height", "300");
        this.weatherEffects.rain.setAttribute("fill", "url(#rainPattern)");
        this.weatherEffects.rain.setAttribute("opacity", "0"); // Hidden by default
        this.svg.appendChild(this.weatherEffects.rain);
        
        // Mist
        this.weatherEffects.mist = document.createElementNS(svgNS, "rect");
        this.weatherEffects.mist.setAttribute("x", "0");
        this.weatherEffects.mist.setAttribute("y", "0");
        this.weatherEffects.mist.setAttribute("width", "1000");
        this.weatherEffects.mist.setAttribute("height", "300");
        this.weatherEffects.mist.setAttribute("fill", "url(#mistPattern)");
        this.weatherEffects.mist.setAttribute("opacity", "0"); // Hidden by default
        this.svg.appendChild(this.weatherEffects.mist);
        
        this.element.appendChild(this.svg);
        container.appendChild(this.element);
        
        // Initial update
        this.updateEnvironment(this.stateManager.environment);
    }
    
    // Update road based on environment
    updateEnvironment(environment) {
        if (!this.weatherEffects.rain) return;
        
        // Update weather effects
        switch (environment.weather) {
            case 'rain':
                this.weatherEffects.rain.setAttribute("opacity", "0.7");
                this.weatherEffects.mist.setAttribute("opacity", "0");
                break;
            case 'mist':
                this.weatherEffects.rain.setAttribute("opacity", "0");
                this.weatherEffects.mist.setAttribute("opacity", "0.7");
                break;
            default:
                this.weatherEffects.rain.setAttribute("opacity", "0");
                this.weatherEffects.mist.setAttribute("opacity", "0");
        }
        
        // Update path shape based on emotional state
        // This would be more complex in a real implementation
        const anxietyLevel = this.stateManager.player.emotionalState.anxiety || 0;
        
        if (anxietyLevel > 0.7) {
            // Twisted, unstable path for high anxiety
            this.pathElement.setAttribute("d", "M0,150 C100,200 200,50 300,150 S400,250 500,100 S700,50 800,200 S900,100 1000,150");
        } else if (anxietyLevel > 0.4) {
            // Somewhat uneven path for moderate anxiety
            this.pathElement.setAttribute("d", "M0,150 C150,100 300,200 450,120 S600,180 750,130 S900,150 1000,150");
        } else {
            // Smooth path for low anxiety
            this.pathElement.setAttribute("d", "M0,150 C200,100 400,200 600,100 S800,150 1000,150");
        }
    }
    
    // Update road based on progress
    updateProgress(progress) {
        if (!this.pathElement) return;
        
        // Update the road's color intensity based on progress
        const journeyProgress = progress.journeyStage / 10; // Normalize to 0-1
        this.pathElement.setAttribute("stroke-opacity", 0.3 + (journeyProgress * 0.7));
        
        // Could also update path length or other visual properties
    }
}

