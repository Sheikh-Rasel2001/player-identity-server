const express = require ('express');
const app = express();
const cors = require ('cors');
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello world')
});
const players = [
    {id : 1, name : "Rohit Sharma", email : "rohit@sharma.com", position : "Cricket", age : 33},
    {id : 2, name : "C Ronaldo", email : "criss@ronaldo.com", position : "Football", age : 40}
];
app.get('/players', (req, res) => {
    res.send(players)
})
app.post ('/players', (req, res) => {
    console.log('players identity added');
    const newPlayers = req.body;
    newPlayers.id = players.length + 1;
    players.push(newPlayers);
    res.send(newPlayers)
})


app.listen(port, () => {
    console.log(`Example listening port on ${port}`)
})