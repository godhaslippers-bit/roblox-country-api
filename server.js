const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

const API_KEY = "YOUR_IPGEOLOCATION_API_KEY"; // get one from ipgeolocation.io (free)

app.get('/country', async (req, res) => {
    try {
        const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
        const geo = await axios.get(`https://api.ipgeolocation.io/ipgeo?apiKey=${API_KEY}&ip=${ip}`);
        res.json({ country_code: geo.data.country_code2 });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to get country" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));