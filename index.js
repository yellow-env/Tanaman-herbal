/*
 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Scrape Tanaman Herbal - Halodoc | By @yellowhoshino
 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   Base URL   :
   https://www.halodoc.com/kesehatan/tanaman-herbal?srsltid=AfmBOopkqD9lmRgqDXR4FDBc-of0AjN74ObmFbbsW55aP_QLUMvWosjd

   Source Code:
   https://github.com/yellow-env/Tanaman-herbal

   Author     :
   @yellowhoshino

   GitHub     :
   https://github.com/yellow-env
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*/

const axios = require("axios");
const cheerio = require("cheerio");
const fs = require("fs");
const chalk = require("chalk");

async function scrapeTanamanHerbal() {
  try {
    const url = "https://www.halodoc.com/kesehatan/tanaman-herbal";

    console.log(
      chalk.green("[") +
        chalk.yellow("*") +
        chalk.green("]") +
        chalk.white(" Mengambil data dari Halodoc..."),
    );

    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    const $ = cheerio.load(data);
    const herbalData = [];
    let inSection = false;

    $("h2, h3").each((i, el) => {
      const text = $(el).text().trim();

      if (
        text.includes("Jenis Tanaman Herbal") ||
        text.includes("tanaman herbal")
      ) {
        inSection = true;
        return;
      }

      if (inSection && $(el).is("h3") && /^\d+\./.test(text)) {
        const name = text.replace(/^\d+\.\s*/, "").trim();
        let benefits = "";
        let nextEl = $(el).next();

        while (nextEl.length && !nextEl.is("h3")) {
          if (nextEl.is("p")) {
            benefits += nextEl.text().trim() + " ";
          }
          nextEl = nextEl.next();
        }

        herbalData.push({
          name,
          benefits: benefits.trim() || "Manfaat belum terdeteksi",
          description: "",
        });
      }
    });

    const result = {
      status: "success",
      timestamp: Date.now(),
      data: herbalData,
    };

    fs.writeFileSync("result.json", JSON.stringify(result, null, 2), "utf8");

    console.log(
      chalk.green(
        "[+] Berhasil mengambil data dari Halodoc, data disimpan di result.json",
      ),
    );
  } catch (error) {
    const result = {
      status: "error",
      timestamp: Date.now(),
      message: error.message,
      data: [],
    };

    fs.writeFileSync("result.json", JSON.stringify(result, null, 2), "utf8");

    console.error(chalk.red("[-] Gagal mengambil data: "), error.message);
  }
}

scrapeTanamanHerbal();
