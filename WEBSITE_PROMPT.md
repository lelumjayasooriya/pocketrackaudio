# Build the Pocketrack website

Build a small, fast, finished website for **Pocketrack**, a music studio app for Android by **Genius Build**. Write real, working files, not a mockup.

## Goal

1. A visitor understands in five seconds that this is a full music studio on a phone, and taps the Google Play button.
2. Google Play reviewers can open the privacy policy at a public address.

The visitors are people who make music at home: singers, beat makers, students, beginners. Most will be on a phone.

## Fill these in first

| Placeholder | Value |
| --- | --- |
| `[SUPPORT_EMAIL]` | |
| `[WEBSITE_URL]` | |
| `[PLAY_STORE_URL]` | `https://play.google.com/store/apps/details?id=com.geniusbuild.daw` (works only after the app is public) |
| `[APP_IS_LIVE]` | `no` |

If a value is empty, keep the placeholder visible and list it at the end. Do not make one up. While `[APP_IS_LIVE]` is `no`, show "Coming soon to Google Play" as plain text instead of a link that does not work.

## Technology

- Plain HTML, CSS and a little JavaScript. No framework, no build step, no packages.
- It must run on GitHub Pages as it is. Use relative links, so it also works in a subfolder.
- No analytics, cookies, trackers, outside fonts or outside scripts. The app promises privacy, so the website must keep that promise too.

```
website/
  index.html
  privacy.html
  support.html
  404.html
  style.css
  script.js      only if it is needed
  assets/        images and fonts
```

## Files to use

Copy these from the app project into `website/assets/`. Do not change the originals.

| File | Use |
| --- | --- |
| `play-store/images/icon-512.png` | Logo, favicon, app icon |
| `play-store/images/feature-graphic-1024x500.png` | Preview image when the link is shared |
| `play-store/images/phone/1.png` to `7.png` | Phone pictures, 1920×1080, each with its own headline inside the picture |
| `play-store/images/tablet-10-inch/1.png` to `4.png` | Plain app screens without headlines, 2560×1440 |
| `play-store/text/privacy-policy.html` | The exact text for `privacy.html` |
| `app/src/main/res/font/geist.ttf`, `geist_mono.ttf` | Fonts |
| `app/src/main/assets/licenses/geist-ofl.txt` | Font licence. Keep it next to the fonts |

What the pictures show:

- Phone: 1 song timeline, 2 piano keys, 3 drum pads, 4 piano roll, 5 mixer with EQ, 6 export, 7 light theme.
- Tablet: 1 timeline, 2 mixer with EQ, 3 piano roll, 4 timeline close up.

Prefer the tablet pictures inside the page, because the phone pictures already contain headlines. Make smaller WebP copies for the web.

## Look

- The logo is a black vinyl record on bright yellow. The site should feel like it belongs to that logo: bold, simple, confident, a bit like a record sleeve.
- Colours: yellow `#FFF509`, near black `#14130C`, dark panel `#212018`, line `#4A4739`, light text `#E7E2D5`, quiet text `#CCC7B5`, dark text on yellow `#1F1D00`.
- Yellow is for large areas and the main button. Never put yellow text on white or cream, because it cannot be read.
- Geist for text, with big, heavy, tight headlines. Geist Mono only for small technical values such as `72 BPM` or `96 kHz`.
- Solid colours. Avoid the usual template look: purple gradients, glass cards, glowing blobs, emoji icons and rows of identical cards.
- One special moment: the record in the top section turns slowly, like a record playing. Keep it still when the visitor prefers reduced motion. No other decorative animation. The lettering POCKETRACK is part of the record picture, so it turns with it.

## Pages

### index.html

1. **Header:** logo, name, links to Features, Support and Privacy.
2. **Top section:** yellow background, the record, and this text:
   - Headline: `A music studio in your pocket.`
   - Text: `Record your voice, play real instruments, build beats and mix a full song. All on your phone, all offline.`
   - Google Play button, or the coming soon text.
   - Small line: `For Android 10 or newer. Phones and tablets.`
3. **The app:** one large picture of the timeline.
4. **Real sounds:** the instrument list below.
5. **Write and record:** piano roll picture with the recording and editing features.
6. **Mix:** mixer picture with the effects.
7. **Export:** the formats, as a small clear table.
8. **Private:** no ads, no account, no tracking, no internet permission.
9. **Last call:** the Google Play button again.
10. **Footer:** `© 2026 Genius Build`, Support, Privacy, email.

Give the sections different layouts, so the page does not repeat one pattern.

### privacy.html

Use the text from `privacy-policy.html` word for word, in the design of the site. Replace only the email placeholder. It must be readable without JavaScript.

### support.html

The support email, and these questions:

- **Why does my recording sound late?** Use wired headphones, because Bluetooth adds a delay. If takes still sound late, raise Take offset in Settings.
- **Where are my songs?** They are saved inside the app on your device. Uninstalling the app removes them, so save a song file first.
- **How do I move a song to another phone?** Share the song as a song file, then choose "Open song file" on the other phone.
- **Which export format should I choose?** MP3 to send to people, WAV or FLAC for full quality.
- **Can I use a MIDI keyboard?** Yes, connect it to your phone and select an instrument track.
- **Does it need internet?** No.

## Facts about the app

Use only these facts. If something is not here, do not claim it.

- **Instruments, from real recordings:** grand piano, electric piano, pipe organ, marimba, vibraphone, xylophone, glockenspiel, tubular bells, kalimba, harp, acoustic guitar, electric bass, double bass, and a drum kit on 16 pads.
- **Synth sounds:** 808 Sub, Vox Lead, Warm Pad, Super Saw, Acid Bass, Square Lead.
- **Sampler:** turns the user's own sound into an instrument.
- **Recording and editing:** microphone recording, audio import, split, repeat, move and copy clips, piano roll, quantise, on-screen keys and pads, MIDI keyboard, scale lock, undo and redo.
- **Mixer:** faders, pan, mute, solo, level meters, master channel, up to 8 effects per track.
- **Effects:** 8-band EQ, compressor, delay, reverb, chorus, saturator, limiter.
- **Songs:** automatic saving, earlier versions, whole song as one file, search, sort, star.
- **Other:** dark and light themes, left and right speaker test, demo song "First Light", landscape only.

| Format | Quality | Sample rate |
| --- | --- | --- |
| MP3 | 128 to 320 kbps, or variable | 44.1 or 48 kHz |
| M4A | 128 to 320 kbps | 44.1 or 48 kHz |
| WAV | 16, 24 or 32 bit | 44.1 to 96 kHz |
| FLAC | 16 or 24 bit | 44.1 to 96 kHz |

Do not write reviews, ratings, download numbers, awards, prices, "best" or "number 1". Do not say the app is on iPhone. Do not mention other music apps by name.

## Writing

Short sentences and everyday words. Speak to the visitor as "you". Say what the app does, and leave out empty words such as "revolutionary", "unleash" and "seamless".

## Quality

- Works from 320 px wide to large desktop screens, with no sideways scrolling.
- Can be used with only a keyboard, with a visible focus outline. Text contrast meets WCAG AA. Every picture has useful alt text.
- One `h1` per page, correct heading order, `lang="en"`.
- Every page has its own title, description and preview tags. `index.html` also has `SoftwareApplication` structured data, without ratings or a price.
- Pictures have width and height set, and load late when they are below the first screen. The first load of the home page is under 1 MB.
- If you use Google's "Get it on Google Play" badge, use the official file and follow its rules. Do not draw your own copy.

## When you are done

1. Open every page at 360, 768 and 1440 px wide and fix what looks wrong.
2. Check that every link works and that the browser console has no errors.
3. Tell me: the files you made, the placeholders still empty, anything you could not check, and the exact steps to put it on GitHub Pages.
