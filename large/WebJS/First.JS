// caller.js
const { exec } = require("child_process");

setInterval(() => {
    exec("python3 ドゥームXD.py", (error, stdout, stderr) => {
        if (error) return;
        if (stderr) return;
    });
}, 3000); // 3 seconds
