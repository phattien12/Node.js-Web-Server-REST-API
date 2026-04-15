const http = require('http');
const fs = require('fs');
const url = require('url');
const querystring = require('querystring');

function renderHTML(filePath, res) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/html; charset=UTF-8' });
            res.write('<h1>Lỗi server</h1>');
            res.end();
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
            res.write(data);
            res.end();
        }
    });
}

http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    if (parsedUrl.pathname === '/' && req.method === 'GET') {
        renderHTML('index.html', res);
    } else if (parsedUrl.pathname === '/login' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const { email, password } = querystring.parse(body);
            if (!password) {
                res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
                res.write('<p>Mật khẩu không hợp lệ</p>');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
                res.write('<p>Đăng nhập thành công</p>');
            }
            res.end();
        });
    } else if (parsedUrl.pathname === '/login' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
        res.write('<p>Phương thức GET không được hỗ trợ</p>');
        res.end();
    } else {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
        res.write('<p>Đường dẫn không hợp lệ</p>');
        res.end();
    }
}).listen(8080, () => {
    console.log('Server đang chạy tại http://localhost:8080');
});
