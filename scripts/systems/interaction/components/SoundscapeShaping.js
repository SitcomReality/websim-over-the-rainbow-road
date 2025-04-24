// Component for the Soundscape Shaping tools
export class SoundscapeShaping {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.audioContext = null;
        this.masterGain = null;
        this.sounds = [
            { id: 'rain', name: 'Gentle Rain', type: 'nature', source: null, gain: null, playing: false },
            { id: 'stream', name: 'Flowing Stream', type: 'nature', source: null, gain: null, playing: false },
            { id: 'wind', name: 'Soft Wind', type: 'nature', source: null, gain: null, playing: false },
            { id: 'chimes', name: 'Wind Chimes', type: 'ambient', source: null, gain: null, playing: false },
            { id: 'birds', name: 'Birdsong', type: 'nature', source: null, gain: null, playing: false },
            { id: 'piano', name: 'Piano Notes', type: 'instrumental', source: null, gain: null, playing: false },
            { id: 'bowl', name: 'Singing Bowl', type: 'instrumental', source: null, gain: null, playing: false },
            { id: 'waves', name: 'Ocean Waves', type: 'nature', source: null, gain: null, playing: false }
        ];
    }
    
    // Initialize the soundscape shaping component
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'soundscape-shaping';
        
        // Create soundscape interface
        const soundscapeInterface = document.createElement('div');
        soundscapeInterface.className = 'soundscape-interface';
        
        // Create header
        const header = document.createElement('div');
        header.className = 'soundscape-header';
        header.innerHTML = `
            <h3>Soundscape Shaping</h3>
            <p>Create your own peaceful audio environment</p>
        `;
        
        // Create sound categories
        const categories = [...new Set(this.sounds.map(s => s.type))];
        
        const categoriesContainer = document.createElement('div');
        categoriesContainer.className = 'sound-categories';
        
        categories.forEach(category => {
            const categorySection = document.createElement('div');
            categorySection.className = 'sound-category';
            categorySection.innerHTML = `
                <h4>${category.charAt(0).toUpperCase() + category.slice(1)} Sounds</h4>
                <div class="sound-items-${category}"></div>
            `;
            categoriesContainer.appendChild(categorySection);
        });
        
        // Create master controls
        const masterControls = document.createElement('div');
        masterControls.className = 'master-controls';
        masterControls.innerHTML = `
            <div class="volume-control">
                <label for="master-volume">Master Volume</label>
                <input type="range" id="master-volume" min="0" max="100" value="70">
            </div>
            <button class="play-all">Play All</button>
            <button class="stop-all">Stop All</button>
        `;
        
        // Add elements to the container
        soundscapeInterface.appendChild(header);
        soundscapeInterface.appendChild(categoriesContainer);
        soundscapeInterface.appendChild(masterControls);
        this.element.appendChild(soundscapeInterface);
        container.appendChild(this.element);
        
        // Now add sound items to each category
        this.sounds.forEach(sound => {
            this.createSoundControl(sound);
        });
        
        // Initialize audio context when user interacts
        this.element.addEventListener('click', () => {
            if (!this.audioContext) {
                this.initAudio();
            }
        });
        
        // Set up master volume control
        masterControls.querySelector('#master-volume').addEventListener('input', (e) => {
            if (this.masterGain) {
                this.masterGain.gain.value = e.target.value / 100;
            }
        });
        
        // Set up play/stop all buttons
        masterControls.querySelector('.play-all').addEventListener('click', () => {
            this.sounds.forEach(sound => {
                if (!sound.playing) {
                    this.toggleSound(sound.id);
                }
            });
        });
        
        masterControls.querySelector('.stop-all').addEventListener('click', () => {
            this.sounds.forEach(sound => {
                if (sound.playing) {
                    this.toggleSound(sound.id);
                }
            });
        });
    }
    
    // Create control for an individual sound
    createSoundControl(sound) {
        const container = this.element.querySelector(`.sound-items-${sound.type}`);
        if (!container) return;
        
        const soundControl = document.createElement('div');
        soundControl.className = 'sound-control';
        soundControl.dataset.sound = sound.id;
        
        // Oscillator-based sound waveform visualization (simplified)
        const waveformSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        waveformSvg.setAttribute('viewBox', '0 0 100 30');
        waveformSvg.setAttribute('width', '100');
        waveformSvg.setAttribute('height', '30');
        
        // Create a sine wave path (simplified visualization)
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        
        // Generate different path shapes for different sound types
        let pathData;
        switch (sound.type) {
            case 'nature':
                // Irregular, organic wave
                pathData = 'M0,15 C10,5 20,25 30,15 S50,5 60,15 S80,25 100,15';
                break;
            case 'ambient':
                // Smoother, wider waves
                pathData = 'M0,15 C25,5 25,25 50,15 S75,5 100,15';
                break;
            case 'instrumental':
                // Regular sine wave
                pathData = 'M0,15 Q25,0 50,15 T100,15';
                break;
            default:
                pathData = 'M0,15 L100,15';
        }
        
        path.setAttribute('d', pathData);
        path.setAttribute('stroke', '#66aaff');
        path.setAttribute('stroke-width', '2');
        path.setAttribute('fill', 'none');
        path.className = 'waveform-path';
        
        waveformSvg.appendChild(path);
        
        // Create sound control interface
        soundControl.innerHTML = `
            <div class="sound-waveform"></div>
            <div class="sound-info">
                <div class="sound-name">${sound.name}</div>
                <input type="range" class="sound-volume" min="0" max="100" value="70">
            </div>
            <button class="toggle-sound">Play</button>
        `;
        
        soundControl.querySelector('.sound-waveform').appendChild(waveformSvg);
        
        // Add event listeners
        soundControl.querySelector('.toggle-sound').addEventListener('click', () => {
            this.toggleSound(sound.id);
        });
        
        soundControl.querySelector('.sound-volume').addEventListener('input', (e) => {
            this.setVolume(sound.id, e.target.value / 100);
        });
        
        container.appendChild(soundControl);
    }
    
    // Initialize audio context and resources
    initAudio() {
        try {
            // Create audio context
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Create master gain
            this.masterGain = this.audioContext.createGain();
            this.masterGain.gain.value = 0.7; // Initial volume
            this.masterGain.connect(this.audioContext.destination);
            
            // Initialize sound sources
            this.sounds.forEach(sound => {
                // Create gain node for this sound
                sound.gain = this.audioContext.createGain();
                sound.gain.gain.value = 0.7; // Initial volume
                sound.gain.connect(this.masterGain);
            });
            
        } catch (error) {
            console.error('Error initializing audio context:', error);
        }
    }
    
    // Toggle a sound on/off
    toggleSound(soundId) {
        const sound = this.sounds.find(s => s.id === soundId);
        if (!sound) return;
        
        const soundControl = this.element.querySelector(`.sound-control[data-sound="${soundId}"]`);
        const button = soundControl?.querySelector('.toggle-sound');
        
        if (sound.playing) {
            // Stop the sound
            if (sound.source) {
                sound.source.stop();
                sound.source = null;
            }
            sound.playing = false;
            if (button) button.textContent = 'Play';
            soundControl?.classList.remove('playing');
        } else {
            // Start the sound
            if (!this.audioContext) this.initAudio();
            this.playSound(sound);
            sound.playing = true;
            if (button) button.textContent = 'Stop';
            soundControl?.classList.add('playing');
        }
    }
    
    // Play a specific sound
    playSound(sound) {
        // In a real implementation, we would load and play audio files
        // For this prototype, we'll generate simple oscillator sounds
        
        const oscillator = this.audioContext.createOscillator();
        
        // Different sounds get different oscillator settings
        switch (sound.type) {
            case 'nature':
                oscillator.type = 'sine';
                oscillator.frequency.value = 100 + Math.random() * 50;
                break;
            case 'ambient':
                oscillator.type = 'sine';
                oscillator.frequency.value = 200 + Math.random() * 100;
                break;
            case 'instrumental':
                oscillator.type = 'triangle';
                oscillator.frequency.value = 300 + Math.random() * 200;
                break;
            default:
                oscillator.type = 'sine';
                oscillator.frequency.value = 200;
        }
        
        // Connect and start
        oscillator.connect(sound.gain);
        oscillator.start();
        sound.source = oscillator;
        
        // In a real implementation, we'd use looping audio files instead
    }
    
    // Set volume for a specific sound
    setVolume(soundId, volume) {
        const sound = this.sounds.find(s => s.id === soundId);
        if (sound && sound.gain) {
            sound.gain.gain.value = volume;
        }
    }
    
    // Clean up when component is destroyed
    cleanup() {
        // Stop all sounds
        this.sounds.forEach(sound => {
            if (sound.playing && sound.source) {
                sound.source.stop();
                sound.source = null;
                sound.playing = false;
            }
        });
        
        // Close audio context
        if (this.audioContext) {
            this.audioContext.close();
            this.audioContext = null;
        }
    }
}