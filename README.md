# Animal vision

Look around as a honey bee, a black bear, a mule deer or a garter snake. One web page runs both versions:

- **Quest 3 or 3S:** each eye sees through its own headset camera.
- **iPhone or Android phone in a VR viewer:** the back camera, split into a left and a right picture. An iPhone with a 0.5x camera uses that one, because it fills more of the view.

What you see is the device's live camera, with the animal's colors and lenses applied as you look around. The effect covers the whole view. Past the edges of the camera picture it carries on as a blur made from the nearest colors. On the Quest the room shows through that part a little.

The first time a visitor picks an animal, its three pictures from the poster come up for ten seconds, in our colors and then the way the animal sees them. They melt into the live camera and hang in the room about three seconds more. When the visitor comes back to that animal, it goes straight to the live camera. A new visitor who starts from the page gets the openings again. The times are `SIGHT_MS`, `LIVE_MS` and `LEAVE_MS` in `app.js`.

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

An iPhone can't do this. It needs the page on an `https://` address, which GitHub Pages gives you: in the repository's Settings, open Pages, choose Deploy from a branch, then `main` and `/docs`. The page is then at https://aerocreative.github.io/AnimalVision/.

## Test it

```
npm install
npm test
```

This runs the real page in Chromium with a pretend phone camera and Meta's own headset emulator. It checks the colors at each step of an opening, that left and right get the right camera, that the camera picture and the hanging pictures are the right size, and that they stay put when the head or the phone turns. It also checks an iPhone with its rotation locked, tapping two animals in a hurry, and another app taking the camera. It can't check a real headset's cameras.

## Speed

- The headset is asked for its fastest frame rate, up to 120 a second. When frames run late for two seconds, the app draws the far edges less finely, then steps down one rate at a time, no lower than 72.
- A phone that can't hold 60 draws fewer pixels. If that doesn't help, it goes back to sharp.
- To see the numbers, add `?speed` to the address. The name tag then stays up, follows your head, and shows frames a second and how many new pictures a second each camera sends.
- The bee's lenses, and the blur past the camera's edges, are a honeycomb of tiles. Each corner of a tile looks up its color once and the graphics chip fills in the rest. Working that out for every pixel took about twice as long.
- A phone only draws when the camera has a new picture or something on screen is changing. Drawing the same picture again would just heat it up.
- During an opening, the camera and pictures are drawn together first and the animal's vision goes on top. Once the pictures are gone that extra step stops.
- Camera pictures are copied with `texImage2D`. `texSubImage2D` looks cheaper, but Chrome can only keep the copy on the graphics chip with the first one.

The camera sets how fast the world itself updates. The frame rate sets how steady the picture feels when you turn your head.

## Lining up the picture

On a phone, the Menu has two sliders: the space between the two pictures, and the picture size. On a Quest, change to Your eyes, where the room shows around the camera picture.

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
- If another app takes the camera, the view closes and the page says so.


## Credits

Photos from Wikimedia Commons, backgrounds removed, colors unchanged:

- Blue columbine: [Jim Morefield](https://commons.wikimedia.org/wiki/File:Colorado_blue_columbine,_Aquilegia_coerulea_var._coerulea,_with_a_morning_visitor_%2823193233013%29.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- Black-eyed Susan: [Antya Anantari](https://commons.wikimedia.org/wiki/File:Bunga_Rudbeckia_hirta.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Scarlet gilia: [Walter Siegmund](https://commons.wikimedia.org/wiki/File:Ipomopsis_aggregata_5908.JPG), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- Bitterbrush: [Matt Lavin](https://commons.wikimedia.org/wiki/File:Purshia_tridentata_%285069623644%29.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- Garter snake: [Kristof Zyskowski and Yulia Bereshpolova](https://commons.wikimedia.org/wiki/File:Colubridae-_Thamnophis_elegans_vagrans_%28Western_Terrestrial_Garter_Snake%29_-_36603928161.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- Chorus frog: [Peter Paplanus](https://commons.wikimedia.org/wiki/File:Pseudacris_maculata,_Seitenansicht.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- Earthworm: [Rob Hille](https://commons.wikimedia.org/wiki/File:Earthworm_01.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- Magpie: [Kevin Kiefuik](https://commons.wikimedia.org/wiki/File:Black-Billed_Magpie,_or_American_Magpie.JPG), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Public domain: Honey bee, USGS Bee Lab; Black bear, Ken Thomas; Mule deer, US Fish and Wildlife Service; Coyote, US Fish and Wildlife Service; Chokecherries, National Park Service; Acorns, National Park Service; Mountain lion, National Park Service; Trash can, AllenS.

The cut-out versions of the CC BY-SA photos are shared under the same licenses.

Type: Alegreya and Alegreya Sans, SIL Open Font License.
