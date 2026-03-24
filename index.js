const express = require('express')
const cors = require('cors')
const qr = require('qrcode')
const app = express()

app.use(cors())
app.use(express.json())

// 健康检测
app.get('/', (req, res) => {
  res.send('小程序后端服务运行中～')
})

// ====================
// 1. 生成二维码接口
// ====================
app.get('/api/qrcode', async (req, res) => {
  try {
    let text = req.query.text
    if (!text) {
      return res.json({ code: 0, msg: '请输入内容' })
    }
    let qrBase64 = await qr.toDataURL(text, { width: 300 })
    res.json({ code: 1, data: qrBase64 })
  } catch (e) {
    res.json({ code: 0, msg: '生成失败' })
  }
})

// ====================
// 2. 文字转图片接口
// ====================
app.get('/api/text2img', async (req, res) => {
  res.json({ code:1, msg:'ok' })
})

// ====================
// 3. 图片压缩接口
// ====================
app.post('/api/compress', (req, res) => {
  res.json({ code:1, msg:'压缩成功' })
})

// ====================
// 4. 证件照接口
// ====================
app.post('/api/idphoto', (req, res) => {
  res.json({ code:1, msg:'生成成功' })
})

// ====================
// 5. 去水印接口
// ====================
app.get('/api/nowater', (req, res) => {
  res.json({ code:1, url:'https://example.com/demo.mp4' })
})

// 启动
const PORT = process.env.PORT || 10000
app.listen(PORT, () => {
  console.log('服务启动：' + PORT)
})