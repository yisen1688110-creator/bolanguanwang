/**
 * 文件上传服务器
 * 支持上传大视频文件（无大小限制）
 * 端口：3001
 */

const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

// 启用 CORS（允许前端跨域请求）
app.use(cors());

// 确保上传目录存在
const uploadDir = path.join(__dirname, 'public', 'videos');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 配置 multer 存储
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // 统一命名为 professor.mp4（覆盖旧文件）
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, 'professor' + ext);
  }
});

// 配置上传（无文件大小限制）
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    // 只允许视频文件
    const allowedTypes = ['.mp4', '.webm', '.mov', '.avi', '.mkv'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('只支持视频文件格式: ' + allowedTypes.join(', ')));
    }
  }
});

// 上传视频接口
app.post('/upload/video', upload.single('video'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: '没有上传文件' });
  }
  
  console.log('✅ 视频上传成功:', req.file.filename, '大小:', (req.file.size / 1024 / 1024).toFixed(2) + ' MB');
  
  res.json({
    success: true,
    message: '视频上传成功',
    filename: req.file.filename,
    size: req.file.size,
    path: '/videos/' + req.file.filename
  });
});

// 检查视频是否存在
app.get('/check/video', (req, res) => {
  const videoPath = path.join(uploadDir, 'professor.mp4');
  const exists = fs.existsSync(videoPath);
  
  if (exists) {
    const stats = fs.statSync(videoPath);
    res.json({
      exists: true,
      size: stats.size,
      sizeText: (stats.size / 1024 / 1024).toFixed(2) + ' MB'
    });
  } else {
    res.json({ exists: false });
  }
});

// 删除视频
app.delete('/delete/video', (req, res) => {
  const videoPath = path.join(uploadDir, 'professor.mp4');
  
  if (fs.existsSync(videoPath)) {
    fs.unlinkSync(videoPath);
    console.log('🗑️ 视频已删除');
    res.json({ success: true, message: '视频已删除' });
  } else {
    res.json({ success: false, message: '视频文件不存在' });
  }
});

// 错误处理
app.use((err, req, res, next) => {
  console.error('❌ 错误:', err.message);
  res.status(500).json({ success: false, message: err.message });
});

app.listen(PORT, () => {
  console.log('');
  console.log('🚀 文件上传服务器已启动');
  console.log(`📁 上传目录: ${uploadDir}`);
  console.log(`🌐 服务地址: http://localhost:${PORT}`);
  console.log('');
  console.log('可用接口:');
  console.log('  POST   /upload/video  - 上传视频');
  console.log('  GET    /check/video   - 检查视频是否存在');
  console.log('  DELETE /delete/video  - 删除视频');
  console.log('');
});
