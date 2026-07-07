const express = require('express');
const cors = require('cors');
const contactsRouter = require('./app/routes/contact.route');
const ApiError = require('./app/api-error');

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/contacts", contactsRouter);

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Wellcome to contact book application' });
});

// xử lý lỗi 404 - phải đặt sau tất cả các route khác
app.use((req, res, next) => {
    // Code ở đây sẽ chạy khi không có route nào khớp với request
    // gọi next() để chuyển sang middleware xử lý lỗi
    next(new ApiError(404, 'Resource not found'));
});

// middleware xử lý lỗi
// định nghĩa middleware xử lý lỗi đặt cuối cùng, sau các app.use() và route
app.use((err, req, res, next) => {
    // Middleware xử lý lỗi tập trung
    // Trong các đoạn code xử lý ở các route, gọi next(error)
    // sẽ chuyển đến middleware xử lý lỗi này
    return res.status(err.statusCode || 500).json({
        message: err.message || "Lỗi máy chủ nội bộ",
    });
});

module.exports = app;
