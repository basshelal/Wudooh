# Wudooh Renewed — وضوح

Wudooh Renewed is a Manifest V3 implementation of Wudooh, originally by Bassam Helal. The extension is MIT-licensed and runs without runtime dependencies.

## Use locally

Open `chrome://extensions`, enable Developer mode, choose **Load unpacked**, and select this directory's `extension` folder. Refresh pages that were open before installation. Pin the toolbar button for reading controls.

The extension includes 11 offline fonts including Vazirmatn, Amiri, Noto Nastaliq Urdu and Noto Naskh Arabic, original/system/serif choices, font size and line spacing, global enable, site pause and per-host overrides. Reset restores defaults for the selected scope. Global off overrides every site. Settings are local to this installation.

It styles elements containing Arabic-script text without rewriting text or inserting HTML. Mixed Latin/Arabic in one element shares its styling. Editors, code, SVG and math are skipped. PDF/canvas text, Chrome internal pages and the Chrome Web Store are unsupported. Closed shadow roots are unsupported; open shadow roots are not yet traversed. Automatic processing applies to HTTP(S) pages and their accessible frames. Local files are not requested.

This implementation does not import settings from earlier versions of Wudooh. Arbitrary remote-font URLs are intentionally replaced with packaged open-license fonts for an offline baseline. More fonts can be added after their redistribution licenses are verified.

## Development

From this directory, with Node.js installed, run `npm ci`, `npx playwright install chromium`, `npm test`, `npm run test:browser`. Browser tests load the actual MV3 extension in a temporary Chromium profile. `npm run package` creates the store ZIP under `releases` and prints its SHA-256. No runtime npm dependencies or compilation step.

## Fonts and attribution

Vazirmatn: https://github.com/google/fonts/tree/main/ofl/vazirmatn
Amiri: https://github.com/google/fonts/tree/main/ofl/amiri
All bundled fonts are redistributed unmodified under SIL Open Font License 1.1; license files ship with the extension. Existing Wudooh artwork is retained with original MIT attribution. Fonts whose redistribution terms were unclear were not copied into the release.

## Publication

See [the draft store listing](docs/STORE-LISTING.md) and [privacy policy](docs/PRIVACY.md) for release materials.

Additional font provenance and SHA-256 hashes: `docs/added-fonts.json`. All nine additions are unmodified Google Fonts files under their accompanying SIL Open Font License.
