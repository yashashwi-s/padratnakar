# Gita Vatika / Banka Ji Book & Document Library

This folder preserves and indexes the devotional book and document archive from **Banka Ji's collection** in the **Gita Vatika / Bhaiji (Shri Hanuman Prasad Poddar) / Shri Radha Baba** tradition, archived read-only from the external drive (`My Passport`).

- **Original binaries (PDFs + zipped DOC/DOCX/RTF):** published as pre-release assets on [`library-originals-v1`](https://github.com/yashashwi-s/padratnakar/releases/tag/library-originals-v1) (so git history stays compact and app releases remain unaffected).
- **Full per-file provenance & SHA-256 index:** [`MANIFEST.csv`](./MANIFEST.csv) (1,757 files).
- **Converted Unicode texts:** [`text/`](./text/) (76 Markdown files) and [`ocr/`](./ocr/) (29 Markdown files).

---

## 1. Collection & Scope Overview

Every document file (`.pdf`, `.doc`, `.docx`, `.rtf`, `.txt`, `.odt`) from the four focus folders (`Banka Ji Books`, `GITA VATIKA` excluding PM-JAY, `Raslila Shriram Sharma Acharya`, `Shriram Ji Programme`) marked `KEEP`, `KEEP-MASTER`, `KEEP-ARCHIVE`, or `SUPERSEDED` in the drive audit is preserved here—including superseded drafts from `"Dont Use"` folders so no textual revision is lost.

| Category | Source Files | Source Size | Release Assets | Decision Breakdown |
|---|---:|---:|---:|---|
| Printed books, booklets & print PDFs (`.pdf`) | 213 | 9.00 GiB | 213 individual PDFs | `KEEP`: 197, `SUPERSEDED`: 16 |
| Typed writings & manuscripts (`.rtf`, `.doc`, `.docx`) | 1,544 | 429.0 MiB | 4 structured ZIPs (203.1 MiB compressed) | `KEEP`: 1538, `SUPERSEDED`: 6 |
| **Total preserved documents** | **1,757** | **9.42 GiB** | **217 verified assets (9.20 GiB uploaded)** | `KEEP`: 1,735, `SUPERSEDED`: 22 |

### Explicit Exclusions
- **Private / non-collection paths:** Zero files included from `GITA VATIKA/15.06.2021/harish chand leela/harish chand/CDROM` (medical imaging CD), `abhi goa collection`, `rati music`, `mangala`, `old pic 2`, or any `PMJAY` / `PM-JAY` folder.
- **Duplicates, junk, review, design sources:** Skipped byte-identical `DUPLICATE` copies (their kept twin is included), `JUNK`, `PRIVATE`, `EXCLUDE`, `REVIEW`, and editable DTP design files (`KEEP-SOURCE`: `.cdr`, `.pmd`, `.psd`, `.indd`, `.eps`).
- **VCD system binaries:** Excluded 9 files named `CDI_IMAG.RTF` inside `GITA VATIKA/*/CDI/` (Video CD CD-XA binary disc images starting with `RIFF...CDXAfmt`, not Rich Text documents).

---

## 2. How Files Map to GitHub Releases

All original files live on pre-release **[`library-originals-v1`](https://github.com/yashashwi-s/padratnakar/releases/tag/library-originals-v1)** (`217/217` assets size-verified against source):

- **PDFs (213 assets):** Each PDF is uploaded individually as `<short-folder-slug>__<ascii-safe-filename>.pdf`. Look up any original drive path, SHA-256 checksum, and direct download URL in [`MANIFEST.csv`](./MANIFEST.csv).
- **DOC / DOCX / RTF archives (4 ZIP assets, preserving exact drive-relative folder paths):**

| Release ZIP Asset | Files Inside | Compressed Size | ZIP SHA-256 | Link |
|---|---:|---:|---|---|
| `docs__bhaiji-charitaramrut.zip` | 187 | 3.5 MiB | `e3087da7dea8b4e6…` | [Download](https://github.com/yashashwi-s/padratnakar/releases/download/library-originals-v1/docs__bhaiji-charitaramrut.zip) |
| `docs__bhaiji-converted-files.zip` | 1,308 | 15.6 MiB | `420bb2deed1b5acc…` | [Download](https://github.com/yashashwi-s/padratnakar/releases/download/library-originals-v1/docs__bhaiji-converted-files.zip) |
| `docs__other-books-and-folders.zip` | 43 | 180.6 MiB | `80da212e4196146c…` | [Download](https://github.com/yashashwi-s/padratnakar/releases/download/library-originals-v1/docs__other-books-and-folders.zip) |
| `docs__preeti-rasavatar-superseded-docs.zip` | 6 | 3.3 MiB | `0c435b2c1df555e6…` | [Download](https://github.com/yashashwi-s/padratnakar/releases/download/library-originals-v1/docs__preeti-rasavatar-superseded-docs.zip) |

Key sub-collections inside `Banka Ji Books/Omprakashji/`:
- **Printed Hindi books (Chanakya font):** *Gita Vatika Vibhuti Tray* (both 2-part and 3-part editions), *Preeti Rasavatar Radha Baba* (Parts 1 & 2 across 2017/2019/2021 editions + superseded drafts), *Mahabhav Dinmani Baba* (Pratham & Dwitiya Khand), *Mahila Prasang* (*Parikar Malika*), *Mall Parivar ke Mukhia Radha Baba*, *Bhagwat Makrand*, *Sakhiyon ke Shyam*, *Babu Ji*, *Pujya Maa*, *Chalo Re Braj*, *Anter Vedana*, *Shiv Mahima*, *Ras Siddha Sant Bhaiji*, *Gita Vatika mein Girirajji*, *Mini Padratnakar*, *Paanch Pagdandiyan*, *Chitrakoot Dham*, *Mere Baba Ram*, *Gau Raksha Aandolan*, *Meera Charit* start pages.
- **English & bilingual devotional books / institutional profiles:** *Look Beyond the Veil* (Hanumanprasad Poddar, tr. C. L. Goswami), *How to Attain Eternal Happiness*, *Path to Divinity*, *Gopi's Love for Krishna*, *Hanuman Prasad Poddar Cancer Hospital* profile, *Goshala* trust & project documents.
- **Bhaiji's typed writings (AkrutiDevPriya RTF/DOC):** 1,308 files under `Bhaiji Converted Files/` (*Vatika Vatayan*, *Vatika Venu*, *Preeti Rasavatar I*, *Bhaiji Parichay*, *Vatika Patra Pushpa*, etc.) and 187 files under `Bhaiji Charitaramrut/`.
- **Calendars, banners, booklets & photo prints:** *Kaag Bhusundi Ramayan*, *Baba Chalisa*, *Bhaiji ke Vachan* 2015 Desk Calendar, *Bhaiji / Baba ke Vachan* banners, and high-resolution print-ready portrait/frame PDFs.

---

## 3. Text Conversions & Measured Quality Gates

### A. Chanakya-family Legacy Hindi PDFs → `library/text/` (Published)
- **Volume:** **69 PDFs**, **9,044 pages**, **2,761,298 words** (16,329,576 characters).
- **Method:** Reused the repository's Chanakya→Unicode decoder ([`scripts/corpus/convert_json.cjs`](../scripts/corpus/convert_json.cjs) + `vendor/chanakya2Unicode.cjs` + the `mac_roman`→`cp1252` inverse pipeline from [`scripts/corpus/integrate_pdf_decode.py`](../scripts/corpus/integrate_pdf_decode.py)), applied at the PyMuPDF span level so embedded English/Latin spans (`Times-Roman`, etc.) pass through untouched. Added verified glyph fixes discovered during visual inspection: `Δ` (U+0394)→`∆` (`ठ`), `ù` (0x9D)→`स्त्र`, `®` (0xA8)→prebase `िं` (`सिंह`, `अहिंसा`, `प्रिंटिंग`), `ö`→`ह्ण`, residual `Ÿ`→`श्`, `अँा`→`आँ`, space-delimited `ः`→`:`, and `Alankar` ornamental divider spans normalized to `* * *`.
- **Visual Quality Gate (3 books × 5 pages = 15 pages, 4,507 words):**
  - *Gita Vatika Vibhuti Tray Part 1* (pp. 11, 51, 151, 261, 381 — 1,465 words): **>99.8% word accuracy**, 0 unmapped glyphs.
  - *Preeti Rasavatar Radha Baba Part 1* (pp. 16, 61, 131, 221, 311 — 1,571 words): **>99.8% word accuracy**, 0 unmapped glyphs (including inline English `"Is it your Swamiji?"`).
  - *Mall Parivar ke Mukhia Radha Baba* (pp. 13, 56, 111, 176, 231 — 1,471 words): **>99.8% word accuracy**, 0 unmapped glyphs.
  - Across all 69 PDFs (16.33 million characters), only 358 residual non-Devanagari/non-ASCII characters remain (**0.0022%**).
- **Known minor font limitation:** Small chapter-heading spans typed in `AkrutiDevShridhar` (514 characters in *Preeti Rasavatar Part 1* editions, 36 characters in *Mere Baba Ram Start pages*, and 1–3 characters in 3 other PDFs) are left untransformed and explicitly noted in the header of each affected `.md` file; all body text is cleanly decoded.

### B. Searchable English PDFs → `library/text/` (Published)
- **Volume:** **7 PDFs**, **220 pages**, **42,057 words** extracted directly via PyMuPDF (including *Look Beyond the Veil*, 140 pp, 34,497 words).
- Note: `Goshala/Hospital.pdf` (13 pp) was listed as searchable in the initial audit but actually uses the legacy Kruti Dev–style `KBC_16` Hindi font; it was routed to Tesseract OCR instead of raw text extraction.

### C. Image-Only / Outlined / Other-Legacy PDFs → `library/ocr/` (Published selectively)
- **Volume:** **29 PDFs**, **177 pages**, **10,053 words** OCR'd with Tesseract 300 DPI (`-l hin+san --psm 3` for Hindi works to prevent Latin hallucinations; `-l hin+san+eng` / `eng+hin` for bilingual/English documents).
- **Visual Spot-Check (3 pages):**
  - *Kaag Bhusundi Ramayan* p. 3: **30/33 words (~91%)** exact, fully readable.
  - *Baba Chalisa* p. 3: **29/30 words (~97%)** exact (all verses exact; footer digit `३` read as `२`).
  - *Bhaiji ke Vachan Calendar (January)* p. 2: **36/38 words (~95%)** exact (boxed date and full quote exact; stylized calligraphic signature line garbled, as expected).
- **Skipped / Originals-Only:** 3 low-density/diagram/sticker PDFs (`CD Sticker2`, `VANSH VRIKSHA`, 1-page cover `How to Attain Eternal Happiness.pdf`) were skipped from `library/ocr/`, and the remaining **105 pure photograph/framed-portrait/book-cover PDFs** are published as originals only on [`library-originals-v1`](https://github.com/yashashwi-s/padratnakar/releases/tag/library-originals-v1).

### D. AkrutiDevPriya RTF/DOC Files (Originals Only)
- All **1,544 DOC/DOCX/RTF files**—including Bhaiji's 1,308 writings in `Bhaiji Converted Files/` and 187 files in `Bhaiji Charitaramrut/` typed in **AkrutiDevPriya** (~5.4 million characters)—are archived untouched in the 4 release ZIPs and **not** converted yet, per plan.

---

## 4. What Remains
1. **AkrutiDevPriya → Unicode converter:** Build and visually validate a mapping table for Bhaiji's 1,381+ RTF/DOC writings, followed by native Hindi proofreading.
2. **AkrutiDevShridhar headings:** Decode the ~550 characters of `AkrutiDevShridhar` headings in *Preeti Rasavatar Part 1* and *Mere Baba Ram* start pages.
3. **Edition selection & editorial proofreading:** Confirm canonical final editions (e.g., *Preeti Rasavatar* 28-06-21 vs. earlier drafts; *Gita Vatika Vibhuti Tray* 2-part vs. 3-part) and proofread automated OCR outputs in `library/ocr/`.
