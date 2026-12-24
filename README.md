# Animal vision

Look around as a honey bee, a black bear, a mule deer or a garter snake. One web page runs both versions:

- **Quest 3 or 3S:** each eye sees through its own headset camera.
- **Phone in a Cardboard-style viewer:** the back camera, split into a left and a right picture.

It goes with the Animal POV Goggles poster, in English and Spanish.

## Run it

`docs/` is the whole app. There is nothing to build. (The folder has that name because GitHub Pages can serve a folder called `docs`.) Browsers only allow the camera on an `https://` address or on `localhost`.

```
python3 -m http.server 8080 --directory docs
```

On Windows the command starts with `py` instead of `python3`. Then open http://localhost:8080 on the computer. It shows the phone view, using the webcam.

To try that copy on a Quest or an Android phone without putting it online:

1. Turn on developer mode (Quest) or USB debugging (Android) and plug it into the computer.
2. Run `adb reverse tcp:8080 tcp:8080`.
3. Open http://localhost:8080 in the headset's or phone's browser.

An iPhone can't do this. It needs the page on an `https://` address.

## Test it

```
npm install
npm test
```

This runs the real page in Chromium with a pretend phone camera and Meta's own headset emulator. It checks the colors in each eye, that left and right get the right camera, and that a late picture stays put when the head turns. It can't check a real headset's cameras.

## Speed

- The headset is asked for its fastest frame rate, up to 120 a second. When frames run late for two seconds, the app softens the far edges, then steps down one rate at a time, no lower than 72.
- A phone that can't hold 60 draws fewer pixels. If that doesn't help, it goes back to sharp.
- To see the numbers, add `?speed` to the address. The name tag then stays up and shows frames a second, and how many new pictures a second each camera sends.

The camera sets how fast the world itself updates. The frame rate sets how steady the picture feels when you turn your head.

## Lining up the Quest picture

Change to Your eyes, where the room shows around the camera picture.

| Control | What it changes |
| --- | --- |
| Right stick | Moves the picture |
| Left stick, up and down | Resizes it |
| Left stick, sideways | Timing. Turn your head and adjust until the picture stops trailing |
| Click a stick | Back to the start |

The headset remembers it. The starting numbers (`QUEST_FOCAL`, `LENS`, `DEFAULTS` in `app.js`) come from other people's readings of a Quest 3 and a 3S.

## Where the numbers come from

`tools/cone_matrix.py` turns the peak wavelength of each color cell into the numbers in `app.js`.

| Animal | Color cells (nm) | Sharpness | Source |
| --- | --- | --- | --- |
| Honey bee | 544, 436, and 344 (ultraviolet, left out) | 1.7° between lenses, each taking in about 1.9°. About 5,400 lenses in each eye | [Reser 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3498261), [Rigosi 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5382694), [Streinzer 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3584085) |
| Black bear | 553, 441 (polar bear) | No published number found, so none added | [Heyward 2021](https://pubmed.ncbi.nlm.nih.gov/32510783/), [Levenson 2006](https://pubmed.ncbi.nlm.nih.gov/16572322/) |
| Mule deer | 537, 450 to 460 (white-tailed deer) | Under 6 cycles per degree | [Cohen 2011, citing Jacobs 1994](https://getd.libs.uga.edu/pdfs/cohen_bradley_s_201105_ms.pdf), [Newman and D'Angelo 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10854973) |
| Garter snake | 554, 482 (common garter snake), and 360 (ultraviolet, left out) | 4.9 cycles per degree (midland banded water snake) | [Sillman 1997](https://link.springer.com/doi/10.1007/s003590050096), [Baker 2007](https://link.springer.com/doi/10.1007/s00359-007-0240-z) |

Which snake: Boulder County found western terrestrial garter snakes at Caribou Ranch, about a mile north of Nederland at 8,310 feet and up ([management plan, section 3.1](https://assets.bouldercounty.gov/wp-content/uploads/2017/03/caribou-ranch-management-plan.pdf)). Garter snakes flick their tongues more at the smell of prey ([Mullin 2004](https://pubs.usgs.gov/publication/70026477)). Heat-sensing pits belong to pit vipers, pythons and boas ([Gracheva 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2855400)), so there is no heat view.

The dark rims between the bee's lenses are drawn in for visitors. A bee wouldn't notice them.

All four animals are shown with one cell as yellow and the other as blue, because that is the most a person's eyes can tell apart from two signals.

Left out: ultraviolet (cameras block it), how far around an animal can see, and night vision.

## Privacy and safety

- The page loads nothing from other sites. The `Content-Security-Policy` line in `index.html` blocks it from sending anything out.
- The camera turns off when the visitor leaves the view.

## Credits

Photos: USGS Bee Inventory and Monitoring Lab, Ken Thomas, US Fish and Wildlife Service, and [Kristof Zyskowski and Yulia Bereshpolova](https://commons.wikimedia.org/wiki/File:Colubridae-_Thamnophis_elegans_vagrans_(Western_Terrestrial_Garter_Snake)_-_36603928161.jpg) (garter snake, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)), via Wikimedia Commons, backgrounds removed. Type: Alegreya and Alegreya Sans, SIL Open Font License.
