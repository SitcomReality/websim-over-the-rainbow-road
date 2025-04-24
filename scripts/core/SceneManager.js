// Manages loading, unloading, and transitions between scenes
export class SceneManager {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.scenes = new Map();
        this.currentScene = null;
        this.container = document.getElementById('main-container');
        this.isTransitioning = false;
    }
    
    // Register a scene with the manager
    registerScene(name, SceneClass) {
        this.scenes.set(name, SceneClass);
    }
    
    // Load and activate a scene
    async loadScene(sceneName, transitionOptions = {}) {
        if (this.isTransitioning) return;
        if (!this.scenes.has(sceneName)) {
            console.error(`Scene "${sceneName}" not found`);
            return;
        }
        
        this.isTransitioning = true;
        
        // Unload current scene if it exists
        if (this.currentScene) {
            await this.currentScene.exit();
            this.container.innerHTML = '';
        }
        
        // Create and initialize new scene
        const SceneClass = this.scenes.get(sceneName);
        const newScene = new SceneClass(this.stateManager, this);
        
        // Set up the scene's DOM structure
        const sceneElement = document.createElement('div');
        sceneElement.className = 'scene';
        sceneElement.id = `scene-${sceneName}`;
        this.container.appendChild(sceneElement);
        
        // Initialize the scene
        await newScene.init(sceneElement);
        
        // Set as current scene
        this.currentScene = newScene;
        this.isTransitioning = false;
        
        // Enter the scene
        await newScene.enter();
    }
    
    // Handle window resize
    handleResize() {
        if (this.currentScene && typeof this.currentScene.onResize === 'function') {
            this.currentScene.onResize();
        }
    }
    
    // Pause the current scene
    pause() {
        if (this.currentScene && typeof this.currentScene.pause === 'function') {
            this.currentScene.pause();
        }
    }
    
    // Resume the current scene
    resume() {
        if (this.currentScene && typeof this.currentScene.resume === 'function') {
            this.currentScene.resume();
        }
    }
    
    // Handle key press events
    handleKeyPress(event) {
        if (this.currentScene && typeof this.currentScene.handleKeyPress === 'function') {
            this.currentScene.handleKeyPress(event);
        }
    }
    
    // Handle click/touch events
    handleClick(event) {
        if (this.currentScene && typeof this.currentScene.handleClick === 'function') {
            this.currentScene.handleClick(event);
        }
    }
}

