# Arabic Hijri wedding date

Added locally on 1 December 2026. The Gregorian wedding date and countdown instant remain Sunday, 03 January 2027, 10:00 AM India time.

The displayed Hijri date is the calculated Umm al-Qura equivalent: الأحد، ٢٥ رجب ١٤٤٨ هـ. Verified against [AlAdhan's January 2027 Umm al-Qura calendar](https://aladhan.com/gregorian-hijri-calendar/1/2027), which lists 03 January as 25 Rajab 1448. Node 24 Intl with `islamic-umalqura`, Arabic numerals and `Asia/Kolkata` independently returned the same value. This is a calendar calculation, not a confirmation of local crescent sighting.

Wording is stored in `invitation.hijriDate` to keep it identical across server and browser calendar-data versions. If the family later supplies a locally confirmed Hijri date, replace that display wording without changing the Gregorian event instant.

`ArabicWeddingDate` renders live Amiri text with lang=ar, dir=rtl and Arabic numerals. The scratch reveal uses the compact date ٢٥ رجب ١٤٤٨ هـ; the wedding programme includes the Arabic weekday. Both show the Arabic calendar-basis label حسب تقويم أم القرى. The date stays hidden in the reveal card until scratching or the accessible alternative reveals it. Caption space is reserved to prevent a layout shift on narrow phones. Existing event times, maps, media, motion and countdown remain intact.

This is a local preview update. Production has not been deployed.

Verified the final production build at 320px and 390px widths. The Arabic reveal stayed on one line at 320px, Amiri loaded with Arabic language/RTL direction, the card remained 425px and its caption 140px before and after revealing, and no horizontal overflow or browser warnings appeared. Revealed state persisted on resize. Both type checks, all nine existing tests, the production build and Git whitespace validation passed.
