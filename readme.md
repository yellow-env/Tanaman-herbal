# Scrape Tanaman Herbal 

Scraper sederhana berbasis Node.js untuk mengambil data tanaman herbal dari halaman Halodoc dan menyimpannya ke dalam format JSON terstruktur.

Base:  <a href="https://www.halodoc.com/kesehatan/tanaman-herbal?srsltid=AfmBOopkqD9lmRgqDXR4FDBc-of0AjN74ObmFbbsW55aP_QLUMvWosjd">> Halodoc <</a>

## Fitur

* Scraping data otomatis dari Halodoc
* Mengambil nama tanaman herbal
* Mengambil manfaat tanaman herbal
* Output JSON rapi dan mudah digunakan
* Struktur response API-style
* Mudah dikembangkan ulang

## Output Format

```json
{
  "status": "success",
  "timestamp": 1710000000000,
  "data": [
    {
      "name": "Jahe",
      "benefits": "Membantu meredakan mual dan masuk angin",
      "description": ""
    }
  ]
}
```

## Installasi

Pastikan sudah menginstall Node.js versi terbaru.

```bash
git clone https://github.com/yellow-env/Tanaman-herbal.git
cd Tanaman-herbal
npm install
```

## Dependencies

Package yang digunakan:

```bash
npm install axios cheerio chalk
```

## Menjalankan Script

```bash
node index.js
```

## Hasil Output

Setelah script dijalankan, file berikut akan dibuat:

```bash
result.json
```

## Struktur Project

```bash
Tanaman-herbal/
├── index.js
├── package.json
├── package-lock.json
├── result.json
└── README.md
```

## Cara Kerja

Script akan:

1. Mengakses halaman tanaman herbal Halodoc
2. Membaca struktur HTML halaman
3. Mengambil setiap nama tanaman herbal
4. Mengambil paragraf manfaat terkait
5. Menyimpan seluruh data ke file JSON

## Teknologi

* Node.js
* Axios
* Cheerio
* Chalk

## Catatan

* Struktur website sumber bisa berubah sewaktu-waktu.
* Jika selector berubah, scraper perlu diperbarui.
* Gunakan untuk pembelajaran dan riset.

## Author

**yellowhoshino**
GitHub: https://github.com/yellow-env

## License

MIT License
