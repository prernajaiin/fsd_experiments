const http = require('http');

// Create HTTP server
const server = http.createServer((req, res) => {

    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(`
        <h1>Welcome to Node.js HTTP Server</h1>
        <p>This is Experiment 3.</p>
        <p>Server is running successfully!</p>
    `);
});

// Start server
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});