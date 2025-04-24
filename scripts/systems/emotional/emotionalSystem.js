// System to track and visualize emotional state
import { EmotionalConstellation } from './components/EmotionalConstellation.js';
import { MoodMandala } from './components/MoodMandala.js';
import { SpectrumOfSerenity } from './components/SpectrumOfSerenity.js';
import { SomaticMap } from './components/SomaticMap.js';

export function setupEmotionalSystem(stateManager) {
    // Initialize components
    const components = {
        constellation: new EmotionalConstellation(stateManager),
        mandala: new MoodMandala(stateManager),
        spectrum: new SpectrumOfSerenity(stateManager),
        somaticMap: new SomaticMap(stateManager)
    };
    
    // Subscribe to emotional state changes
    stateManager.subscribe('emotionalState', (emotionalState) => {
        // Update all visualization components
        Object.values(components).forEach(component => {
            if (component.update) {
                component.update(emotionalState);
            }
        });
    });
    
    // Subscribe to physical state changes
    stateManager.subscribe('physicalState', (physicalState) => {
        // Update somatic map
        components.somaticMap.update(physicalState);
    });
    
    return components;
}

