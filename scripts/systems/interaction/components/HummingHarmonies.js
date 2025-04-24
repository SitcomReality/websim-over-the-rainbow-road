// Component for the Humming Harmonies interaction
export class HummingHarmonies {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.isListening = false;
        this.audioContext = null;
        this.analyzer = null;
        this.microphone = null;
        this.visualCanvas = null;
        this.visualCtx = null;
        this.currentPitch = 0;
        this.currentVolume = 0;
        this.targetPitch = 0;
        this.targetVolume = 0;
        this.matchThreshold = 0.85; // How close to target is considered a match
        this.effectElements = [];
    }
    
    // Initialize the humming harmonies component
    async init(container) {
        this.element = document.createElement('div');
        this.element.className = 'humming-harmonies';
        
        // Create visualization area
        const visualizationArea = document.createElement('div');
        visualizationArea.className = 'visualization-area';
        
        // Create canvas for audio visualization
        this.visualCanvas = document.createElement('canvas');
        this.visualCanvas.width = 500;
        this.visualCanvas.height = 300;
        this.visualCtx = this.visualCanvas.getContext('2d');
        
        // Create instruction text
        const instructions = document.createElement('div');
        instructions.className = 'humming-instructions';
        instructions.innerHTML = `
            <h3>Humming Harmonies</h3>
            <p>Use your voice to create harmony with the environment.</p>
            <p>Try to match the suggested tone.</p>
        `;
        
        // Create visualization elements for effects
        this.effectsContainer = document.createElement('div');
        this.effectsContainer.className = 'effects-container';
        
        // Create various flower/ripple effect elements
        for (let i = 0; i < 15; i++) {
            const effect = document.createElement('div');
            effect.className = 'harmony-effect';
            effect.style.left = `${Math.random() * 100}%`;
            effect.style.top = `${Math.random() * 100}%`;
            effect.style.transform = `scale(0)`;
            this.effectsContainer.appendChild(effect);
            this.effectElements.push(effect);
        }
        
        // Create target tone indicator
        this.targetIndicator = document.createElement('div');
        this.targetIndicator.className = 'target-indicator';
        this.targetIndicator.innerHTML = `
            <div class="target-circle"></div>
            <div class="target-label">Target Tone</div>
        `;
        
        // Create start/stop button
        this.toggleButton = document.createElement('button');
        this.toggleButton.className = 'toggle-button';
        this.toggleButton.textContent = 'Start Listening';
        this.toggleButton.addEventListener('click', () => this.toggleListening());
        
        // Add elements to container
        visualizationArea.appendChild(this.visualCanvas);
        visualizationArea.appendChild(this.effectsContainer);
        visualizationArea.appendChild(this.targetIndicator);
        
        this.element.appendChild(instructions);
        this.element.appendChild(visualizationArea);
        this.element.appendChild(this.toggleButton);
        container.appendChild(this.element);
        
        // Set random target pitch and volume
        this.setNewTarget();
    }
    
    // Toggle microphone listening on/off
    async toggleListening() {
        if (this.isListening) {
            this.stopListening();
            this.toggleButton.textContent = 'Start Listening';
        } else {
            const success = await this.startListening();
            if (success) {
                this.toggleButton.textContent = 'Stop Listening';
            }
        }
    }
    
    // Start listening to microphone
    async startListening() {
        try {
            // Check if browser supports AudioContext
            if (!window.AudioContext && !window.webkitAudioContext) {
                alert('Your browser does not support the Web Audio API. Please try a different browser.');
                return false;
            }
            
            // Initialize audio context
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Get microphone access
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            this.microphone = this.audioContext.createMediaStreamSource(stream);
            
            // Create analyzer
            this.analyzer = this.audioContext.createAnalyser();
            this.analyzer.fftSize = 2048;
            this.microphone.connect(this.analyzer);
            
            // Start visualization
            this.isListening = true;
            this.visualize();
            
            return true;
        } catch (error) {
            console.error('Error accessing microphone:', error);
            alert('Could not access microphone. Please check your permissions.');
            return false;
        }
    }
    
    // Stop listening to microphone
    stopListening() {
        if (this.microphone) {
            this.microphone.disconnect();
            this.microphone = null;
        }
        
        if (this.audioContext) {
            this.audioContext.close();
            this.audioContext = null;
        }
        
        this.isListening = false;
    }
    
    // Set a new target pitch and volume
    setNewTarget() {
        // Random pitch between 200-800 Hz
        this.targetPitch = 200 + Math.random() * 600;
        
        // Random moderate volume (0.3-0.7)
        this.targetVolume = 0.3 + Math.random() * 0.4;
        
        // Update target indicator
        if (this.targetIndicator) {
            const pitchPercentage = (this.targetPitch - 200) / 600;
            const volumePercentage = this.targetVolume;
            
            // Position indicator based on target pitch and volume
            this.targetIndicator.style.left = `${pitchPercentage * 100}%`;
            this.targetIndicator.style.top = `${(1 - volumePercentage) * 100}%`;
        }
    }
    
    // Visualize audio input and create effects
    visualize() {
        if (!this.isListening) return;
        
        // Get audio data
        const bufferLength = this.analyzer.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        this.analyzer.getByteFrequencyData(dataArray);
        
        // Calculate average pitch and volume
        let sum = 0;
        let maxIndex = 0;
        let maxValue = 0;
        
        for (let i = 0; i < bufferLength; i++) {
            const value = dataArray[i];
            sum += value;
            
            if (value > maxValue) {
                maxValue = value;
                maxIndex = i;
            }
        }
        
        // Estimate pitch from FFT (this is simplified)
        this.currentPitch = maxIndex * (this.audioContext.sampleRate / 2) / bufferLength;
        
        // Calculate volume (0-1)
        this.currentVolume = sum / (bufferLength * 255);
        
        // Clear canvas
        this.visualCtx.clearRect(0, 0, this.visualCanvas.width, this.visualCanvas.height);
        
        // Draw frequency spectrum
        this.visualCtx.fillStyle = '#8fa3ff';
        const barWidth = this.visualCanvas.width / bufferLength * 4;
        let x = 0;
        
        for (let i = 0; i < bufferLength; i++) {
            const barHeight = dataArray[i] / 255 * this.visualCanvas.height;
            this.visualCtx.fillRect(x, this.visualCanvas.height - barHeight, barWidth, barHeight);
            x += barWidth + 1;
        }
        
        // Draw current pitch and volume indicator
        const pitchPercentage = Math.min(1, Math.max(0, (this.currentPitch - 200) / 600));
        const volumePercentage = this.currentVolume;
        
        this.visualCtx.fillStyle = '#ffffff';
        this.visualCtx.beginPath();
        this.visualCtx.arc(
            pitchPercentage * this.visualCanvas.width,
            (1 - volumePercentage) * this.visualCanvas.height,
            10, 0, Math.PI * 2
        );
        this.visualCtx.fill();
        
        // Check if close to target
        const pitchDistance = Math.abs(this.currentPitch - this.targetPitch) / this.targetPitch;
        const volumeDistance = Math.abs(this.currentVolume - this.targetVolume) / this.targetVolume;
        
        // If we're close enough to the target
        if (pitchDistance < 0.2 && volumeDistance < 0.3) {
            const matchQuality = 1 - ((pitchDistance + volumeDistance) / 2);
            
            // Trigger visual effects
            this.triggerEffects(matchQuality);
            
            // If very close for a sustained period, consider it a success
            if (matchQuality > this.matchThreshold) {
                this.harmonicMatch();
            }
        }
        
        // Continue visualization
        requestAnimationFrame(() => this.visualize());
    }
    
    // Trigger visual effects based on humming
    triggerEffects(matchQuality) {
        // Activate a random effect element
        const effect = this.effectElements[Math.floor(Math.random() * this.effectElements.length)];
        
        // Scale effect based on match quality
        const scale = 0.5 + matchQuality;
        effect.style.transform = `scale(${scale})`;
        
        // Color based on pitch
        const hue = (this.currentPitch - 200) / 6;
        effect.style.backgroundColor = `hsla(${hue}, 100%, 70%, 0.7)`;
        
        // Trigger animation
        effect.classList.remove('active');
        void effect.offsetWidth; // Force reflow
        effect.classList.add('active');
    }
    
    // Handle successful harmonic match
    harmonicMatch() {
        // Update emotional state - increase peace, decrease anxiety
        this.stateManager.updateEmotionalState('peace', 
            Math.min(1, this.stateManager.player.emotionalState.peace + 0.05));
            
        this.stateManager.updateEmotionalState('anxiety', 
            Math.max(0, this.stateManager.player.emotionalState.anxiety - 0.05));
        
        // Set a new target
        this.setNewTarget();
        
        // Add to completed activities if not already
        if (!this.stateManager.player.progress.completedActivities.includes('hummingHarmonies')) {
            this.stateManager.updateProgress('completedActivities', 'hummingHarmonies');
        }
    }
}