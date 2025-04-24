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
        const loadingScreen = document.getElementById('loading-screen');
        const mainContainer = document.getElementById('main-container');
        
        setTimeout(() => {
            loadingScreen.style.opacity = 0;
            // Wait for the fade-out transition to complete before setting display: none
            loadingScreen.addEventListener('transitionend', () => {
                loadingScreen.style.display = 'none'; // Properly hide the element
                mainContainer.classList.remove('hidden');
                mainContainer.style.opacity = 1;
            }, { once: true }); // Ensure the listener runs only once
            
            // Start with the introduction scene
            sceneManager.loadScene('introduction');
            
        }, 1500); // Initial delay to show loading
        
    } catch (error) {
        console.error('Failed to initialize application:', error);
        // Optionally display an error message to the user on the loading screen
        const loadingMessage = document.querySelector('#loading-screen .loading-message');
        if (loadingMessage) {
            loadingMessage.textContent = 'Error loading the experience. Please try refreshing.';
        }
    }
});