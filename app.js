const http = require('http');
const PORT = 3000;

const days = ["Monday", "Tuesday", "Wednesday"];
const userN = "Francis";

const server = http.createServer((req, res) => {
    // handle requests

    console.log(`request starting...`);

    let route = req.url;

    if (route == '' || route == '/') {
        res.setHeader("Content-Type", "text/html");
        res.write(`<h1>Hello from ${userN}!</h1>
                    <p>HTML created via server-side code<p>
                    <a href='/about'>about me</a> |
                    <a href='/'>home</a> |
                    <a href='/cv'>cv</a> `);
        res.end();
    }

    if (route == '/about') {
        res.setHeader("Content-Type", "text/html");
        res.write(`<h1>About Me</h1>
                    <p>${userN} is an experienced human and takes pride in providing the best of humanity.<p> 
                    <a href='/about'>about me</a> |
                    <a href='/'>home</a> |
                    <a href='/cv'>cv</a>`);
        res.end();
    }

    if (route == '/cv') {
        res.setHeader("Content-Type", "text/html");
        res.write(`
            <h1>CV</h1>
            <h2>Work Experience</h2>
            <ul>
                <li>Waiter 2019-20</li>
                <li>Junior Dev 2020-22</li>
                <li>Web Dev 2022-present</li>
        </ul>
                <a href='/about'>about me</a> |
                <a href='/'>home</a> |
                <a href='/cv'>cv</a>
        `);
        res.end();
    }
});


server.listen(PORT, (err) => {
    if (err) return console.log(err);
    console.log(`Server listening on port http://localhost:${PORT}/`)
});