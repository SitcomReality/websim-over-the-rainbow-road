// Component for the Heartbeat Resonance mechanic
export class HeartbeatResonance {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.heartRate = 75; // Initial BPM
        this.isActive = false;
        this.pulseInterval = null;
    }
    
    // Initialize the heartbeat resonance component
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'heartbeat-resonance';
        
        // Create heartbeat visualization
        this.heartbeatVisual = document.createElement('div');
        this.heartbeatVisual.className = 'heartbeat-visual';
        
        // Create SVG for heartbeat line
        const svgNS = "http://www.w3.org/2000/svg";
        this.svg = document.createElementNS(svgNS, "svg");
        this.svg.setAttribute("viewBox", "0 0 300 100");
        this.svg.setAttribute("width", "100%");
        this.svg.setAttribute("height", "100");
        
        // Create the path for the heartbeat line
        this.heartbeatPath = document.createElementNS(svgNS, "path");
        this.heartbeatPath.setAttribute("d", "M0,50 L300,50");
        this.heartbeatPath.setAttribute("stroke", "#ff5555");
        this.heartbeatPath.setAttribute("stroke-width", "2");
        this.heartbeatPath.setAttribute("fill", "none");
        
        this.svg.appendChild(this.heartbeatPath);
        this.heartbeatVisual.appendChild(this.svg);
        
        // Create heart icon that pulses
        this.heartIcon = document.createElement('div');
        this.heartIcon.className = 'heart-icon';
        this.heartIcon.innerHTML = `<svg viewBox="0 0 32 32">
            <path d="M16,28.261c0,0-14-7.926-14-17.046c0-9.356,13.159-10.399,14-0.454c1.011-9.938,14-8.903,14,0.454
            C30,20.335,16,28.261,16,28.261z" fill="#ff5555"/>
        </svg>`;
        
        // Create BPM display
        this.bpmDisplay = document.createElement('div');
        this.bpmDisplay.className = 'bpm-display';
        this.bpmDisplay.innerHTML = `<span>${this.heartRate}</span> BPM`;
        
        // Create breathing instruction
        this.breathingInstruction = document.createElement('div');
        this.breathingInstruction.className = 'breathing-instruction';
        this.breathingInstruction.textContent = 'Breathe with the rhythm';
        
        // Create start/stop button
        this.toggleButton = document.createElement('button');
        this.toggleButton.className = 'toggle-button';
        this.toggleButton.textContent = 'Start Heartbeat';
        this.toggleButton.addEventListener('click', () => this.toggleHeartbeat());
        
        // Add all elements to the container
        this.element.appendChild(this.heartbeatVisual);
        this.element.appendChild(this.heartIcon);
        this.element.appendChild(this.bpmDisplay);
        this.element.appendChild(this.breathingInstruction);
        this.element.appendChild(this.toggleButton);
        container.appendChild(this.element);
    }
    
    // Toggle heartbeat on/off
    toggleHeartbeat() {
        if (this.isActive) {
            this.stopHeartbeat();
            this.toggleButton.textContent = 'Start Heartbeat';
        } else {
            this.startHeartbeat();
            this.toggleButton.textContent = 'Stop Heartbeat';
        }
    }
    
    // Start the heartbeat simulation
    startHeartbeat() {
        this.isActive = true;
        
        // Calculate interval from BPM
        const interval = 60000 / this.heartRate;
        
        // Update the heartbeat visual
        this.updateHeartbeatPath();
        
        // Start the pulse animation on the heart icon
        this.heartIcon.classList.add('pulsing');
        
        // Set up vibration pattern if available
        if (navigator.vibrate) {
            this.pulseInterval = setInterval(() => {
                navigator.vibrate([50]);
            }, interval);
        }
        
        // Add breathing guidance
        this.breathingInstruction.innerHTML = `
            <div class="breath-circle"></div>
            <span>Breathe in... and out...</span>
        `;
        
        const breathCircle = this.breathingInstruction.querySelector('.breath-circle');
        breathCircle.style.animation = `breathe ${interval * 4 / 1000}s ease-in-out infinite`;
    }
    
    // Stop the heartbeat simulation
    stopHeartbeat() {
        this.isActive = false;
        
        // Stop the pulse animation
        this.heartIcon.classList.remove('pulsing');
        
        // Clear interval for vibration
        if (this.pulseInterval) {
            clearInterval(this.pulseInterval);
            this.pulseInterval = null;
        }
        
        // Reset breathing instruction
        this.breathingInstruction.textContent = 'Breathe with the rhythm';
    }
    
    // Update the heartbeat visualization
    updateHeartbeatPath() {
        // Generate a path representing a heartbeat line
        const heartbeatShape = this.generateHeartbeatShape();
        this.heartbeatPath.setAttribute("d", heartbeatShape);
    }
    
    // Generate a path for the heartbeat shape
    generateHeartbeatShape() {
        // Simple heartbeat line
        return "M0,50 L60,50 L80,20 L100,80 L120,20 L140,50 L300,50";
    }
    
    // Update heartbeat based on physical state
    update(physicalState) {
        if (!this.element) return;
        
        // Update heart rate from physical state
        if (physicalState.heartRate && this.heartRate !== physicalState.heartRate) {
            this.heartRate = physicalState.heartRate;
            this.bpmDisplay.innerHTML = `<span>${this.heartRate}</span> BPM`;
            
            // If active, update the animation timing
            if (this.isActive) {
                this.stopHeartbeat();
                this.startHeartbeat();
            }
        }
    }
}