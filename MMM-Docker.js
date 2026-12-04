/* MagicMirror Module: MMM-Docker
 * Basic version with icons for container status
 */

Module.register("MMM-Docker", {
    defaults: {
        updateInterval: 30 * 1000,   // 30 seconds
        iconRunning: "icons/tick.png",
        iconStopped: "icons/stop.png",
        showStatusText: true
    },

    start() {
        this.containers = [];
        this.getData();
        setInterval(() => this.getData(), this.config.updateInterval);
    },

    getData() {
        this.sendSocketNotification("DOCKER_REQUEST");
    },

    socketNotificationReceived(notification, payload) {
        if (notification === "DOCKER_RESPONSE") {
            this.containers = payload;
            this.updateDom();
        }
    },

    getDom() {
        const wrapper = document.createElement("div");

        if (!this.containers || this.containers.length === 0) {
            wrapper.innerHTML = "No Docker data";
            return wrapper;
        }

        this.containers.forEach(container => {
            const row = document.createElement("div");
            row.className = "docker-row";

            const icon = document.createElement("img");
            icon.className = "docker-icon";

            if (container.State === "running") {
                icon.src = this.file(this.config.iconRunning);
            } else {
                icon.src = this.file(this.config.iconStopped);
            }

            const label = document.createElement("span");
            label.className = "docker-label";
            label.innerHTML = container.Names || container.Name;

            row.appendChild(icon);

            if (this.config.showStatusText) {
                const status = document.createElement("span");
                status.className = "docker-status";
                status.innerHTML = ` (${container.State})`;
                row.appendChild(status);
            }

            row.appendChild(label);
            wrapper.appendChild(row);
        });

        return wrapper;
    }
});