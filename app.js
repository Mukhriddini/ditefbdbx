const express = require('express')
const QRCode = require('qrcode')
const path = require('path')

const app = express()
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
  res.render('index', { qrcode: null, error: null, data: '', dark: '#000000', light: '#ffffff' })
})

app.post('/generate', async (req, res) => {
  const data = typeof req.body.data === 'string' ? req.body.data.trim() : ''
  const dark = req.body.dark || '#000000'
  const light = req.body.light || '#ffffff'
  if (!data) {
    return res.render('index', { qrcode: null, error: 'Введите непустую строку', data, dark, light })
  }
  try {
    const url = await QRCode.toDataURL(data, { color: { dark, light } })
    res.render('index', { qrcode: url, error: null, data, dark, light })
  } catch (e) {
    res.render('index', { qrcode: null, error: 'Ошибка генерации QR-кода', data, dark, light })
  }
})

const port = 3000
app.listen(port, () => {
  console.log(`Сервер запущен: http://localhost:${port}`)
})
