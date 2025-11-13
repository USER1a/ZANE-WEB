class ZaneCloudBrowser {
    constructor() {
        this.currentSessionId = null;
        this.apiBaseUrl = '';
        
        this.elements = {
            launchBtn: document.getElementById('launchBtn'),
            closeBtn: document.getElementById('closeBtn'),
            urlInput: document.getElementById('browserUrl'),
            browserContainer: document.getElementById('browserContainer'),
            browserFrame: document.getElementById('browserFrame'),
            loadingSpinner: document.getElementById('loadingSpinner'),
            statusMessage: document.getElementById('statusMessage')
        };
        
        this.initializeEventListeners();
        console.log('🚀 ZANE Cloud Web initialized');
    }

    initializeEventListeners() {
        this.elements.launchBtn.addEventListener('click', () => this.launchBrowser());
        this.elements.closeBtn.addEventListener('click', () => this.closeBrowser());
        
        this.elements.urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.launchBrowser();
            }
        });
    }

    showStatus(message, type = 'info') {
        const statusEl = this.elements.statusMessage;
        statusEl.textContent = message;
        statusEl.className = 'status-message show ' + type;
    }

    hideStatus() {
        this.elements.statusMessage.className = 'status-message';
    }

    async launchBrowser() {
        try {
            this.elements.launchBtn.disabled = true;
            this.showStatus('Creating your cloud browser session...', 'info');
            
            const url = this.elements.urlInput.value.trim();
            const requestBody = {};
            
            if (url) {
                if (!url.startsWith('http://') && !url.startsWith('https://')) {
                    this.showStatus('Please enter a valid URL starting with http:// or https://', 'error');
                    this.elements.launchBtn.disabled = false;
                    return;
                }
                requestBody.url = url;
            }

            console.log('📡 Creating session...', requestBody);

            const response = await fetch(`${this.apiBaseUrl}/api/create-session`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            
            if (!data.embedUrl) {
                throw new Error('No embed URL received from server');
            }

            this.currentSessionId = data.sessionId;
            
            console.log('✅ Session created:', data.sessionId);
            console.log('📊 Analytics Event: SESSION_CREATED', {
                sessionId: data.sessionId,
                timestamp: new Date().toISOString(),
                startUrl: url || 'default'
            });

            this.showBrowser(data.embedUrl);
            this.showStatus('Cloud browser launched successfully!', 'success');
            
            setTimeout(() => this.hideStatus(), 3000);

            this.elements.launchBtn.disabled = true;
            this.elements.closeBtn.disabled = false;

        } catch (error) {
            console.error('❌ Error launching browser:', error);
            this.showStatus(`Error: ${error.message}`, 'error');
            this.elements.launchBtn.disabled = false;
        }
    }

    showBrowser(embedUrl) {
        this.elements.browserContainer.classList.remove('hidden');
        this.elements.loadingSpinner.style.display = 'block';
        this.elements.browserFrame.classList.add('hidden');
        
        this.elements.browserFrame.src = embedUrl;
        
        this.elements.browserFrame.onload = () => {
            console.log('🌐 Browser iframe loaded');
            this.elements.loadingSpinner.style.display = 'none';
            this.elements.browserFrame.classList.remove('hidden');
        };

        setTimeout(() => {
            if (this.elements.browserFrame.classList.contains('hidden')) {
                this.elements.loadingSpinner.style.display = 'none';
                this.elements.browserFrame.classList.remove('hidden');
            }
        }, 5000);
    }

    async closeBrowser() {
        try {
            this.elements.closeBtn.disabled = true;
            this.showStatus('Closing browser session...', 'info');

            if (this.currentSessionId) {
                console.log('🗑️ Destroying session:', this.currentSessionId);

                const response = await fetch(`${this.apiBaseUrl}/api/destroy-session`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        sessionId: this.currentSessionId
                    })
                });

                if (response.ok) {
                    console.log('✅ Session destroyed successfully');
                } else {
                    console.warn('⚠️ Session destroy failed, but continuing cleanup');
                }
            }

            this.elements.browserFrame.src = '';
            this.elements.browserContainer.classList.add('hidden');
            this.elements.browserFrame.classList.add('hidden');
            
            this.currentSessionId = null;
            this.elements.launchBtn.disabled = false;
            this.elements.closeBtn.disabled = true;
            
            this.showStatus('Browser session closed', 'success');
            setTimeout(() => this.hideStatus(), 2000);

        } catch (error) {
            console.error('❌ Error closing browser:', error);
            this.showStatus('Browser closed (cleanup error)', 'info');
            
            this.elements.browserFrame.src = '';
            this.elements.browserContainer.classList.add('hidden');
            this.currentSessionId = null;
            this.elements.launchBtn.disabled = false;
            this.elements.closeBtn.disabled = true;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.zaneCloud = new ZaneCloudBrowser();
});
