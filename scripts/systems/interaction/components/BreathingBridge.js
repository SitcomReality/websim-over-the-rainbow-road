// Component for the Breathing Bridge mechanic
export class BreathingBridge {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.breathingPattern = [
            { action: 'inhale', duration: 4000 },
            { action: 'hold', duration: 2000 },
            { action: 'exhale', duration: 6000 },
            { action: 'rest', duration: 2000 }
        ];
        this.currentPhase = 0;
        this.bridgeComplete = false;
        this.active = false;
    }
    
    // Initialize the breathing bridge
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'breathing-bridge';
        
        // Create bridge visualization
        this.bridgeElement = document.createElement('div');
        this.bridgeElement.className = 'bridge-visualization';
        
        // Create progress indicator
        this.progressElement = document.createElement('div');
        this.progressElement.className = 'breathing-progress';
        
        // Create instruction text
        this.instructionElement = document.createElement('div');
        this.instructionElement.className = 'breathing-instruction';
        this.instructionElement.textContent = 'Click to begin guided breathing';
        
        this.element.appendChild(this.bridgeElement);
        this.element.appendChild(this.progressElement);
        this.element.appendChild(this.instructionElement);
        container.appendChild(this.element);
        
        // Add event listener for starting the exercise
        this.element.addEventListener('click', () => this.startBreathingExercise());
    }
    
    // Start the breathing exercise
    startBreathingExercise() {
        if (this.active) return;
        
        this.active = true;
        this.currentPhase = 0;
        this.bridgeComplete = false;
        this.progressElement.style.width = '0%';
        this.element.classList.add('active');
        
        // Start the first phase
        this.runBreathingPhase();
    }
    
    // Run a single phase of the breathing exercise
    runBreathingPhase() {
        if (!this.active) return;
        
        const phase = this.breathingPattern[this.currentPhase];
        this.instructionElement.textContent = phase.action.charAt(0).toUpperCase() + phase.action.slice(1);
        
        // Update the physical state based on the breathing phase
        if (phase.action === 'inhale') {
            this.stateManager.updatePhysicalState('breathing', 'deep');
        } else if (phase.action === 'exhale') {
            this.stateManager.updatePhysicalState('breathing', 'shallow');
        } else {
            this.stateManager.updatePhysicalState('breathing', 'normal');
        }
        
        // Animate the progress bar
        const startTime = performance.now();
        const animate = (timestamp) => {
            if (!this.active) return;
            
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / phase.duration, 1);
            
            // Update visual progress
            this.progressElement.style.width = `${progress * 100}%`;
            
            // Continue animation if not complete
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Move to next phase or complete exercise
                this.currentPhase = (this.currentPhase + 1) % this.breathingPattern.length;
                
                // After a complete cycle, check if we're done
                if (this.currentPhase === 0) {
                    this.completeCycle();
                } else {
                    // Continue to next phase
                    this.runBreathingPhase();
                }
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    // Complete a full breathing cycle
    completeCycle() {
        // After completing 3 cycles, the bridge is formed
        if (this.bridgeElement.dataset.cycles) {
            const cycles = parseInt(this.bridgeElement.dataset.cycles) + 1;
            this.bridgeElement.dataset.cycles = cycles;
            
            if (cycles >= 3) {
                this.completeBridge();
                return;
            }
        } else {
            this.bridgeElement.dataset.cycles = 1;
        }
        
        // Continue with another cycle
        this.runBreathingPhase();
    }
    
    // Complete the bridge formation
    completeBridge() {
        this.bridgeComplete = true;
        this.active = false;
        this.element.classList.remove('active');
        this.element.classList.add('completed');
        this.instructionElement.textContent = 'Bridge formed - path cleared';
        
        // Update state - reduce anxiety and unlock next area
        this.stateManager.updateEmotionalState('anxiety', 
            Math.max(0, this.stateManager.player.emotionalState.anxiety - 0.2));
        
        // Unlock the next area if applicable
        // This would depend on game context
        
        // Trigger a completion callback if provided
        if (this.onComplete) {
            this.onComplete();
        }
    }
    
    // Update based on physical state
    update(physicalState) {
        // This could adjust the bridge visualization based on breathing pattern
        if (!this.element) return;
        
        // Update bridge appearance based on player's physical state
        const anxietyLevel = this.stateManager.player.emotionalState.anxiety;
        
        if (anxietyLevel > 0.7) {
            this.element.classList.add('high-anxiety');
        } else {
            this.element.classList.remove('high-anxiety');
        }
    }
    
    // Start bridge challenge
    startChallenge(onComplete) {
        this.onComplete = onComplete;
        this.bridgeElement.dataset.cycles = 0;
        this.element.classList.remove('completed');
        this.instructionElement.textContent = 'Click to begin guided breathing';
    }
}

