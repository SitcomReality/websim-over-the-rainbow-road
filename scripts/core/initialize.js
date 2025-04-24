// Initializes all core systems and components
import { loadAssets } from '../utils/assetLoader.js';
import { setupEmotionalSystem } from '../systems/emotional/emotionalSystem.js';
import { setupJourneySystem } from '../systems/journey/journeySystem.js';
import { setupInteractionSystem } from '../systems/interaction/interactionSystem.js';

export async function initializeApp(stateManager, sceneManager) {
    console.log('Initializing application...');
    
    // Register all scenes with the scene manager
    await registerScenes(sceneManager);
    
    // Load required assets
    await loadAssets();
    
    // Initialize core systems
    setupEmotionalSystem(stateManager);
    setupJourneySystem(stateManager);
    setupInteractionSystem(stateManager);
    
    console.log('Application initialized successfully');
}

async function registerScenes(sceneManager) {
    // Register all available scenes
    const sceneModules = [
        { name: 'introduction', module: await import('../scenes/introduction/IntroductionScene.js') },
        { name: 'rainbowRoad', module: await import('../scenes/rainbowRoad/RainbowRoadScene.js') },
        { name: 'garden', module: await import('../scenes/garden/GardenScene.js') },
        { name: 'river', module: await import('../scenes/river/RiverScene.js') },
        { name: 'summit', module: await import('../scenes/summit/SummitScene.js') },
        { name: 'celestialArchive', module: await import('../scenes/celestialArchive/CelestialArchiveScene.js') }
    ];
    
    sceneModules.forEach(({ name, module }) => {
        sceneManager.registerScene(name, module.default);
    });
}

