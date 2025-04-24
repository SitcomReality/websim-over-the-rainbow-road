// Component for the Memory Weaving minigame
export class MemoryWeaving {
    constructor(stateManager) {
        this.stateManager = stateManager;
        this.element = null;
        this.canvas = null;
        this.ctx = null;
        this.threads = [];
        this.selectedThread = null;
        this.tapestry = {
            woven: 0, // 0-100% completed
            threads: []
        };
        
        // Thread types (representing different sensory memories)
        this.threadTypes = [
            { type: 'visual', color: '#ff5555', name: 'Visual Memories' },
            { type: 'auditory', color: '#5555ff', name: 'Sounds & Voices' },
            { type: 'tactile', color: '#55aa55', name: 'Touch & Feeling' },
            { type: 'olfactory', color: '#aa55aa', name: 'Scents & Smells' },
            { type: 'gustatory', color: '#ffaa55', name: 'Tastes & Flavors' }
        ];
    }
    
    // Initialize the memory weaving component
    init(container) {
        this.element = document.createElement('div');
        this.element.className = 'memory-weaving';
        
        // Create main interface
        const weavingInterface = document.createElement('div');
        weavingInterface.className = 'weaving-interface';
        
        // Create canvas for weaving
        this.canvasContainer = document.createElement('div');
        this.canvasContainer.className = 'canvas-container';
        
        this.canvas = document.createElement('canvas');
        this.canvas.width = 500;
        this.canvas.height = 400;
        this.ctx = this.canvas.getContext('2d');
        
        // Initialize canvas
        this.setupCanvas();
        
        // Create thread selection area
        const threadSelection = document.createElement('div');
        threadSelection.className = 'thread-selection';
        
        // Add thread types
        this.threadTypes.forEach(threadType => {
            const threadOption = document.createElement('div');
            threadOption.className = 'thread-option';
            threadOption.style.backgroundColor = threadType.color;
            threadOption.innerHTML = `
                <div class="thread-color" style="background-color: ${threadType.color}"></div>
                <div class="thread-name">${threadType.name}</div>
                <button class="collect-thread">Collect</button>
            `;
            
            threadOption.querySelector('.collect-thread').addEventListener('click', () => {
                this.openMemoryPrompt(threadType);
            });
            
            threadSelection.appendChild(threadOption);
        });
        
        // Create memory entry dialog
        this.memoryDialog = document.createElement('div');
        this.memoryDialog.className = 'memory-dialog hidden';
        this.memoryDialog.innerHTML = `
            <div class="dialog-content">
                <h3>Recall a Memory</h3>
                <p class="memory-prompt"></p>
                <textarea class="memory-input" placeholder="Describe your memory..."></textarea>
                <div class="dialog-buttons">
                    <button class="cancel-memory">Cancel</button>
                    <button class="save-memory">Save Thread</button>
                </div>
            </div>
        `;
        
        // Add event listeners for dialog
        this.memoryDialog.querySelector('.cancel-memory').addEventListener('click', () => {
            this.memoryDialog.classList.add('hidden');
        });
        
        this.memoryDialog.querySelector('.save-memory').addEventListener('click', () => {
            const memoryText = this.memoryDialog.querySelector('.memory-input').value;
            if (memoryText.trim()) {
                this.addThread(this.currentThreadType, memoryText);
                this.memoryDialog.classList.add('hidden');
                this.memoryDialog.querySelector('.memory-input').value = '';
            }
        });
        
        // Create progress display
        this.progressDisplay = document.createElement('div');
        this.progressDisplay.className = 'tapestry-progress';
        this.progressDisplay.innerHTML = `
            <div class="progress-bar">
                <div class="progress" style="width: 0%"></div>
            </div>
            <div class="progress-text">Tapestry: 0% complete</div>
        `;
        
        // Add all elements to the container
        this.canvasContainer.appendChild(this.canvas);
        weavingInterface.appendChild(this.canvasContainer);
        weavingInterface.appendChild(threadSelection);
        
        this.element.appendChild(weavingInterface);
        this.element.appendChild(this.progressDisplay);
        this.element.appendChild(this.memoryDialog);
        container.appendChild(this.element);
        
        // Initial render
        this.renderTapestry();
    }
    
    // Set up canvas interactions
    setupCanvas() {
        const getPosition = (event) => {
            const rect = this.canvas.getBoundingClientRect();
            return {
                x: event.clientX - rect.left,
                y: event.clientY - rect.top
            };
        };
        
        // Mouse events for weaving
        this.canvas.addEventListener('mousedown', (e) => {
            const pos = getPosition(e);
            this.selectThreadAt(pos);
        });
        
        this.canvas.addEventListener('mousemove', (e) => {
            if (!this.selectedThread) return;
            const pos = getPosition(e);
            this.moveSelectedThread(pos);
        });
        
        this.canvas.addEventListener('mouseup', () => {
            if (this.selectedThread) {
                this.placeThread();
                this.selectedThread = null;
            }
        });
        
        // Touch events for mobile
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const pos = getPosition(e.touches[0]);
            this.selectThreadAt(pos);
        });
        
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (!this.selectedThread) return;
            const pos = getPosition(e.touches[0]);
            this.moveSelectedThread(pos);
        });
        
        this.canvas.addEventListener('touchend', () => {
            if (this.selectedThread) {
                this.placeThread();
                this.selectedThread = null;
            }
        });
    }
    
    // Open memory prompt for a specific thread type
    openMemoryPrompt(threadType) {
        this.currentThreadType = threadType;
        
        // Set appropriate prompt based on memory type
        let prompt;
        switch (threadType.type) {
            case 'visual':
                prompt = "What did you see together? Describe a visual memory.";
                break;
            case 'auditory':
                prompt = "What sounds or conversations do you remember? A song, a laugh, or words spoken?";
                break;
            case 'tactile':
                prompt = "What did it feel like? A touch, an embrace, or a texture you associate with them?";
                break;
            case 'olfactory':
                prompt = "What scents remind you of them? Their perfume, cooking smells, or other aromas?";
                break;
            case 'gustatory':
                prompt = "What tastes do you associate with them? Favorite foods or shared meals?";
                break;
        }
        
        this.memoryDialog.querySelector('.memory-prompt').textContent = prompt;
        this.memoryDialog.classList.remove('hidden');
    }
    
    // Add a new thread to the collection
    addThread(threadType, memoryText) {
        const thread = {
            type: threadType.type,
            color: threadType.color,
            memory: memoryText,
            x: 50 + Math.random() * 400,
            y: 350,
            placed: false,
            points: []
        };
        
        this.threads.push(thread);
        this.renderTapestry();
    }
    
    // Select a thread at position
    selectThreadAt(position) {
        // Find if we clicked on an unplaced thread
        for (let i = this.threads.length - 1; i >= 0; i--) {
            const thread = this.threads[i];
            if (!thread.placed) {
                const dx = thread.x - position.x;
                const dy = thread.y - position.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 15) {
                    this.selectedThread = thread;
                    break;
                }
            }
        }
    }
    
    // Move the selected thread
    moveSelectedThread(position) {
        if (!this.selectedThread) return;
        
        this.selectedThread.x = position.x;
        this.selectedThread.y = position.y;
        
        // Add a point to the thread path if moved significantly
        const lastPoint = this.selectedThread.points[this.selectedThread.points.length - 1];
        if (!lastPoint || Math.abs(lastPoint.x - position.x) > 10 || Math.abs(lastPoint.y - position.y) > 10) {
            this.selectedThread.points.push({...position});
        }
        
        this.renderTapestry();
    }
    
    // Place the thread into the tapestry
    placeThread() {
        if (!this.selectedThread) return;
        
        this.selectedThread.placed = true;
        
        // Add to tapestry's woven threads
        this.tapestry.threads.push(this.selectedThread);
        
        // Update progress
        const totalThreadTypes = this.threadTypes.length;
        const threadTypesUsed = new Set(this.tapestry.threads.map(t => t.type)).size;
        const threadCount = this.tapestry.threads.length;
        
        // Progress is based on number of threads and types covered
        this.tapestry.woven = Math.min(100, Math.floor((threadCount * 0.6 + threadTypesUsed / totalThreadTypes * 0.4) * 100));
        
        // Update progress display
        this.progressDisplay.querySelector('.progress').style.width = `${this.tapestry.woven}%`;
        this.progressDisplay.querySelector('.progress-text').textContent = `Tapestry: ${this.tapestry.woven}% complete`;
        
        // Check if tapestry is complete
        if (this.tapestry.woven >= 100) {
            this.completeTapestry();
        }
        
        this.renderTapestry();
    }
    
    // Render the current state of the tapestry
    renderTapestry() {
        if (!this.ctx) return;
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw tapestry background
        this.ctx.fillStyle = '#e8e0d0';
        this.ctx.fillRect(50, 50, 400, 300);
        
        // Draw border
        this.ctx.strokeStyle = '#8a7e6e';
        this.ctx.lineWidth = 5;
        this.ctx.strokeRect(48, 48, 404, 304);
        
        // Draw placed threads
        this.tapestry.threads.forEach(thread => {
            this.drawThread(thread);
        });
        
        // Draw unplaced threads
        this.threads.filter(t => !t.placed).forEach(thread => {
            this.ctx.fillStyle = thread.color;
            this.ctx.beginPath();
            this.ctx.arc(thread.x, thread.y, 8, 0, Math.PI * 2);
            this.ctx.fill();
        });
        
        // Draw selected thread if any
        if (this.selectedThread) {
            this.drawThread(this.selectedThread);
            
            // Draw highlight around selected thread
            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(this.selectedThread.x, this.selectedThread.y, 10, 0, Math.PI * 2);
            this.ctx.stroke();
        }
    }
    
    // Draw a single thread
    drawThread(thread) {
        if (!thread.points.length) {
            // Just draw the thread ball
            this.ctx.fillStyle = thread.color;
            this.ctx.beginPath();
            this.ctx.arc(thread.x, thread.y, 8, 0, Math.PI * 2);
            this.ctx.fill();
            return;
        }
        
        // Draw the thread path
        this.ctx.strokeStyle = thread.color;
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        
        this.ctx.moveTo(thread.points[0].x, thread.points[0].y);
        for (let i = 1; i < thread.points.length; i++) {
            this.ctx.lineTo(thread.points[i].x, thread.points[i].y);
        }
        
        if (!thread.placed) {
            this.ctx.lineTo(thread.x, thread.y);
        }
        
        this.ctx.stroke();
        
        // Draw the thread end
        this.ctx.fillStyle = thread.color;
        this.ctx.beginPath();
        this.ctx.arc(thread.x, thread.y, 5, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    // Complete the tapestry
    completeTapestry() {
        // Visual celebration
        this.canvasContainer.classList.add('tapestry-complete');
        
        // Update emotional state - increase peace and acceptance
        this.stateManager.updateEmotionalState('peace', 
            Math.min(1, this.stateManager.player.emotionalState.peace + 0.2));
            
        this.stateManager.updateEmotionalState('acceptance', 
            Math.min(1, this.stateManager.player.emotionalState.acceptance + 0.2));
        
        // Add to completed activities
        this.stateManager.updateProgress('completedActivities', 'memoryWeaving');
    }
}