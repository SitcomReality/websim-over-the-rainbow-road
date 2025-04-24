// System to manage various interaction mechanics
import { BreathingBridge } from './components/BreathingBridge.js';
import { NaturesEmbrace } from './components/NaturesEmbrace.js';
import { SkyLantern } from './components/SkyLantern.js';
import { HeartbeatResonance } from './components/HeartbeatResonance.js';
import { LettingGoRiver } from './components/LettingGoRiver.js';
import { MemoryWeaving } from './components/MemoryWeaving.js';
import { HummingHarmonies } from './components/HummingHarmonies.js';
import { SoundscapeShaping } from './components/SoundscapeShaping.js';

export function setupInteractionSystem(stateManager) {
    // Initialize components
    const components = {
        breathingBridge: new BreathingBridge(stateManager),
        naturesEmbrace: new NaturesEmbrace(stateManager),
        skyLantern: new SkyLantern(stateManager),
        heartbeatResonance: new HeartbeatResonance(stateManager),
        lettingGoRiver: new LettingGoRiver(stateManager),
        memoryWeaving: new MemoryWeaving(stateManager),
        hummingHarmonies: new HummingHarmonies(stateManager),
        soundscapeShaping: new SoundscapeShaping(stateManager)
    };
    
    // Subscribe to physical state changes
    stateManager.subscribe('physicalState', (physicalState) => {
        // Update physical interaction components
        components.heartbeatResonance.update(physicalState);
        components.breathingBridge.update(physicalState);
    });
    
    // Subscribe to emotional state changes
    stateManager.subscribe('emotionalState', (emotionalState) => {
        // Some interactions may be affected by emotional state
        Object.values(components).forEach(component => {
            if (component.updateEmotionalState) {
                component.updateEmotionalState(emotionalState);
            }
        });
    });
    
    return components;
}

