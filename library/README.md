# Gita Vatika / Banka Ji Book & Document Library

This folder preserves and indexes the devotional book and document archive from **Banka Ji's collection** in the **Gita Vatika / Bhaiji (Shri Hanuman Prasad Poddar) / Shri Radha Baba** tradition, archived read-only from the external drive (`My Passport`).

- **Original binaries (PDFs + zipped DOC/DOCX/RTF):** published as pre-release assets on [`library-originals-v1`](https://github.com/yashashwi-s/padratnakar/releases/tag/library-originals-v1) (so git history stays compact and app releases remain unaffected).
- **Full per-file provenance & SHA-256 index:** [`MANIFEST.csv`](./MANIFEST.csv) (1,757 files).
- **Book-by-book catalogue:** [`CATALOGUE.md`](./CATALOGUE.md) describes what every book, publication, recording and design job actually contains: author, contents and editions, plus every file of any format with its download link. [`CATALOGUE.csv`](./CATALOGUE.csv) has one row per file. Links for files still uploading to archive.org (original video discs, Bhaiji's writings) will be filled in when those uploads finish.
- **Converted texts:** [`text/`](./text/): 13 documents verified 100% exact against their original sources (6 Unicode English PDFs + 7 Unicode Word documents totalling 94,195 words). Nothing else is converted; see section 3.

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

## 3. Text Conversions: only when exact

The rule for this library: **a converted text is published only when it is a 100% exact copy of the original text.** Everything else is kept as the original file, untouched.

| Source | Files | Published here | Why |
|---|---:|---|---|
| English PDFs with a real Unicode text layer | 6 | `library/text/` (6 Markdown files) | The text is copied straight from the PDF, so it is exact. |
| Unicode Word documents (`.docx`/`.doc`) verified character-for-character against raw Word XML/HTML | 7 | `library/text/` (7 Markdown files, 94,195 words) | 100% exact match verified against source XML/HTML (*Hanuman Prasad Poddar — An Exalted Divinity*, *Narsiji ka Mahera (English)*, *Dissertation on Respected Bhaijee*, *Purushottam Mas Mahatmya Adhyay 1*, and 3 Hindi Bhaiji essays; the 4 Kruti Dev `।।श्री हरि।।` invocations in *An Exalted Divinity* were individually verified by eye). |
| Hindi PDFs in legacy fonts (Chanakya, Shree-Dev, AkrutiDev) | 69 | Originals only | Decoding these fonts is a character-mapping guess. Spot checks gave about 99.8% word accuracy, which is not 100%. |
| Image-only / outlined PDFs (scans, banners, calendars, covers) | 29 | Originals only | These would need OCR, which is not exact. |
| AkrutiDevPriya / Indica RTF and DOC files (Bhaiji's writings, *Bhaiji Charitaramrut*) | 1,544 | Originals only (zipped) | Legacy fonts, so the same reason as above. |

The earlier machine-decoded and OCR texts were removed from this branch. `MANIFEST.csv` gives each file's status in `conversion_status`.

For what each book actually contains, and which files of every format belong to it, see the book-by-book catalogue (`CATALOGUE.md`) published alongside this library.
