require('dotenv').config();

const express = require('express');
const app = express()
const port = process.env.PORT 

app.use(express.json());

app.use((req, res, next) => {
 console.log('Request Details:', req.originalUrl, req.method, new Date());
    next();
});

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
//   res.send('My Week 2 API!')
})

app.post('/user', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Missing fields!' });
    }
    res.status(200).json({ message: 'Hello ' + name + '!' });
})

app.get('/user/:id', (req, res) => {
  res.json({ message: 'User ' + req.params.id + ' profile' });
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})