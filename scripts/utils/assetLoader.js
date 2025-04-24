// Utility for preloading assets
export async function loadAssets() {
    console.log('Loading assets...');
    
    try {
        // This would normally load images, sounds, etc.
        // For now we'll just simulate loading time
        await new Promise(resolve => setTimeout(resolve, 500));
        
        console.log('Assets loaded successfully');
        return true;
    } catch (error) {
        console.error('Failed to load assets:', error);
        return false;
    }
}

export function createSVGElement(svgString) {
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svgString, 'image/svg+xml');
    return svgDoc.documentElement;
}

