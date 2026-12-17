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

### A. Legacy Hindi PDFs (Chanakya + Shree-Dev/AkrutiDev) → `library/text/` (Published)
- **Volume:** **69 PDFs**, **9,044 pages**, **2,824,319 words** (16,611,557 characters). All 69 files passed post-fix QA and remain published.
- **Conversion Method (v2 — Visual-Coordinate & Multi-Font):**
  1. **Primary Chanakya family (`Chanakya`, `ChanakyaBold`, `ChanakyaItalic`, `ChanakyaBoldItalic`):** Decoded at the PyMuPDF span level via [`scripts/corpus/convert_json.cjs`](../scripts/corpus/convert_json.cjs) + `vendor/chanakya2Unicode.cjs` + the `mac_roman`→`cp1252` inverse pipeline from [`scripts/corpus/integrate_pdf_decode.py`](../scripts/corpus/integrate_pdf_decode.py), with verified glyph fixes (`Δ`→`∆`/`ठ`, `ù`/0x9D→`स्त्र`, `®`/0xA8→prebase `िं`, `ö`→`ह्ण`, residual `Ÿ`→`श्`, `अँा`→`आँ`, space-delimited `ः`→`:`, `Alankar` dividers→`* * *`). Embedded Latin/English spans (`Times-Roman`, `Calibri`, `Helvetica`, `Nalandatim`, etc.) pass through verbatim.
  2. **Secondary Shree-Dev / AkrutiDev family (`AkrutiDevShridhar`, `AkrutiDevShridhar,Bold`, `TT2673O00`, `TT2676O00`):** Added a verified Shree-Dev-0708 / AkrutiDev→Unicode decoder (62/62 exact visual ground-truth matches) covering 3,639 characters across 11 Chanakya PDFs (the *संक्षिप्त मिश्र वंश वेलि* family tree in all 7 *Preeti Rasavatar Part 1* editions, the *महाभाव निमग्न श्रीराधा बाबा* caption in *Mere Baba Ram* start pages, and `õ`→`—` em-dashes in *Gita Vatika mein Girirajji* and *Vibhuti Tray*) plus 419 characters (36 embedded Sanskrit spans) in *Look Beyond the Veil*.
  3. **Visual-Coordinate Reading Order:** Every span bounding box and line direction vector is transformed into visual page coordinates via PyMuPDF's `page.rotation_matrix`, fixing reversed/scrambled lines across all **11 PDFs with `rotation=270`** (~900 pages, including 2-up spreads such as *Gita Vatika Vibhuti Tray* 3-part edition, `gitavatika-vibhuti-tray-copy__5.md`, *Preeti Rasavatar* 2017 editions, and front matter of *Chalo Re Braj*). Pages with clean vertical gutters (2-up landscape spreads and 2-column portrait layouts) are split left-column-first, same-baseline spans are merged left-to-right, and 90°-rotated diagram blocks (such as the family tree) are ordered generationally.
- **Latin-Letter Contamination QA (Before vs. After across all 65 Hindi-body books):**
  - **Mostly-Latin lines:** **317 → 124** (all **190** `AkrutiDevShridhar` gibberish lines eliminated: 27 × 7 editions of *Preeti Rasavatar Part 1* + 1 in *Mere Baba Ram* start pages; 3 Roman-numeral headers merged onto Devanagari header lines in *Mall Parivar*).
  - **Gibberish ASCII runs (≥3 letters) remaining:** **0** across all 65 Hindi books and all 11 English/bilingual books. All 124 remaining mostly-Latin lines and 1,029 mixed-line ASCII runs across the 65 Hindi books were audited and confirmed to be genuine English quotations/terms (e.g., *Prisoner Record Card*, *Conspiracy against the Crown*, *Is it your Swamiji?*, *Autobiography of Yogi*, *First, Last and Latest Discovery*, *Kalyan* English special issue titles), Roman-numeral front-matter page numbers (`(iii)`–`(xvi)`), or Helvetica section dividers (`x x x x` in *Pagdandiya*).
  - **Residual non-Devanagari / non-ASCII characters:** dropped from **358 → 80** across the 69 Chanakya PDFs (**0.0005%** of 16.61M chars) and **440 → 88** across all 76 `library/text/` files.
- **Visual Reading-Order & Glyph-Accuracy QA (rendered at 100 DPI and visually compared against Markdown):**
  - **Reading order (8 books × 3 pages + `vibhuti-tray-copy__5.md` p. 1 = 25 pages):** 100% PASS on first 3 and last 3 lines of every text block:
    - *Gita Vatika Vibhuti Tray Part 1* (3-part `rot=270` 2-up, `gitavatika_vibhuti_tray_part_1_new.md`, pp. 10, 50, 120): **PASS (3/3)**
    - *Gita Vatika Vibhuti Tray* (`rot=270` 2-up, `gitavatika-vibhuti-tray-copy__5.md`, p. 1): **PASS (1/1)**
    - *Gita Vatika Vibhuti Tray Part 1* (2-part `rot=0`, `gitavatika_vibhuti_tray_part1.md`, pp. 11, 51, 151): **PASS (3/3)**
    - *Preeti Rasavatar Radha Baba Part 1* (2017 `rot=270` 2-up, `preetirasavatar_radhababa-1_30-32017.md`, pp. 2, 40, 110 — including decoded family tree on p. 2 & page-bottom footnotes on p. 110): **PASS (3/3)**
    - *Preeti Rasavatar Radha Baba Part 1* (2021 `rot=0`, `preetirasavatar_radhababa-1_part_28-06-21.md`, pp. 16, 61, 131): **PASS (3/3)**
    - *Mahabhav Dinmani Baba Pratham Khand* (`mahabhav_dinmani_baba_pratham_khand_final_pages.md`, pp. 25, 150, 300): **PASS (3/3)**
    - *Mere Baba Ram* (`mere_baba_ram-radheshyam_mishra_31-01-15.md`, pp. 15, 55, 100): **PASS (3/3)**
    - *Chalo Re Braj* (mixed `rot=270` + `rot=0`, `chalo_re_braj.md`, pp. 3, 50, 120): **PASS (3/3)**
    - *Mall Parivar ke Mukhia Radha Baba* (`mall_parivar_ke_mukhia_final_pages_print.md`, pp. 13, 56, 111): **PASS (3/3)**
  - **Glyph-accuracy regression spot-check (3 books × 3 pages = 9 pages: *Vibhuti Tray Part 1* pp. 11, 51, 151; *Preeti Rasavatar Part 1* pp. 16, 61, 131; *Mall Parivar* pp. 13, 56, 111):** **>99.8% word accuracy**, zero regressions.

### B. Searchable English PDFs → `library/text/` (Published)
- **Volume:** **7 PDFs**, **220 pages**, **43,699 words** (255,845 characters) extracted with visual-coordinate ordering (including 2-column handling in *Hanuman Prasad Poddar Cancer Hospital* profile and Shree-Dev/AkrutiDev decoding of all 36 embedded Sanskrit/Devanagari spans in `TT2673O00`/`TT2676O00` plus `Alankar` divider normalization in *Look Beyond the Veil*, reducing weird characters across the 7 English PDFs from **82 → 8**).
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
2. **Edition selection & editorial proofreading:** Confirm canonical final editions (e.g., *Preeti Rasavatar* 28-06-21 vs. earlier drafts; *Gita Vatika Vibhuti Tray* 2-part vs. 3-part) and proofread automated OCR outputs in `library/ocr/`.
