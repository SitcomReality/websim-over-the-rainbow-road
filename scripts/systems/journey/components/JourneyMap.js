// Component for the Journey Map visualization
export class JourneyMap {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.locations = [
            { id: 'introduction', name: 'Starting Point', x: 50, y: 250, unlocked: true },
            { id: 'rainbowRoad', name: 'Rainbow Road', x: 150, y: 200, unlocked: true },
            { id: 'garden', name: 'Garden of Remembrance', x: 250, y: 220, unlocked: false },
            { id: 'river', name: 'Letting-Go River', x: 350, y: 180, unlocked: false },
            { id: 'celestialArchive', name: 'Celestial Archive', x: 450, y: 150, unlocked: false },
            { id: 'summit', name: 'Summit of Serenity', x: 550, y: 80, unlocked: false }
        ];
    }
    
    // Initialize the journey map
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'journey-map';
        
        // Create SVG for the map
        const svgNS = "http://www.w3.org/2000/svg";
        this.svg = document.createElementNS(svgNS, "svg");
        this.svg.setAttribute("viewBox", "0 0 600 300");
        this.svg.setAttribute("width", "100%");
        this.svg.setAttribute("height", "100%");
        
        // Create paths between locations
        for (let i = 0; i < this.locations.length - 1; i++) {
            const start = this.locations[i];
            const end = this.locations[i + 1];
            
            const path = document.createElementNS(svgNS, "path");
            const d = `M${start.x},${start.y} C${start.x + 40},${start.y - 20} ${end.x - 40},${end.y + 20} ${end.x},${end.y}`;
            path.setAttribute("d", d);
            path.setAttribute("fill", "none");
            path.setAttribute("stroke", "#ffffff44");
            path.setAttribute("stroke-width", "2");
            path.setAttribute("stroke-dasharray", "5,5");
            path.setAttribute("class", "journey-path");
            path.dataset.from = start.id;
            path.dataset.to = end.id;
            
            this.svg.appendChild(path);
        }
        
        // Create location markers
        this.locationMarkers = this.locations.map(location => {
            const group = document.createElementNS(svgNS, "g");
            group.setAttribute("class", "location-marker");
            group.dataset.id = location.id;
            
            // Circle marker
            const circle = document.createElementNS(svgNS, "circle");
            circle.setAttribute("cx", location.x);
            circle.setAttribute("cy", location.y);
            circle.setAttribute("r", "8");
            circle.setAttribute("fill", location.unlocked ? "#ffffff" : "#ffffff44");
            circle.setAttribute("stroke", "#ffffff");
            circle.setAttribute("stroke-width", "2");
            
            // Location name
            const text = document.createElementNS(svgNS, "text");
            text.setAttribute("x", location.x);
            text.setAttribute("y", location.y + 20);
            text.setAttribute("text-anchor", "middle");
            text.setAttribute("fill", location.unlocked ? "#ffffff" : "#ffffff44");
            text.setAttribute("font-size", "10");
            text.textContent = location.name;
            
            group.appendChild(circle);
            group.appendChild(text);
            this.svg.appendChild(group);
            
            return { group, circle, text };
        });
        
        this.element.appendChild(this.svg);
        container.appendChild(this.element);
        
        // Initial update
        this.updateProgress(this.stateManager.player.progress);
    }
    
    // Update map based on progress
    updateProgress(progress) {
        if (!this.locationMarkers) return;
        
        // Update location markers based on unlocked scenes
        this.locationMarkers.forEach((marker, index) => {
            const location = this.locations[index];
            const isUnlocked = progress.unlockedScenes.includes(location.id);
            
            if (isUnlocked !== location.unlocked) {
                location.unlocked = isUnlocked;
                
                marker.circle.setAttribute("fill", isUnlocked ? "#ffffff" : "#ffffff44");
                marker.text.setAttribute("fill", isUnlocked ? "#ffffff" : "#ffffff44");
                
                // Animate unlock if newly unlocked
                if (isUnlocked) {
                    marker.circle.classList.add("pulse-animation");
                    setTimeout(() => {
                        marker.circle.classList.remove("pulse-animation");
                    }, 2000);
                }
            }
        });
        
        // Update paths between locations
        const paths = this.svg.querySelectorAll(".journey-path");
        paths.forEach(path => {
            const fromId = path.dataset.from;
            const toId = path.dataset.to;
            
            const fromUnlocked = progress.unlockedScenes.includes(fromId);
            const toUnlocked = progress.unlockedScenes.includes(toId);
            
            // If both locations are unlocked, highlight the path
            if (fromUnlocked && toUnlocked) {
                path.setAttribute("stroke", "#ffffff");
                path.setAttribute("stroke-dasharray", "none");
            } else {
                path.setAttribute("stroke", "#ffffff44");
                path.setAttribute("stroke-dasharray", "5,5");
            }
        });
    }
}

