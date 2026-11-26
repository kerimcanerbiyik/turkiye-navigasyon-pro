const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const VERI_DOSYASI = path.join(__dirname, 'favoriler.json');

function favorileriOku() {
    if (!fs.existsSync(VERI_DOSYASI)) return [];
    try {
        return JSON.parse(fs.readFileSync(VERI_DOSYASI, 'utf8'));
    } catch {
        return [];
    }
}

function favorileriYaz(liste) {
    fs.writeFileSync(VERI_DOSYASI, JSON.stringify(liste, null, 2));
}

app.get('/api/favoriler', (req, res) => {
    res.json(favorileriOku());
});

app.post('/api/favoriler', (req, res) => {
    const liste = favorileriOku();
    const yeni = { id: Date.now(), ...req.body };
    liste.push(yeni);
    favorileriYaz(liste);
    res.json(yeni);
});

app.delete('/api/favoriler/:id', (req, res) => {
    let liste = favorileriOku();
    liste = liste.filter(x => x.id != req.params.id);
    favorileriYaz(liste);
    res.json({ mesaj: 'Silindi' });
});

app.listen(PORT, () => {
    console.log(`Turkiye Pro Navigasyon Calisiyor: http://localhost:${PORT}`);
});
