const express = require('express');
const app = express();

const db = require('./models');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ... kode Anda sebelumnya ...
const PORT = 5432; // atau process.env.APP_PORT dari .env

// HAPUS app.listen(PORT, ...) yang ini

db.sequelize.sync()
    .then((result) => {
        // PINDAHKAN ke sini
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        })
    })
    .catch((err) => {
        console.log(err);
    });

// ... sisa kode route Anda ...
    app.post('/komik', async (req, res) => {
        const data = req.body;
        try {
            const komik = await db.Komik.create(data);
            res.send(komik);
        } catch (error) {
            // Pindahkan baris ini ke DALAM blok catch
            // Juga, sebaiknya kirim status error, misal 500 (Internal Server Error)
            res.status(500).send({message: error.message});
        }
        // HAPUS baris 'res.send({message: error.message});' dari sini
    });

      app.get('/komik', async (req, res) => {
        try {
            const komiks = await db.Komik.findAll();
            res.send(komiks);
        } catch (error) {
            res.send({message: error.message});
        }
    });

     app.put('/komik/:id', async (req, res) => {
        const id = req.params.id;
        const data = req.body; 
        try {
            const komik = await db.Komik.findByPk(id);
            if (!komik) {
                return res.status(404).send({message: 'Komik not found'});
            }
            await komik.update(data);
            res.send({message: "Komik berhasil di update", komik});
        } 
        catch (error) {
            res.send({message: error.message});
        }
    });

    app.delete('/komik/:id', async (req, res) => {
    const id = req.params.id;
    try {
        // 1. CARI DULU komiknya berdasarkan ID
        // Pastikan 'Komik' (K besar) dan 'findByPk' (P, K besar)
        const komik = await db.Komik.findByPk(id); 

        // 2. Cek apakah komiknya ada
        if (!komik) { 
            return res.status(404).send({message: 'Komik not found'});
        }

        // 3. Hapus komik yang sudah ditemukan
        await komik.destroy();
        res.send({message: 'Komik berhasil dihapus'});

    } catch (error) { // Pastikan variabelnya 'error'
        // 4. Kirim 'error.message' jika terjadi kesalahan server
        res.status(500).send({message: error.message}); 
    }
});

    
//npm init -y, npm install express, npm install express sequelize mysql2 dotenv, npm install nodemon
