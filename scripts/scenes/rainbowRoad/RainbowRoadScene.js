// Scene representing the main Rainbow Road journey
import { RainbowRoad } from '../../systems/journey/components/RainbowRoad.js';
import { JourneyMap } from '../../systems/journey/components/JourneyMap.js';
import { MoodMandala } from '../../systems/emotional/components/MoodMandala.js';
import { SomaticMap } from '../../systems/emotional/components/SomaticMap.js';
import { BreathingBridge } from '../../systems/interaction/components/BreathingBridge.js';

export default class RainbowRoadScene {
    constructor(stateManager, sceneManager) {
        this.stateManager = stateManager;
        this.sceneManager = sceneManager;
        this.element = null;
        this.components = {};
    }

    // Initialize the scene
    async init(container) {
        this.element = container;
        this.element.innerHTML = `
            <div class="rainbow-road-scene">
                <div class="journey-visuals">
                    <div id="rainbow-road-container"></div>
                    <div id="journey-map-container"></div>
                </div>
                <div class="emotional-display">
                    <div id="mood-mandala-container"></div>
                    <div id="somatic-map-container"></div>
                </div>
                <div class="interaction-area">
                    <div id="breathing-bridge-container"></div>
                    <!-- Other interaction components can be added here -->
                </div>
            </div>
        `;

        // Initialize Journey components
        this.components.rainbowRoad = new RainbowRoad(this.stateManager);
        this.components.rainbowRoad.init(this.element.querySelector('#rainbow-road-container'));

        this.components.journeyMap = new JourneyMap(this.stateManager);
        this.components.journeyMap.init(this.element.querySelector('#journey-map-container'));

        // Initialize Emotional components
        this.components.moodMandala = new MoodMandala(this.stateManager);
        this.components.moodMandala.init(this.element.querySelector('#mood-mandala-container'));

        this.components.somaticMap = new SomaticMap(this.stateManager);
        this.components.somaticMap.init(this.element.querySelector('#somatic-map-container'));

        // Initialize Interaction components (example)
        this.components.breathingBridge = new BreathingBridge(this.stateManager);
        this.components.breathingBridge.init(this.element.querySelector('#breathing-bridge-container'));

        // Subscribe components to state changes if needed (some might do this internally)
        this.stateManager.subscribe('progress', (progress) => {
            this.components.rainbowRoad.updateProgress(progress);
            this.components.journeyMap.updateProgress(progress);
        });
        this.stateManager.subscribe('environment', (environment) => {
             this.components.rainbowRoad.updateEnvironment(environment);
        });
         this.stateManager.subscribe('emotionalState', (emotionalState) => {
             this.components.moodMandala.update(emotionalState);
             this.components.rainbowRoad.updateEnvironment(this.stateManager.environment); // Update road based on anxiety
         });
          this.stateManager.subscribe('physicalState', (physicalState) => {
              this.components.somaticMap.update(physicalState);
              this.components.breathingBridge.update(physicalState);
          });

        // Initial update of components based on current state
        this.components.rainbowRoad.updateProgress(this.stateManager.player.progress);
        this.components.journeyMap.updateProgress(this.stateManager.player.progress);
        this.components.moodMandala.update(this.stateManager.player.emotionalState);
        this.components.somaticMap.update(this.stateManager.player.physicalState);
        this.components.rainbowRoad.updateEnvironment(this.stateManager.environment);
        this.components.breathingBridge.update(this.stateManager.player.physicalState);

        // Set current location
        this.stateManager.updateEnvironment('currentLocation', 'rainbowRoad');
    }

    // Called when entering the scene
    async enter() {
        // Fade in the scene
        this.element.style.opacity = 0;
        this.element.style.transition = 'opacity 0.5s ease-in-out';
        setTimeout(() => {
            this.element.style.opacity = 1;
        }, 10);
    }

    // Called when exiting the scene
    async exit() {
        // Fade out the scene
        this.element.style.opacity = 0;
        // Cleanup listeners or animations if necessary
        return new Promise(resolve => setTimeout(resolve, 500));
    }

    // Handle window resize
    onResize() {
        // Adjust layout or component sizes if needed
        console.log('Rainbow Road Scene resized');
    }

     // Handle key press events
    handleKeyPress(event) {
        // Scene specific key handling
    }

    // Handle click/touch events
    handleClick(event) {
         // Scene specific click handling
         // Example: Check if click is on a specific part of the road
    }
}
