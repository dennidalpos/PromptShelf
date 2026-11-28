# UIX03 — Verify internationalization of strings, formats and translations

Basis: W3C, Localization vs. Internationalization (https://www.w3.org/International/questions/qa-i18n).

Internationalization is designing and developing so that localization for different cultures, regions and languages is easy. It includes enabling Unicode, taking care over string concatenation, not depending on user-interface string values in code, supporting local formats (dates and times, calendars, numbers and numerals, sorting and lists, personal names and forms of address) and separating localizable elements from source code so localized versions can be loaded as needed. Localization covers more than translation: formats, currency, keyboard layout, collation, symbols, icons and colors, address and contact formats, script-specific readability and legal requirements.
1. Find user-facing strings that are hard-coded, concatenated or built from fragments.
2. Check that text, dates, times, numbers, currency, sorting and names use locale-aware routines and not fixed formats.
3. Check Unicode handling and encoding end to end (input, storage, output).
4. Check that localizable elements live outside the code and that missing translations fall back correctly.
5. Test with long text, a right-to-left language and a non-Latin script.
Output: findings with file and line, the fix, and what was not tested.

Mode: verification. Check and report; do not fix.

Request: [replace this line; e.g. "verify the strings, formats and translations of the CLI"]
