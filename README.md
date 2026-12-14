# Mahanyu Nature Guide

A static website for guided walks from Lushoto in the Usambara Mountains, Tanzania. Open index.html in a modern browser. No build, account or package installation is needed.

## Preview and publish

For local development run `python3 -m http.server 4173` here and open http://localhost:4173. The original project publishes the root of main through GitHub Pages at https://mahanyu113-natureguide.github.io/website/. Review the redesigned branch before merging. The redesign doesn't require a change to Pages settings.

## Editing

- `index.html` contains ten tour cards. Each card's data-name is the name sent in enquiries. The four data-rates values are USD per person for 1, 2, 3–4 and 5+ guests. Keep the visible starting price in sync with the final rate. Each description includes the original inclusions. Update the displayed rate table whenever the calculator rates change.
- `script.js` handles navigation, filters, gallery and group totals. Email and WhatsApp buttons open a draft. Mahanyu confirms requests directly. The site does not take payments or store enquiries. Contact details appear in the footer and in the draft builder.
- `forest.js` draws the eye, birds, forest fronds and floating lights using canvas. Their coordinates match the 1774 × 887 illustration. The homepage uses the original panorama with animated birds and mist. The gallery artwork hotspot opens the chameleon photo. The optional synthesised soundscape starts only on request. Motion respects the browser preference, pauses out of view and can be toggled.
- `styles.css` contains responsive layouts and local font declarations.

## Assets

- `assets/forest.webp` is an AI-generated illustration inspired by the Usambara Mountains. It is not a documentary photograph or a species identification.
- `assets/tours/` contains WebP versions of the photos embedded in the original homepage, including the guide portrait, panorama and ten tour photos.
- `assets/photos/` retains the supplied gallery and guide images. The original project's unused assets/images folder can remain in place.
- `assets/fonts/` contains the Latin subsets of Source Serif 4 and Inter from Fontsource with the accompanying SIL Open Font Licenses. No third-party font servers are used.

## Checks before publishing

Check the page at desktop, tablet and narrow phone widths. Check the menu and gallery with keyboard and touch, pause the animation and try reduced motion. Confirm current rates with Mahanyu. Open email and WhatsApp drafts and check the date, group size and total before sending any real enquiry.
