// Component for the Sky Lantern message mechanic
export class SkyLantern {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.canvas = null;
        this.ctx = null;
        this.isDrawing = false;
        this.messages = [];
        this.currentMessage = '';
        this.lanternColor = '#f5d76e';
    }
    
    // Initialize the sky lantern component
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'sky-lantern';
        
        // Create lantern creation area
        const lanternCreator = document.createElement('div');
        lanternCreator.className = 'lantern-creator';
        
        // Create canvas for drawing
        this.canvasContainer = document.createElement('div');
        this.canvasContainer.className = 'canvas-container';
        
        this.canvas = document.createElement('canvas');
        this.canvas.width = 300;
        this.canvas.height = 200;
        this.ctx = this.canvas.getContext('2d');
        this.ctx.fillStyle = this.lanternColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Add drawing capabilities
        this.setupCanvas();
        
        // Create message input
        const messageInput = document.createElement('textarea');
        messageInput.className = 'message-input';
        messageInput.placeholder = 'Write your message here...';
        messageInput.addEventListener('input', (e) => {
            this.currentMessage = e.target.value;
        });
        
        // Create color selector
        const colorSelector = document.createElement('div');
        colorSelector.className = 'color-selector';
        
        const colors = ['#f5d76e', '#ffcc99', '#ccccff', '#ccffcc', '#ffcccc'];
        colors.forEach(color => {
            const colorOption = document.createElement('div');
            colorOption.className = 'color-option';
            colorOption.style.backgroundColor = color;
            colorOption.addEventListener('click', () => {
                this.lanternColor = color;
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                this.ctx.fillStyle = color;
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            });
            colorSelector.appendChild(colorOption);
        });
        
        // Create release button
        const releaseButton = document.createElement('button');
        releaseButton.className = 'release-button';
        releaseButton.textContent = 'Release Lantern';
        releaseButton.addEventListener('click', () => this.releaseLantern());
        
        // Add all elements to the container
        this.canvasContainer.appendChild(this.canvas);
        lanternCreator.appendChild(this.canvasContainer);
        lanternCreator.appendChild(messageInput);
        lanternCreator.appendChild(colorSelector);
        lanternCreator.appendChild(releaseButton);
        
        // Add launched lanterns area
        this.lanternsArea = document.createElement('div');
        this.lanternsArea.className = 'launched-lanterns';
        
        this.element.appendChild(lanternCreator);
        this.element.appendChild(this.lanternsArea);
        container.appendChild(this.element);
    }
    
    // Set up canvas for drawing
    setupCanvas() {
        const getPosition = (event) => {
            const rect = this.canvas.getBoundingClientRect();
            return {
                x: event.clientX - rect.left,
                y: event.clientY - rect.top
            };
        };
        
        // Mouse events
        this.canvas.addEventListener('mousedown', (e) => {
            this.isDrawing = true;
            const pos = getPosition(e);
            this.ctx.beginPath();
            this.ctx.moveTo(pos.x, pos.y);
        });
        
        this.canvas.addEventListener('mousemove', (e) => {
            if (!this.isDrawing) return;
            const pos = getPosition(e);
            this.ctx.lineTo(pos.x, pos.y);
            this.ctx.stroke();
        });
        
        this.canvas.addEventListener('mouseup', () => {
            this.isDrawing = false;
        });
        
        this.canvas.addEventListener('mouseleave', () => {
            this.isDrawing = false;
        });
        
        // Touch events
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.isDrawing = true;
            const pos = getPosition(e.touches[0]);
            this.ctx.beginPath();
            this.ctx.moveTo(pos.x, pos.y);
        });
        
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (!this.isDrawing) return;
            const pos = getPosition(e.touches[0]);
            this.ctx.lineTo(pos.x, pos.y);
            this.ctx.stroke();
        });
        
        this.canvas.addEventListener('touchend', () => {
            this.isDrawing = false;
        });
        
        // Set up drawing style
        this.ctx.lineWidth = 3;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.strokeStyle = '#333333';
    }
    
    // Release the lantern
    releaseLantern() {
        // Create a copy of the canvas as an image
        const lanternImage = document.createElement('img');
        lanternImage.src = this.canvas.toDataURL();
        
        // Create lantern element
        const lantern = document.createElement('div');
        lantern.className = 'lantern';
        lantern.style.backgroundColor = this.lanternColor;
        
        // Add the message
        const messageDiv = document.createElement('div');
        messageDiv.className = 'lantern-message';
        messageDiv.textContent = this.currentMessage || '...';
        
        // Add to launched lanterns
        lantern.appendChild(lanternImage);
        lantern.appendChild(messageDiv);
        this.lanternsArea.appendChild(lantern);
        
        // Animate the lantern rising
        setTimeout(() => {
            lantern.classList.add('rising');
            
            // Remove after animation
            setTimeout(() => {
                this.lanternsArea.removeChild(lantern);
                
                // If this is the "Shared Skies" feature, we would add code here
                // to upload the lantern to a shared database
            }, 5000);
        }, 100);
        
        // Reset the canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = this.lanternColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Reset the message
        this.currentMessage = '';
        const messageInput = this.element.querySelector('.message-input');
        if (messageInput) messageInput.value = '';
        
        // Update emotional state - increase acceptance and peace
        this.stateManager.updateEmotionalState('acceptance', 
            Math.min(1, this.stateManager.player.emotionalState.acceptance + 0.1));
        
        // Add to completed activities
        this.stateManager.updateProgress('completedActivities', 'skyLantern');
    }
}