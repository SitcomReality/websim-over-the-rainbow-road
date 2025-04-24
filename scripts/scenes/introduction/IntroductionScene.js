// Introduction scene
export default class IntroductionScene {
    constructor(stateManager, sceneManager) {
        this.stateManager = stateManager;
        this.sceneManager = sceneManager;
        this.element = null;
    }
    
    // Initialize the scene
    async init(container) {
        this.element = container;
        this.element.innerHTML = `
            <div class="introduction-scene">
                <h1>Over The Rainbow Road</h1>
                <p class="intro-text">
                    A journey through grief and healing. This experience is designed to help you process
                    emotions, understand what your body is going through, and find a path to peace.
                </p>
                
                <div class="intro-guidance">
                    <p>Take your time. Breathe. There is no rush.</p>
                    <p>Each step on this journey is yours to take at your own pace.</p>
                </div>
                
                <button class="begin-button">Begin Your Journey</button>
            </div>
        `;
        
        // Add event listener for the begin button
        this.element.querySelector('.begin-button').addEventListener('click', () => {
            this.sceneManager.loadScene('rainbowRoad');
        });
    }
    
    // Called when entering the scene
    async enter() {
        // Fade in the scene
        this.element.style.opacity = 0;
        setTimeout(() => {
            this.element.style.opacity = 1;
        }, 10);
    }
    
    // Called when exiting the scene
    async exit() {
        // Fade out the scene
        this.element.style.opacity = 0;
        return new Promise(resolve => setTimeout(resolve, 500));
    }
}

