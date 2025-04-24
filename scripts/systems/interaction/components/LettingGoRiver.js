// Component for the Letting-Go River mechanic
export class LettingGoRiver {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.items = [];
        this.riverSvg = null;
    }
    
    // Initialize the letting-go river component
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'letting-go-river';
        
        // Create river visualization
        const riverContainer = document.createElement('div');
        riverContainer.className = 'river-container';
        
        // Create SVG for the river
        const svgNS = "http://www.w3.org/2000/svg";
        this.riverSvg = document.createElementNS(svgNS, "svg");
        this.riverSvg.setAttribute("viewBox", "0 0 600 300");
        this.riverSvg.setAttribute("width", "100%");
        this.riverSvg.setAttribute("height", "300");
        
        // Create river path
        const riverPath = document.createElementNS(svgNS, "path");
        riverPath.setAttribute("d", "M0,150 C150,100 300,200 450,120 S600,180 600,150");
        riverPath.setAttribute("fill", "none");
        riverPath.setAttribute("stroke", "#6699cc");
        riverPath.setAttribute("stroke-width", "100");
        riverPath.setAttribute("stroke-opacity", "0.7");
        
        // Create river flow animation
        const flowPattern = document.createElementNS(svgNS, "pattern");
        flowPattern.setAttribute("id", "flowPattern");
        flowPattern.setAttribute("width", "100");
        flowPattern.setAttribute("height", "100");
        flowPattern.setAttribute("patternUnits", "userSpaceOnUse");
        flowPattern.setAttribute("patternTransform", "rotate(45)");
        
        const flowLine = document.createElementNS(svgNS, "path");
        flowLine.setAttribute("d", "M0,0 L100,0");
        flowLine.setAttribute("stroke", "#ffffff");
        flowLine.setAttribute("stroke-width", "20");
        flowLine.setAttribute("stroke-opacity", "0.2");
        flowLine.setAttribute("stroke-dasharray", "20,80");
        
        const flowAnimation = document.createElementNS(svgNS, "animateTransform");
        flowAnimation.setAttribute("attributeName", "patternTransform");
        flowAnimation.setAttribute("type", "translate");
        flowAnimation.setAttribute("from", "0,0");
        flowAnimation.setAttribute("to", "100,0");
        flowAnimation.setAttribute("dur", "3s");
        flowAnimation.setAttribute("repeatCount", "indefinite");
        
        flowPattern.appendChild(flowLine);
        flowPattern.appendChild(flowAnimation);
        
        const defs = document.createElementNS(svgNS, "defs");
        defs.appendChild(flowPattern);
        
        // River flow overlay
        const flowOverlay = document.createElementNS(svgNS, "path");
        flowOverlay.setAttribute("d", riverPath.getAttribute("d"));
        flowOverlay.setAttribute("fill", "none");
        flowOverlay.setAttribute("stroke", "url(#flowPattern)");
        flowOverlay.setAttribute("stroke-width", "100");
        
        this.riverSvg.appendChild(defs);
        this.riverSvg.appendChild(riverPath);
        this.riverSvg.appendChild(flowOverlay);
        riverContainer.appendChild(this.riverSvg);
        
        // Create item creation interface
        const itemCreator = document.createElement('div');
        itemCreator.className = 'item-creator';
        
        const itemInput = document.createElement('input');
        itemInput.type = 'text';
        itemInput.className = 'item-input';
        itemInput.placeholder = 'What would you like to let go of?';
        
        const itemSubmit = document.createElement('button');
        itemSubmit.className = 'item-submit';
        itemSubmit.textContent = 'Release to the River';
        itemSubmit.addEventListener('click', () => {
            if (itemInput.value.trim()) {
                this.releaseItem(itemInput.value.trim());
                itemInput.value = '';
            }
        });
        
        // Predefined items for suggestion
        const suggestions = document.createElement('div');
        suggestions.className = 'item-suggestions';
        suggestions.innerHTML = '<p>Suggestions:</p>';
        
        const suggestionItems = [
            'Regret', 'Guilt', 'Anger', 'What-ifs', 'Unfinished conversations'
        ];
        
        suggestionItems.forEach(item => {
            const suggestionChip = document.createElement('span');
            suggestionChip.className = 'suggestion-chip';
            suggestionChip.textContent = item;
            suggestionChip.addEventListener('click', () => {
                this.releaseItem(item);
            });
            suggestions.appendChild(suggestionChip);
        });
        
        itemCreator.appendChild(itemInput);
        itemCreator.appendChild(itemSubmit);
        itemCreator.appendChild(suggestions);
        
        // Add elements to the container
        this.element.appendChild(riverContainer);
        this.element.appendChild(itemCreator);
        container.appendChild(this.element);
    }
    
    // Release an item to the river
    releaseItem(itemText) {
        // Create a new item object
        const item = {
            text: itemText,
            x: 0,
            y: 150 + (Math.random() * 30 - 15), // Random y position near river center
            element: null
        };
        
        // Create SVG element for the item
        const svgNS = "http://www.w3.org/2000/svg";
        const itemGroup = document.createElementNS(svgNS, "g");
        itemGroup.setAttribute("class", "river-item");
        
        // Create leaf/item shape
        const itemShape = document.createElementNS(svgNS, "path");
        itemShape.setAttribute("d", "M0,0 C5,-10 10,-10 15,0 C20,-10 25,-10 30,0 C15,15 15,15 0,0");
        itemShape.setAttribute("fill", "#" + Math.floor(Math.random()*16777215).toString(16));
        itemShape.setAttribute("stroke", "#ffffff");
        itemShape.setAttribute("stroke-width", "1");
        
        // Create text label
        const itemLabel = document.createElementNS(svgNS, "text");
        itemLabel.setAttribute("x", "15");
        itemLabel.setAttribute("y", "0");
        itemLabel.setAttribute("text-anchor", "middle");
        itemLabel.setAttribute("fill", "#ffffff");
        itemLabel.setAttribute("font-size", "8");
        itemLabel.setAttribute("font-weight", "bold");
        itemLabel.setAttribute("transform", "translate(0,20)");
        itemLabel.textContent = itemText;
        
        // Group everything
        itemGroup.appendChild(itemShape);
        itemGroup.appendChild(itemLabel);
        itemGroup.setAttribute("transform", `translate(${item.x},${item.y})`);
        
        // Add to SVG
        this.riverSvg.appendChild(itemGroup);
        item.element = itemGroup;
        this.items.push(item);
        
        // Animate the item downstream
        this.animateItem(item);
        
        // Update emotional state - decrease sadness or anger
        const emotionToReduce = Math.random() > 0.5 ? 'sadness' : 'anger';
        this.stateManager.updateEmotionalState(emotionToReduce, 
            Math.max(0, this.stateManager.player.emotionalState[emotionToReduce] - 0.1));
        
        // Increase acceptance
        this.stateManager.updateEmotionalState('acceptance', 
            Math.min(1, this.stateManager.player.emotionalState.acceptance + 0.1));
        
        // Add to completed activities
        this.stateManager.updateProgress('completedActivities', 'lettingGoRiver');
    }
    
    // Animate an item flowing down the river
    animateItem(item) {
        let progress = 0;
        const duration = 10000; // 10 seconds to flow down the river
        const startTime = performance.now();
        
        const animate = (timestamp) => {
            const elapsed = timestamp - startTime;
            progress = Math.min(elapsed / duration, 1);
            
            // Position along the river path
            item.x = progress * 600; // width of SVG
            
            // Update y position to follow river curve (simplified)
            const riverY = 150 + Math.sin(progress * Math.PI) * 30;
            item.y = riverY + (Math.random() * 6 - 3); // Small random movement
            
            // Update element position
            item.element.setAttribute("transform", `translate(${item.x},${item.y})`);
            
            // Add spinning animation
            const spin = (progress * 720) % 360;
            item.element.querySelector('path').setAttribute("transform", `rotate(${spin},15,0)`);
            
            // Continue animation until end
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Remove item when it reaches the end
                this.riverSvg.removeChild(item.element);
                const index = this.items.indexOf(item);
                if (index !== -1) {
                    this.items.splice(index, 1);
                }
            }
        };
        
        requestAnimationFrame(animate);
    }
}