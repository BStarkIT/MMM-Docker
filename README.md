📦 MMM‑Docker A MagicMirror² module that displays real‑time Docker container status, including running state, uptime, resource usage, and restart counts. 
Designed for developers, homelab enthusiasts, and anyone running MagicMirror² on a Docker‑powered system. 
✨ Features Live container status (running, stopped, restarting) CPU & memory usage summaries Customisable refresh interval Compact or detailed display modes Supports Docker Engine API & local Docker socket Graceful error handling when Docker is unavailable 
📥 Installation Navigate to your MagicMirror modules directory: 
cd ~/MagicMirror/modules 
Clone the module: 
git clone https://github.com/BStarkIT/MMM-Docker.git 
Install dependencies: 
cd MMM-Docker.js npm install 
⚙️ Configuration Add the module to your config.js: 
{ 
    module: "MMM-Docker", 
    position: "top_left", 
    config: { 
        host: "localhost", 
        port: 2375, // Docker API port (or null for socket) 
        useSocket: true, // Use /var/run/docker.sock refresh
        Interval: 30, // Seconds between updates 
        showStats: true, // Show CPU/memory usage 
        showUptime: true, // Display container uptime 
        displayMode: "compact" // compact | detailed 
        } 
    } 

🔧 Socket vs API Socket mode (recommended): No network exposure Fast and secure Requires MagicMirror to have permission to read /var/run/docker.sock API mode: Useful for remote Docker hosts 
Requires Docker daemon to expose the REST API Example API configuration: config: { host: "192.168.1.50", port: 2375, useSocket: false } 
▶️ Usage Once configured, MMM‑Docker will automatically: Query Docker at the configured interval Display container names and statuses Highlight containers that are stopped or restarting Show resource usage if enabled No additional commands are required—MagicMirror will load the module on startup.
