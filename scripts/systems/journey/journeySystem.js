// System to manage the player's journey through the game
import { RainbowRoad } from './components/RainbowRoad.js';
import { JourneyMap } from './components/JourneyMap.js';
import { ColorBloom } from './components/ColorBloom.js';

export function setupJourneySystem(stateManager) {
    // Initialize components
    const components = {
        rainbowRoad: new RainbowRoad(stateManager),
        journeyMap: new JourneyMap(stateManager),
        colorBloom: new ColorBloom(stateManager)
    };
    
    // Subscribe to environment changes
    stateManager.subscribe('environment', (environment) => {
        // Update environment-dependent components
        components.rainbowRoad.updateEnvironment(environment);
    });
    
    // Subscribe to progress changes
    stateManager.subscribe('progress', (progress) => {
        // Update progress visualization
        Object.values(components).forEach(component => {
            if (component.updateProgress) {
                component.updateProgress(progress);
            }
        });
    });
    
    return components;
}

