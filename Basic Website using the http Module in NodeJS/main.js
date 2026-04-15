const http = require('http');
const url = require('url');
const querystring = require('querystring');

http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    
    if (parsedUrl.pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
        res.write(`
            <html>
                <body>
                    <form action="/result" method="get">
                        <label for="a">Số hạng 1:</label>
                        <input type="text" id="a" name="a"><br><br>
                        <label for="b">Số hạng 2:</label>
                        <input type="text" id="Phép tính" name="b"><br><br>
                        <label for="operation">Phép tính:</label>
                        <select id="operation" name="operation">
                            <option hidden>Chọn phép tính</option>
                            <option value="+">+</option>
                            <option value="-">-</option>
                            <option value="*">*</option>
                            <option value="/">/</option>
                        </select><br><br>
                        <input type="submit" value="Tính">
                    </form>
                </body>
            </html>
        `);
        res.end();
    } else if (parsedUrl.pathname === '/result') {
        const { a, b, operation } = parsedUrl.query;
        let result;

        if (!a || !b || isNaN(a) || isNaN(b)) {
            res.writeHead(400, { 'Content-Type': 'text/html; charset=UTF-8' });
            res.write('<p>Bạn chưa chọn phép toán</p>');
        } else {
            const number1 = parseFloat(a);
            const number2 = parseFloat(b);

            switch (operation) {
                case '+':
                    result = number1 + number2;
                    break;
                case '-':
                    result = number1 - number2;
                    break;
                case '*':
                    result = number1 * number2;
                    break;
                case '/':
                    if (number2 === 0) {
                        result = 'Không được chia cho số 0';
                    } else {
                        result = number1 / number2;
                    }
                    break;
                default:
                    result = 'Bạn chưa chọn phép toán';
            }

            if(typeof result == 'number'){
                res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
                res.write(`${a} ${operation} ${b} = <b>${result}<b>`);
            }else{
                res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
                res.write(`<p>Bạn chưa chọn phép toán</p>`);
            }
            
        }
        res.end();
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=UTF-8' });
        res.write('<p>Đường dẫn không hợp lệ</p>');
        res.end();
    }
}).listen(8080, () => {
    console.log('Server is running at http://localhost:8080');
});
