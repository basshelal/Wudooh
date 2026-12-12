# Chrome Web Store submission

Name: Wudooh Renewed — وضوح

Summary: Make Arabic, Persian and Urdu text easier to read with offline fonts, text sizing and per-site controls.

Description:
Read Arabic-script text with more comfort. Wudooh Renewed lets you choose a clearer font, adjust text size and line spacing, and keep different reading preferences for individual websites.

- 11 offline fonts: Vazirmatn, Amiri, Noto Naskh Arabic, Noto Nastaliq Urdu, Noto Sans Arabic, Noto Kufi Arabic, Scheherazade New, Lateef, Markazi Text, Cairo and Tajawal.
- Website-original, system and serif font choices.
- Live text-size and line-spacing adjustments.
- Global controls, per-site overrides and quick site pause.
- Local processing and settings. No analytics, accounts or remote font downloads.

Arabic, Persian and Urdu use Arabic script, so the extension can help with all three. Mixed-script text in a single element may share the same styling. Editable fields and code are excluded. Browser internal pages, the Chrome Web Store, PDF viewers and text drawn onto canvases are unsupported.

Based on the MIT-licensed Wudooh project by Bassam Helal and rebuilt for Manifest V3.

Single purpose: Improve the readability of Arabic-script webpage text through user-controlled typography.

Permission justifications:
- storage: Save local reading preferences and per-host overrides.
- HTTP(S) content-script matches: Identify and style Arabic-script text automatically on websites and frames according to the user's preferences. User content is processed locally and never transmitted.
- Font web-accessible resources: Let webpage rendering load the packaged fonts.

Remote code: None. All executable code and fonts ship in the ZIP.
Data handling: No off-device collection or transfer by the extension. Local preferences include hostnames chosen for site overrides. Ensure dashboard answers reflect this accurately.

Before submission: publish privacy-policy URL; supply publisher support contact; provide required store screenshots and promotional assets; complete account verification/registration and any distribution declarations; upload tested ZIP; request Google review.
