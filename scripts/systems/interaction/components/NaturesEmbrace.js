// Component for the Nature's Embrace grounding mechanic
export class NaturesEmbrace {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.isActive = false;
        this.currentElement = null;
        this.elements = [
            { type: 'tree', texture: 'rough bark', effect: 'grounding' },
            { type: 'rock', texture: 'smooth stone', effect: 'stability' },
            { type: 'water', texture: 'flowing ripples', effect: 'fluidity' },
            { type: 'leaves', texture: 'crisp foliage', effect: 'presence' },
            { type: 'sand', texture: 'fine grains', effect: 'mindfulness' }
        ];
    }
    
    // Initialize the nature's embrace component
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'natures-embrace';
        
        // Create the main interaction area
        const interactionArea = document.createElement('div');
        interactionArea.className = 'embrace-interaction-area';
        
        // Create natural elements
        this.elements.forEach(element => {
            const elementDiv = document.createElement('div');
            elementDiv.className = `natural-element ${element.type}`;
            elementDiv.innerHTML = `
                <div class="element-visual"></div>
                <div class="element-name">${element.type}</div>
            `;
            
            elementDiv.addEventListener('click', () => this.activateElement(element));
            interactionArea.appendChild(elementDiv);
        });
        
        // Create instruction text
        this.instructionElement = document.createElement('div');
        this.instructionElement.className = 'embrace-instruction';
        this.instructionElement.textContent = 'Touch a natural element to connect with it';
        
        // Create feedback area
        this.feedbackElement = document.createElement('div');
        this.feedbackElement.className = 'embrace-feedback hidden';
        
        this.element.appendChild(this.instructionElement);
        this.element.appendChild(interactionArea);
        this.element.appendChild(this.feedbackElement);
        container.appendChild(this.element);
    }
    
    // Activate a natural element
    activateElement(element) {
        if (this.isActive) return;
        
        this.isActive = true;
        this.currentElement = element;
        
        // Update UI
        this.instructionElement.textContent = `Feel the ${element.texture}...`;
        this.feedbackElement.classList.remove('hidden');
        this.feedbackElement.innerHTML = `
            <div class="texture-guidance">
                <p>Take a moment to imagine the texture of ${element.type}.</p>
                <p>Notice how it would feel against your skin.</p>
                <p>Breathe deeply as you connect with this sensation.</p>
            </div>
            <div class="progress-bar">
                <div class="progress"></div>
            </div>
            <button class="complete-button">I feel grounded</button>
        `;
        
        // Add haptic feedback if available
        if (navigator.vibrate) {
            this.provideHapticFeedback(element.type);
        }
        
        // Add completion handler
        this.feedbackElement.querySelector('.complete-button').addEventListener('click', () => {
            this.completeGroundingExercise();
        });
        
        // Start progress animation
        const progress = this.feedbackElement.querySelector('.progress');
        progress.style.width = '0%';
        setTimeout(() => {
            progress.style.width = '100%';
            progress.style.transition = 'width 20s linear';
        }, 100);
    }
    
    // Provide different haptic patterns based on element type
    provideHapticFeedback(elementType) {
        switch(elementType) {
            case 'tree':
                // Rough, irregular pattern
                navigator.vibrate([50, 30, 70, 30, 40, 30, 60]);
                break;
            case 'rock':
                // Solid, consistent pattern
                navigator.vibrate([100, 50, 100, 50, 100]);
                break;
            case 'water':
                // Flowing, wave-like pattern
                navigator.vibrate([20, 30, 40, 50, 60, 50, 40, 30, 20]);
                break;
            case 'leaves':
                // Light, fluttery pattern
                navigator.vibrate([10, 20, 10, 20, 10, 20, 10, 20]);
                break;
            case 'sand':
                // Fine, granular pattern
                navigator.vibrate([5, 10, 5, 10, 5, 10, 5, 10, 5, 10]);
                break;
        }
    }
    
    // Complete the grounding exercise
    completeGroundingExercise() {
        // Update state - reduce anxiety or increase peace based on element
        if (this.currentElement.effect === 'grounding') {
            this.stateManager.updateEmotionalState('anxiety', 
                Math.max(0, this.stateManager.player.emotionalState.anxiety - 0.1));
            this.stateManager.updateEmotionalState('peace', 
                Math.min(1, this.stateManager.player.emotionalState.peace + 0.1));
        }
        
        // Reset UI
        this.feedbackElement.classList.add('hidden');
        this.instructionElement.textContent = 'Touch a natural element to connect with it';
        this.isActive = false;
        this.currentElement = null;
        
        // Add to completed activities
        this.stateManager.updateProgress('completedActivities', 'naturesEmbrace');
    }
    
    // Update based on emotional state
    updateEmotionalState(emotionalState) {
        // Could adjust available elements or their effectiveness based on emotional state
    }
}