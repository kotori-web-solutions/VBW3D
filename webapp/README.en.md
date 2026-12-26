# Victory Boogie Woogie · v1.0

[Deutsch](README.md) · **English** · [Nederlands](README.nl.md)

Walk through a three-dimensional relief of Piet Mondrian’s painting or explore the museum photograph at full resolution. The 3D views require a browser with WebGL 2.

## Language

The app uses the first language in your browser’s preference list that it supports. It offers German, English and Dutch, with English as the fallback. Change the language at any time using the menu in the top right. Your browser remembers your choice if it allows the site to save data. Select **Automatic** to follow your browser settings again.

## Deployment

The web app is distributed exclusively through `dist/`. Upload its contents to the web server, preserving the directory structure. Keep the entry point `index.html`, the stylesheet `style.css` and the directories `assets/` and `js/` at the same level.

## Legal notice and privacy

Use **Legal notice** and **Privacy** below the controls to read both notices in the selected language. Direct links end in `#impressum` and `#datenschutz`. Press **Esc** to return to the current view.

Before publishing, edit the `legal-details` JSON block at the top of [dist/index.html](dist/index.html). All three languages share these details. Missing information appears in square brackets. The draft notice disappears when the relevant fields are complete.

| Field | Content |
| --- | --- |
| `street`, `postalCode` | Street, house number and postcode of the Berlin business address |
| `email`, `phone`, `otherContact` | Email address and phone number or another contact option in plain text |
| `register`, `vatId`, `businessId` | Register and registration number, VAT ID and German business ID, where applicable. Empty fields remain hidden. |
| `hosting.provider`, `hosting.serverLocation` | Hosting provider’s name and address, and server location |
| `hosting.logFields` | List only the data actually logged, for example `["ip", "time", "request", "status"]`. Other supported values are `"bytes"`, `"referrer"` and `"userAgent"`. |
| `hosting.retentionDays` | Retention period as a whole number of days. Use `0` for no access logs and `null` if unknown. |
| `hosting.thirdCountryTransfer` | Use `false` if you have confirmed there are no transfers outside the EEA. Otherwise describe destinations and safeguards using the language fields shown in `notes`. Use `null` if unknown. |
| `hosting.notes` | Optional additional details for `de`, `en` and `nl`, such as IP address truncation |

Before publishing, check the wording against actual hosting, logging and contact practices. The text is in [dist/js/legal.js](dist/js/legal.js).

## Background music

Open the music note at the top right and select either version of **Boogie Woogie in the Sun** by **maruberlin**. Select the playing version again to pause. Press **M** to play or pause even when the player is closed.

The two versions alternate automatically. Music continues when you change views. Use the player to seek, adjust the volume or mute the music. Some mobile browsers use the device’s volume controls.

## Controls

| Action | Controls |
| --- | --- |
| Top view | 1 or Esc |
| Zoom and pan | Use the mouse wheel, pinch with two fingers or press plus and minus. Drag to pan. |
| Actual size | Select 1:1 to display one image pixel per physical screen pixel. Select it again to fit the image in the window. |
| Relief | Press 2. Drag to rotate and use the mouse wheel or pinch to zoom. |
| Walk | Press 3. Move with WASD, the arrow keys or the virtual joystick. Drag to look around. |
| Fly | Press 4. Use E to ascend and Q to descend. On a touchscreen, use the two altitude buttons. |
| Switch between walking and flying | Space |
| Move faster | Hold Shift |
| Adjust the height of the shapes | Use the slider in any 3D view. |
| Return to the starting point | R |
| Full screen | V, if supported by the browser |
| Show or hide the controls | H |
| Controls | ? |

If you enable reduced motion in your system settings, the app switches views without animating the transition.

## Reference image

[Piet Mondrian, Victory Boogie Woogie, 1942–1944](https://www.kunstmuseum.nl/en/collection/victory-boogie-woogie), Kunstmuseum Den Haag, accession number 0810747. [Photograph by the Gemeentemuseum Den Haag on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Piet_Mondriaan_Victory_Boogie_Woogie.jpg) · [Full-resolution JPEG](https://upload.wikimedia.org/wikipedia/commons/8/87/Piet_Mondriaan_Victory_Boogie_Woogie.jpg).

The unmodified JPEG measures 4,724 × 4,724 pixels, occupies 13,191,652 bytes and includes an embedded Adobe RGB profile. Its SHA-256 checksum is `4f595ebcf5571ea68427e7945680d258373643c386b05bcb67563f3b493c5a5d`.

The top view displays this file directly, including the margins and the shadow in the photograph. The app applies no colour correction, filters or geometric reconstruction to this view. The browser scales the image to fit the window. Select 1:1 to inspect individual pixels. The pixel comparison cannot account for differences between the photograph and the physical painting or variations in colour reproduction across displays.

## How the relief is built

`tools/extract.cjs` identifies connected regions of colour in a working copy of the photograph. It smooths small irregularities as it traces the outlines. The 384 footprints in `dist/js/footprints.js` define the 3D shapes and their collision boundaries. Their contours are approximate, and their heights are an artistic interpretation.

For the ground and the tops of the shapes, `dist/js/scene.js` uses the corresponding coordinates in the photograph. The vertical faces are new surfaces. No streets have been added, and no colour is reserved for paths.

## Tests and optional tools

Browser tests require the HTTP or HTTPS address of the deployed web app in the `APP` environment variable. The tests and image analysis tools use the development dependencies listed in `package.json` and were tested with Node.js 24.

- `npm test` checks the JPEG checksum, footprints, collisions, movement and camera.
- `npm run test:languages` checks browser language detection, manual switching, saved preferences and layout at different screen sizes in Microsoft Edge.
- `npm run test:legal` checks the notices, direct links, placeholders and completed details in all three languages using the same setup as the language test.
- `npm run test:pixels` requires Microsoft Edge. A separate page displays only the reference image. At the same scale and position, the test compares the RGBA pixels of both browser screenshots on initial load, after returning from 3D and at full resolution. Software rendering avoids rounding differences between graphics drivers. Any mismatch fails the test.
- `npm run test:music` checks both MP3s, playback, pause, volume, seeking and looping in Microsoft Edge.
- `npm run extract` rebuilds the footprints. It reads the JPEG without modifying it.

## Licence

© 2026 kotori web solutions Maren Arnhold, Berlin · [CC BY-NC 4.0 International](https://creativecommons.org/licenses/by-nc/4.0/)

The [project licence](LICENSE.md) covers original contributions to the web app and its documentation. It excludes the painting, the museum photograph, Three.js and DM Sans.

The licences for [Three.js](dist/assets/three.LICENSE.txt) and [DM Sans](dist/assets/dm-sans.LICENSE.txt) are in `dist/assets/`.
