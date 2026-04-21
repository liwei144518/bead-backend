const express = require('express')
const app = express()
const cors = require('cors')
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get('/', (req,res)=>{
  res.send('AI拼豆图纸后端服务运行中')
})

app.post('/api/generate', (req,res)=>{
  res.json({
    code:200,
    msg:'拼豆图纸生成成功',
    data:{url:'/bead/example.png'}
  })
})

app.listen(PORT, ()=>{
  console.log(`服务运行在端口 ${PORT}`)
})
