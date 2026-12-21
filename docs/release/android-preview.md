# Android menu preview · 21 December 2026

[Download the preview](https://padratnakar.vercel.app/android#preview). Version 1.0.54-preview.2 (59) uses `org.padratnakar.reader.preview` and the launcher name **पद रत्नाकर Preview**. Keep the regular app installed. This preview has independent storage, downloads and bookmarks.

### What’s new in 1.0.54-preview.2 (Build 59)

- Dynamic reader header always displays the open collection title (including Page 1) without duplicating it in the topline.
- `पद-संग्रह` and `आरती एवं स्तुति` use 2-column portrait cover grids with supplied artwork; `पुस्तकें` uses the same 2-column grid.
- `श्रवण` offers `पद रत्नाकर` and `षोडशगीत` → full searchable pad lists (with lyric search and distinct opening lines) → clean Audio Player with in-player `पद पाठ` lyrics toggle, speed control, and step-by-step Android Back support.
- Smooth GPU-composited menu and shelf transitions; `Videos` label in English.

The regular 1.0.52 (56) direct APK and the production reader were preserved. The November reader source and original signing identity were unavailable in this checkout. Do not publish the old site from this branch or use the preview key to sign a regular update.

## Signing and recovery

Use the same signing identity for every update to `org.padratnakar.reader.preview`. The test app first used this identity in build 58. It installs alongside the regular app and stores its data separately.

| Item | Location or value |
| --- | --- |
| Preview signing folder on the build Mac | `$HOME/.padratnakar-preview-signing/` |
| Preview project branch | `android-preview` |
| Local release and build inputs | `$HOME/Documents/Pad-Ratnakar-Design/Android/1.0.54-preview.1/` |
| Public signer certificate SHA-256 | `32c35b27f27e39ee432d76468c1be0d5de05a1753dd69c3b4b0944a047b4154c` |

Git records the location only. Keep a separate encrypted backup of the entire signing folder before erasing or replacing the Mac. The published APK and public certificate cannot restore the private key. If the folder is missing, restore it before signing another update.

Run this from the **prepared preview staging directory** after building both release artifacts. Use a fresh output directory for each version. Increase the Android version code for updates.

```sh
test -d "$HOME/.padratnakar-preview-signing" &&
  grep -Fq 'applicationId "org.padratnakar.reader.preview"' android/app/build.gradle &&
  python3 scripts/release/sign.py \
    --private-dir "$HOME/.padratnakar-preview-signing" \
    --output "${PREVIEW_OUTPUT:?Set PREVIEW_OUTPUT to the new release directory}"
```

Use `apksigner verify --print-certs` on the new APK and compare the signer certificate SHA-256 with the table above. The APK file digest changes with each release. Never use `--create-key` to update this preview.

## Build inputs

The local `android-preview-project.zip` in the release folder contains the prepared Android shell and compiled reader for build 58. Its 241 reader files matched the published APK byte for byte. To rebuild this snapshot, unzip into an empty folder, run `npm ci`, then continue from step 5. For menu changes, use the branch and original build inputs below instead. The archive excludes signing material.

The local release folder under `Documents/Pad-Ratnakar-Design/Android/1.0.54-preview.1` contains the signed outputs and a `build-inputs` directory. The November static export in `site` was checked against Vercel deployment `dpl_8acjLobN1h4h4MBfPCr8bMxCLebG`. File hashes are in `files.json`. The static reader includes the later collections and artwork. The Java shell comes from commit `8b4e577`.

1. Run `npm ci` and `npm run check` in the source checkout.
2. Extract `android`, `scripts/release/sign.py`, `package.json`, `package-lock.json` and `capacitor.config.json` from that commit into an empty staging directory. Copy the preview versions of `capacitor.config.json`, `android/app/build.gradle` and `android/app/src/main/res/values/strings.xml` from the saved inputs. Run `npm ci` there.
3. From the checkout run `node scripts/android-preview/prepare.mjs <inputs>/site <stage>`. This temporary adapter requires the exact exported modules and a clean staging directory. It connects the same menu component to the export. Retire the adapter when the updated source is restored.
4. Copy `scripts/android-preview/smoke.mjs` into a separate temporary test directory with `jsdom@31.3.0` installed. Run `node smoke.mjs <stage>/dist` there to test menu, simulated Android Back, navigation and return scroll.
5. In staging run `npx cap sync android`, then `./gradlew assembleRelease bundleRelease` in its Android directory. Use the release signing script from the same relative path in staging with the existing preview-only signing identity outside the repo. Verify with apksigner, inspect the package ID and compare the embedded files to the prepared reader.
6. For this preview the only site changes were the inserted [download section](../../scripts/android-preview/download.html) on the existing Android page and the new APK at `/downloads/pad-ratnakar-preview.apk`. Check both downloads and the reader against the previous production manifest before promotion.

## Verification and limits

The signed local APK (`1.0.54-preview.2`, build 59) has SHA-256 `58b6db0b2f5d9bc15f008b6645bd3fc471c571fb0684a55bbaf1650f2fa04dd2` (12.8 MiB) and is stored locally at `$HOME/Documents/Pad-Ratnakar-Design/Android/1.0.54-preview.2/`. All 278 prepared reader and cover assets matched the APK byte-for-byte. The menu smoke test uses a simulated Capacitor bridge. No Android device test was available. The shell uses foreground playback controllers because it predates the native streaming plugin. Audio playback, notifications and background behavior need device testing. Books and videos are catalogue previews. No store submission was made.
