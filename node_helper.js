const NodeHelper = require("node_helper");
const { exec } = require("child_process");

module.exports = NodeHelper.create({
    socketNotificationReceived(notification) {
        if (notification === "DOCKER_REQUEST") {
            this.getDockerStatus();
        }
    },

    getDockerStatus() {
        exec("docker ps -a --format '{{json .}}'", (err, stdout) => {
            if (err) {
                this.sendSocketNotification("DOCKER_RESPONSE", []);
                return;
            }

            const lines = stdout.trim().split("\n").filter(line => line.length > 0);
            const containers = lines.map(line => JSON.parse(line));

            this.sendSocketNotification("DOCKER_RESPONSE", containers);
        });
    }
});
