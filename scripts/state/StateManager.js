// Centralized state management for the application
export class StateManager {
    constructor() {
        // Core state containers
        this.player = {
            emotionalState: {
                peace: 0.5,        // 0-1 scale
                acceptance: 0.3,   // 0-1 scale
                sadness: 0.7,      // 0-1 scale
                anger: 0.4,        // 0-1 scale
                anxiety: 0.6       // 0-1 scale
            },
            physicalState: {
                heartRate: 75,     // BPM
                breathing: 'normal', // shallow, normal, deep
                tension: {
                    head: 0.3,     // 0-1 scale
                    shoulders: 0.6, // 0-1 scale
                    chest: 0.5,    // 0-1 scale
                    stomach: 0.4,  // 0-1 scale
                    limbs: 0.2     // 0-1 scale
                }
            },
            progress: {
                journeyStage: 0,   // 0 to 10 scale representing progress
                unlockedScenes: ['introduction', 'rainbowRoad'],
                completedActivities: []
            }
        };
        
        this.environment = {
            time: 'day',           // day, sunset, night, dawn
            weather: 'clear',      // clear, rain, mist, etc.
            currentLocation: null
        };
        
        this.userPreferences = {
            audioVolume: 0.7,
            visualEffects: 'high', // low, medium, high
            textSize: 'medium',    // small, medium, large
            colorScheme: 'default' // default, high-contrast, muted
        };
        
        // Add event listeners to notify components of state changes
        this.listeners = new Map();
    }
    
    // Subscribe to state changes
    subscribe(topic, callback) {
        if (!this.listeners.has(topic)) {
            this.listeners.set(topic, []);
        }
        
        this.listeners.get(topic).push(callback);
        return () => this.unsubscribe(topic, callback);
    }
    
    // Unsubscribe from state changes
    unsubscribe(topic, callback) {
        if (!this.listeners.has(topic)) return;
        
        const topicListeners = this.listeners.get(topic);
        const index = topicListeners.indexOf(callback);
        
        if (index !== -1) {
            topicListeners.splice(index, 1);
        }
    }
    
    // Notify subscribers of state changes
    notify(topic, data) {
        if (!this.listeners.has(topic)) return;
        
        for (const callback of this.listeners.get(topic)) {
            callback(data);
        }
    }
    
    // Update player emotional state
    updateEmotionalState(emotion, value) {
        this.player.emotionalState[emotion] = Math.max(0, Math.min(1, value));
        this.notify('emotionalState', this.player.emotionalState);
    }
    
    // Update player physical state
    updatePhysicalState(property, value) {
        if (property === 'tension') {
            // For tension updates, we need area and value
            const { area, level } = value;
            this.player.physicalState.tension[area] = Math.max(0, Math.min(1, level));
        } else {
            this.player.physicalState[property] = value;
        }
        
        this.notify('physicalState', this.player.physicalState);
    }
    
    // Update environment state
    updateEnvironment(property, value) {
        this.environment[property] = value;
        this.notify('environment', this.environment);
    }
    
    // Update progress
    updateProgress(property, value) {
        if (property === 'completedActivities' && !this.player.progress.completedActivities.includes(value)) {
            this.player.progress.completedActivities.push(value);
        } else if (property === 'unlockedScenes' && !this.player.progress.unlockedScenes.includes(value)) {
            this.player.progress.unlockedScenes.push(value);
        } else {
            this.player.progress[property] = value;
        }
        
        this.notify('progress', this.player.progress);
    }
    
    // Save state to localStorage
    saveState() {
        try {
            localStorage.setItem('rainbowRoadState', JSON.stringify({
                player: this.player,
                environment: this.environment,
                userPreferences: this.userPreferences
            }));
        } catch (error) {
            console.error('Failed to save state:', error);
        }
    }
    
    // Load state from localStorage
    loadState() {
        try {
            const savedState = localStorage.getItem('rainbowRoadState');
            if (savedState) {
                const state = JSON.parse(savedState);
                this.player = state.player;
                this.environment = state.environment;
                this.userPreferences = state.userPreferences;
                
                // Notify all topics
                this.notify('emotionalState', this.player.emotionalState);
                this.notify('physicalState', this.player.physicalState);
                this.notify('environment', this.environment);
                this.notify('progress', this.player.progress);
            }
        } catch (error) {
            console.error('Failed to load state:', error);
        }
    }
}

