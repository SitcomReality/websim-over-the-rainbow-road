// Handles global event registration
export function registerEventListeners(stateManager, sceneManager) {
    // Window resize handler
    window.addEventListener('resize', () => {
        sceneManager.handleResize();
    });
    
    // Handle visibility changes (tab switching, etc.)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            sceneManager.pause();
        } else {
            sceneManager.resume();
        }
    });
    
    // Handle keyboard navigation
    document.addEventListener('keydown', (event) => {
        sceneManager.handleKeyPress(event);
    });
    
    // Handle touch/click events
    document.addEventListener('click', (event) => {
        sceneManager.handleClick(event);
    });
}

