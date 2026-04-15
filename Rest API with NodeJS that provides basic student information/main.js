const http = require('http');
const url = require('url');

// Dữ liệu mẫu (Danh sách sinh viên)
let students = [
    { id: 1, name: 'Nguyen Van A', age: 20, major: 'CNTT' },
    { id: 2, name: 'Le Thi B', age: 22, major: 'Kinh tế' },
    { id: 3, name: 'Tran Van C', age: 21, major: 'Kỹ thuật' }
];

// Hàm tìm sinh viên theo ID
const findStudentById = (id) => students.find(student => student.id === parseInt(id));

// Hàm gửi phản hồi JSON
const sendJSONResponse = (res, statusCode, data) => {
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=UTF-8' });
    res.end(JSON.stringify(data));
};

// Tạo server
http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;
    const id = pathname.split('/')[2]; // Lấy ID sinh viên từ URL

    // GET /students: Trả về danh sách sinh viên
    if (pathname === '/students' && method === 'GET') {
        sendJSONResponse(res, 200, students);
    
    // POST /students: Thêm sinh viên mới
    } else if (pathname === '/students' && method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const newStudent = JSON.parse(body);
            newStudent.id = students.length ? students[students.length - 1].id + 1 : 1;
            students.push(newStudent);
            sendJSONResponse(res, 201, { message: 'Thêm sinh viên thành công', student: newStudent });
        });

    // GET /students/{id}: Trả về thông tin sinh viên cụ thể
    } else if (pathname.startsWith('/students/') && method === 'GET' && id) {
        const student = findStudentById(id);
        if (student) {
            sendJSONResponse(res, 200, student);
        } else {
            sendJSONResponse(res, 404, { message: 'Không tìm thấy sinh viên' });
        }

    // PUT /students/{id}: Cập nhật thông tin sinh viên
    } else if (pathname.startsWith('/students/') && method === 'PUT' && id) {
        const studentIndex = students.findIndex(s => s.id === parseInt(id));
        if (studentIndex !== -1) {
            let body = '';
            req.on('data', chunk => {
                body += chunk.toString();
            });

            req.on('end', () => {
                const updatedStudent = JSON.parse(body);
                students[studentIndex] = { ...students[studentIndex], ...updatedStudent };
                sendJSONResponse(res, 200, { message: 'Cập nhật sinh viên thành công', student: students[studentIndex] });
            });
        } else {
            sendJSONResponse(res, 404, { message: 'Không tìm thấy sinh viên' });
        }

    // DELETE /students/{id}: Xóa sinh viên
    } else if (pathname.startsWith('/students/') && method === 'DELETE' && id) {
        const studentIndex = students.findIndex(s => s.id === parseInt(id));
        if (studentIndex !== -1) {
            const deletedStudent = students.splice(studentIndex, 1);
            sendJSONResponse(res, 200, { message: 'Xóa sinh viên thành công', student: deletedStudent[0] });
        } else {
            sendJSONResponse(res, 404, { message: 'Không tìm thấy sinh viên' });
        }

    // Xử lý các endpoint khác (Lỗi 404)
    } else {
        sendJSONResponse(res, 404, { message: 'Không tìm thấy đường dẫn' });
    }
}).listen(8080, () => {
    console.log('Server đang chạy tại http://localhost:8080');
});
