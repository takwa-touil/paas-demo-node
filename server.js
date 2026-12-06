const http = require("http");
const os = require("os");

const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(
    "<h1>Bonjour depuis Node.js 🚀</h1>" +
    `<p>Application Node.js ${process.version} déployée automatiquement sur <b>${os.hostname()}</b>.</p>`
  );
}).listen(port, "127.0.0.1", () => console.log(`Écoute sur le port ${port}`));
