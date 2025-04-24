// Component for the Somatic Map visualization
export class SomaticMap {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.svg = null;
        this.bodyParts = [
            { id: 'head', path: null },
            { id: 'shoulders', path: null },
            { id: 'chest', path: null },
            { id: 'stomach', path: null },
            { id: 'limbs', path: null }
        ];
    }
    
    // Initialize the somatic map
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'somatic-map';
        
        // Create SVG for body outline
        const svgNS = "http://www.w3.org/2000/svg";
        this.svg = document.createElementNS(svgNS, "svg");
        this.svg.setAttribute("viewBox", "0 0 100 200");
        this.svg.setAttribute("width", "100%");
        this.svg.setAttribute("height", "100%");
        
        // Create body outline (simplified)
        // Head
        const head = document.createElementNS(svgNS, "circle");
        head.setAttribute("cx", "50");
        head.setAttribute("cy", "30");
        head.setAttribute("r", "20");
        head.setAttribute("fill", "#ffffff11");
        head.setAttribute("stroke", "#ffffff");
        head.setAttribute("stroke-width", "1");
        head.setAttribute("class", "body-part");
        head.dataset.part = "head";
        this.svg.appendChild(head);
        this.bodyParts[0].path = head;
        
        // Shoulders
        const shoulders = document.createElementNS(svgNS, "rect");
        shoulders.setAttribute("x", "25");
        shoulders.setAttribute("y", "50");
        shoulders.setAttribute("width", "50");
        shoulders.setAttribute("height", "10");
        shoulders.setAttribute("fill", "#ffffff11");
        shoulders.setAttribute("stroke", "#ffffff");
        shoulders.setAttribute("stroke-width", "1");
        shoulders.setAttribute("class", "body-part");
        shoulders.dataset.part = "shoulders";
        this.svg.appendChild(shoulders);
        this.bodyParts[1].path = shoulders;
        
        // Chest
        const chest = document.createElementNS(svgNS, "rect");
        chest.setAttribute("x", "35");
        chest.setAttribute("y", "60");
        chest.setAttribute("width", "30");
        chest.setAttribute("height", "30");
        chest.setAttribute("fill", "#ffffff11");
        chest.setAttribute("stroke", "#ffffff");
        chest.setAttribute("stroke-width", "1");
        chest.setAttribute("class", "body-part");
        chest.dataset.part = "chest";
        this.svg.appendChild(chest);
        this.bodyParts[2].path = chest;
        
        // Stomach
        const stomach = document.createElementNS(svgNS, "rect");
        stomach.setAttribute("x", "35");
        stomach.setAttribute("y", "90");
        stomach.setAttribute("width", "30");
        stomach.setAttribute("height", "30");
        stomach.setAttribute("fill", "#ffffff11");
        stomach.setAttribute("stroke", "#ffffff");
        stomach.setAttribute("stroke-width", "1");
        stomach.setAttribute("class", "body-part");
        stomach.dataset.part = "stomach";
        this.svg.appendChild(stomach);
        this.bodyParts[3].path = stomach;
        
        // Limbs (arms and legs in one group)
        const limbs = document.createElementNS(svgNS, "path");
        limbs.setAttribute("d", "M25,55 L10,90 L15,95 L30,60 M75,55 L90,90 L85,95 L70,60 M40,120 L30,180 L40,185 L50,125 M60,120 L70,180 L60,185 L50,125");
        limbs.setAttribute("fill", "none");
        limbs.setAttribute("stroke", "#ffffff");
        limbs.setAttribute("stroke-width", "1");
        limbs.setAttribute("class", "body-part");
        limbs.dataset.part = "limbs";
        this.svg.appendChild(limbs);
        this.bodyParts[4].path = limbs;
        
        this.element.appendChild(this.svg);
        container.appendChild(this.element);
        
        // Initial update
        this.update(this.stateManager.player.physicalState);
    }
    
    // Update map based on physical state
    update(physicalState) {
        if (!this.bodyParts[0].path) return;
        
        // Update body parts based on tension levels
        if (physicalState.tension) {
            for (const part of this.bodyParts) {
                const tension = physicalState.tension[part.id] || 0;
                
                // Color based on tension (blue to red gradient)
                const red = Math.floor(255 * tension);
                const blue = Math.floor(255 * (1 - tension));
                const fillColor = `rgba(${red}, 100, ${blue}, ${0.2 + tension * 0.6})`;
                
                part.path.setAttribute("fill", fillColor);
                
                // Add pulsing if tension is high
                if (tension > 0.7) {
                    part.path.classList.add("tension-pulse");
                } else {
                    part.path.classList.remove("tension-pulse");
                }
            }
        }
    }
}

