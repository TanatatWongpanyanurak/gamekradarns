const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://localhost:27017/mydb')
  .then(() => console.log('MongoDB connected'))
  .catch(console.error);

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone : Number,
});
const User = mongoose.model('User', userSchema);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/save', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.send(`
      <!DOCTYPE html>
      <html lang="th">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>บันทึกสำเร็จ</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      </head>
      <body>
        <div class="container mt-5">
          <div class="alert alert-success text-center" role="alert">
            <h1>บันทึกสำเร็จ!</h1>
          </div>
          <div class="card mx-auto" style="max-width: 400px;">
            <div class="card-body">
              <h5 class="card-title">ข้อมูลที่บันทึก</h5>
              <p><strong>ชื่อจริง:</strong> ${user.name}</p>
              <p><strong>อีเมล:</strong> ${user.email}</p>
              <p><strong>เบอร์โทร:</strong> ${user.phone}</p>
              <a href="/" class="btn btn-primary w-100">กลับไปหน้าแรก</a>
            </div>
          </div>
        </div>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
      </body>
      </html>
    `);
  } catch (error) {
    res.status(500).send('เกิดข้อผิดพลาด');
  }
});


app.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});
