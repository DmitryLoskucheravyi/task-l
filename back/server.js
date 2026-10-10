import express from 'express';
import cors from 'cors';


const server = express();
server.use(express.json())
server.use(cors())


const users = [
    {
        name: 'Alex',
        age: 20
    },
    {
        name: 'Kate',
        age: 22
    },
    {
        name: 'Frol',
        age: 19
    }
]

const port = 5010

server.get('/', (req, res) => {
    res.json({ message: 'hello' })
})
server.get('/users', (req, res) => {
    res.json({ users })
})

server.listen(port, () => {
    console.log(`server started on http://localhost:${port}`)
})