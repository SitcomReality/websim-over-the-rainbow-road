// Main entry point for the application
import { initializeApp } from './core/initialize.js';
import { registerEventListeners } from './core/events.js';
import { SceneManager } from './core/SceneManager.js';
import { StateManager } from './state/StateManager.js';

// Initialize the application
document.addEventListener('DOMContentLoaded', async () => {
    try {
        // Create state manager
        const stateManager = new StateManager();
        window.stateManager = stateManager; // Make it globally accessible
        
        // Create scene manager
        const sceneManager = new SceneManager(stateManager);
        window.sceneManager = sceneManager;
        
        // Initialize app components
        await initializeApp(stateManager, sceneManager);
        
        // Register global event listeners
        registerEventListeners(stateManager, sceneManager);
        
        // Hide loading screen and show main container
        setTimeout(() => {
            document.getElementById('loading-screen').style.opacity = 0;
            setTimeout(() => {
                document.getElementById('loading-screen').classList.add('hidden');
                document.getElementById('main-container').classList.remove('hidden');
                document.getElementById('main-container').style.opacity = 1;
            }, 1000);
        }, 1500);
        
        // Start with the introduction scene
        sceneManager.loadScene('introduction');
    } catch (error) {
        console.error('Failed to initialize application:', error);
    }
});

