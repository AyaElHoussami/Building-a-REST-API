const express = require('express');
const app = express();
const PORT = 8080;

app.use(express.json() )

const tshirts = {};

app.get('/tshirt/:id', (req, res) => {
    const { id } = req.params;

    if(!tshirts[id]) {
        return res.status(404).send({message: 'T-shirt not found'});
    }

    res.status(200).send(tshirts[id]);
});

app.post('/tshirt/:id', (req, res) => {
    const { id } = req.params; 
    const { logo, size } = req.body;

    if (!logo || !size) {
        return res.status(400).send({message: 'We need a logo and a size!'});
    }

    tshirts[id] = { logo, size };

    res.status(201).send(tshirts[id]);
});

    app.put('/tshirt/:id', (req, res) => {
        const { id } = req.params;
        const { logo, size } = req.body

        if (!tshirts[id]) {
            return res.status(404).send({message: 'T-Shirt not found'});
        }

        if (!logo || !size) {
            return res.status(400).send({ message: 'Bedna logo w size!!!'});
        }

        tshirts[id] = {logo, size};
        res.send(tshirts[id]);
    });

    app.patch('/tshirt/:id', (req, res) => {
        const { id } = req.params
        const { logo, size } = req.body;

        if (!tshirts[id]) {
            return res.status(404).send({message: 'T-Shirt not found'});
        }

        //struggling to undestand the order of the data being saved in these 2 lines
        if (logo) tshirts[id].logo = logo;
        if (size) tshirts[id].size = size;

        res.send(tshirts[id]);
    });

    app.delete('/tshirt/:id', (req, res) => {
        const { id } = req.params;

        if (!tshirts[id]) {
            return res.status(404).send({message: 'T-Shirt not found'});
        }

        delete tshirts[id];
        res.status(204).send();
    });

app.listen(
    PORT, 
    () => console.log(`Wakey wakey, you're on http://localhost:${PORT} :)`)
)