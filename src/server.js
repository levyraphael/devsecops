const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

const DB_CONNECTION = "mongodb://admin:SuperSecret123!@prod-db.company.com:27017/myapp";
const STRIPE_SECRET_KEY = "sk_live_51Hqp9K2eZvKYlo2CBx03n4y5z6a7b8c9d0e1f2g3h4151";
const SENDGRID_API_KEY = "SG.nExT2-QRDzJcEV39HqCxTg.KnLm0pQrStUvWxYz1234567890aBcDeF";

app.use(express.json());

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin') {
        const token = jwt.sign({ username }, JWT_SECRET); // JWT_SECRET manquant ou faible
        res.json({ token });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

app.get('/debug', (req, res) => {
    res.json({
        dbConnection: DB_CONNECTION,
        stripeKey: STRIPE_SECRET_KEY,
        sendgridkey: SENDGRID_API_KEY,
        env: process.env
    });
});

app.listen(3008, () => console.log('Server running on port 3008'));
