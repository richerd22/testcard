## How to read a card and set up a screen

**The short version:** Pick the Movie or Filmmaker picture mode, set the room light you actually watch in, then use a PLUGE pattern to set black and a white-step pattern to set the top end. After that, raise sharpness from the bottom and back off as soon as edges start to glow. Switch overscan off, choose the warm color setting and leave color and tint alone on a modern TV. HDR gets a separate and shorter check, because the TV does much of the adjusting itself.

### What should you do before touching any setting?

Choose the right picture mode first, because everything else is an adjustment to it. Cinema, Movie or Filmmaker mode is generally the most accurate straight from the box.[^bar-smguide] If the set is in Dynamic, the bright setting tuned for a showroom floor, get out of it early. Audioholics calls it "torch" mode.[^bar-audioholics]

Filmmaker Mode sets the white point to D65 and turns off motion smoothing, sharpening and noise reduction.[^bar-filmmaker]

Next comes the room. Adjust under the light you normally watch in.[^bar-toms] For a professional HD reference room, the ITU specifies 10 lux, which is very dim, and a neutral glow behind the screen at about 10 percent of the brightness of white.[^bar-bt2035] A home version is a dim room with a small D65 light behind the set.[^bar-smguide]

Work in this order, and go round twice, since black and white settings affect each other:[^bar-svcal]

| Step | Control | What to look at | Stop when |
|---|---|---|---|
| 1 | Brightness | PLUGE stripes | The below-black stripe vanishes and the above-black one stays[^bar-bt814] |
| 2 | Contrast | Near-white steps | The top steps are still separate[^bar-svcal] |
| 3 | Sharpness | Black lines on gray | White halos disappear[^bar-avsmanual] |
| 4 | Picture size | Edge markers | The outermost marks are visible[^barx-bt1729] |
| 5 | Color temperature | Gray steps | Grays look neutral[^bar-toms] |
| 6 | Color and tint | Bars, blue only | Matching pairs look equal; skip on UHD sets[^bar-smcolor] |

### Why are "brightness" and "contrast" the wrong names?

Each control mostly does the other one's job. Color scientist Charles Poynton wrote that the labels "are misleading with respect to their functions."[^bar-poynton]

Brightness moves the black level. Raise it and the shadows turn gray, which wrecks contrast. Contrast scales the whole picture up, which makes it brighter.[^bar-poynton] Poynton suggested calling them Black Level and Picture.[^bar-poynton] Most remotes have not taken the advice, so read "brightness" as "black" and "contrast" as "white" and the rest of this makes sense.

### How do you set brightness and contrast with a test pattern?

For brightness, use PLUGE: raise brightness until every stripe shows, then lower it until the ones darker than black disappear and the ones just above black remain.[^bar-smbright] The stripes nearest black are hard to see with the lights on. If you can't find them, dim the room for this step and give your eyes a few minutes.[^bar-smbright]

The differences are small. In 8-bit video, which counts brightness in whole steps, black is code 16 and white is 235. PLUGE puts one stripe at 12 and another at 20.[^bar-bt814] You are looking for a difference of four steps either side of black.

If the darkest stripes never appear, however high you go, something in the chain is throwing away levels below black. Use the faintest visible stripe above black: lower the control until it goes, then come back a notch or two.[^bar-smbright] When stuck between two settings, Spears & Munsil's advice is "better to have the brightness a notch too high than a notch too low."[^bar-smbright] Too low cuts off shadow detail.

If blacks look badly wrong at any setting, suspect a range mismatch. TV video uses 16 to 235, and computers usually use 0 to 255. When source and screen disagree, the picture comes out washed out or crushed, so set both to the same range before going on.[^bar-range]

For contrast, put up a pattern with steps close to white, lower contrast until you can see them all, then raise it until just before they start to merge.[^bar-smguide] Merged steps are highlight detail you will never see, in clouds, say, or a wedding dress.

On the free AVS HD 709 disc, the target is keeping the bars from 230 to 234 flashing.[^bar-avsmanual] Its manual also warns about color shift.[^bar-avsmanual] Then go back and check black again.[^bar-svcal]

### What do the circle, the grid and the edge arrows tell you?

They check [shape and size](/basics/). For setup, the circle tells you if the aspect ratio is right and the toothed edges are for adjusting overscan.[^barx-bt1729] A grid shows up bent or uneven geometry.[^bar-bt2575] If the circle isn't round, fix the aspect setting first.

Missing edge marks mean the TV is cropping the picture, which is overscan. Old tubes could not draw a clean edge, so sets pushed it out of sight.[^bar-overscan] Flat panels inherited the habit, and in 2010 many still trimmed about 3 percent by default.[^bar-overscan] Look in the menus for "Screen Fit," "Dot by Dot" or similar wording.[^bar-overscan] Professional monitors are expected to show the full picture by default.[^bar-tech3320]

The fine lines are for sharpness, another badly named control. It adds outlines around edges, and Sound & Vision called it "a high-frequency booster."[^bar-svcal] Start at the bottom, raise it until artifacts appear, then back off.[^bar-smguide]

### What are the gray steps, D65 and the blue filter for?

The gray steps show whether white stays the same color from dark to bright. Every step should be neutral, with no red or blue tint.[^bar-toms]

D65 is the reference white for HD viewing.[^bar-bt2035] It sits at about 6,500 K.[^bar-svcal] On most sets the Warm setting comes nearest.[^bar-smguide] If the grays look red, choose a cooler preset; if they look blue, go warmer.[^bar-toms]

You can choose a preset by eye. Going further takes a color analyzer, or a technician who owns one.[^bar-svcal]

A blue filter for color and tint is probably unnecessary on a recent TV. Spears & Munsil, who sell a filter, say "We do not recommend changing the Color and Tint controls on any UHD TV."[^bar-smcolor] The decoding is usually right out of the box in at least one picture mode.[^bar-smcolor]

On an older set the method still works. A blue filter or a blue-only switch hides red and green, leaving the [four bars that contain blue](/bars/). On SMPTE-style bars, adjust color until the gray and blue bars match, then tint until the cyan and magenta bars match.[^bar-svcal] Go back and forth, because each control nudges the other.[^bar-smcolor]

Test the filter before trusting it. Through a good one, red, green and yellow bars turn fully black.[^bar-smcolor] Filters that manage this have become hard to find for wide-gamut screens.[^bar-smguide]

### How is setting up HDR different?

You set black and sharpness again and mostly leave the rest alone.[^bar-smguide] HDR sets squeeze very bright pictures to fit the panel using each maker's own method, so the contrast control "should generally not be adjusted."[^bar-smguide] Some also shift contrast from moment to moment, which makes a still pattern harder to judge.[^bar-netflix]

SDR and HDR keep separate settings, so sharpness needs doing twice.[^bar-smguide] HDR10 patterns may ask for your screen's peak brightness. If you don't know it, Spears & Munsil suggest 1,000 candelas per square meter for a flat panel and 350 for a projector.[^bar-smguide]

### What about projectors, LED walls and cameras?

For a projector, let it warm up for at least 30 minutes, then put up a test pattern while you set position, size and focus.[^bar-epson] If the picture is a trapezoid, move the projector. Keystone correction rescales every frame unevenly, and one installer's rule is to avoid it entirely.[^bar-keystone]

An [LED wall](https://screen.cold.fyi/) is one picture made of many cabinets, and the aim is solid colors with no visible seams. One UK supplier's guide checks with white, gray ramps, solid colors and checkerboards, plus a near-black ramp for dark scenes.[^bar-led] Evening a wall out can cost peak brightness, it adds, because brighter pixels are held back to match the dimmest.[^bar-led]

With a camera, the chart is a real object and the picture of it is what gets measured.

- **Gray card:** 18 percent reflectance and neutral, for exposure and color balance.[^bar-kodak]
- **ColorChecker:** 24 patches including light and dark skin and a six-step gray scale, published in 1976.[^barx-munsell]
- **ChromaDuMonde:** a broadcast chart with 24 color chips that draw a rough hexagon on a vectorscope.[^bar-dsc]
- **Siemens star:** a star pattern that gets finer toward the center, for measuring how much fine detail survives.[^bar-siemens]
- **Resolution chart:** converging lines; on some cameras the limit is where they merge into gray.[^bar-reschart]

### How do you check sound and lip sync?

For lip sync, play a pattern where a beep and a flash should land together, and adjust the audio delay until they do.[^bar-lipsync] Picture processing usually makes the video late, so the fix is delaying the sound.[^bar-lipsync]

Early sound is easier to spot than late sound. Viewers start to notice it at about 45 ms early, but it can run about 125 ms late before it is detected.[^bar-bt1359]

For level, a 1 kHz tone at the agreed line-up level lets two pieces of equipment agree on what their meters mean.[^bar-sos]

### Which test patterns can you use at home?

Several are free, and a disc or file is easier to trust than a random upload.

| Source | What you get | Cost and limits |
|---|---|---|
| AVS HD 709 | Black, white, color, sharpness and overscan patterns[^bar-avsmanual] | Free; made for HD[^bar-avsfree] |
| Spears & Munsil Ultra HD Benchmark (2023) | Three discs covering SDR, HDR10, HDR10+ and Dolby Vision[^bar-sm2023] | $59.94 list price[^bar-sm2023] |
| Netflix "Test Patterns" | PLUGE, white patch, resolution bars and corner circles[^bar-netflix] | Open by web address in a browser[^bar-netflix] |
| THX tune-up app | Basic picture and speaker checks[^bar-thx] | Free on iOS; last updated January 4, 2017[^bar-thx] |
| EBU Tech 3325 patterns | PLUGE and test patterns 1 to 5[^bar-tech3325] | Zip download; made for measuring monitors[^bar-tech3325] |

YouTube has plenty, though Digital Trends calls their usefulness "limited" next to scenes from a film you know.[^bar-dtrends]

Anything streamed has also been compressed. Digital video systems change their behavior with the picture they are fed, a US government telecom lab wrote, so a still pattern is a poor guide to how one treats real scenes.[^barx-wolf] Blurring costs edge detail, and blocking adds false horizontal and vertical edges.[^barx-wolf] Those are the edges a sharpness pattern asks you to judge, so check against a file or disc.

### What mistakes do people make, and can a test pattern burn in?

The common ones are leaving the set in a vivid or sports mode, turning sharpness to maximum for a sharper picture, and jacking up the contrast.[^bar-dtrends] Another is calibrating the wrong thing. Feed the pattern straight to the screen first, then use the corrected screen to judge the rest of the chain.[^bar-schulte]

A static card can mark an OLED screen, but an evening of setup falls far short of the usual exposure. Burn-in typically takes months or years of static elements; in a long-term RTINGS test, subtitles left a mark after about 7,100 hours.[^bar-oled] LG still advises against showing fixed images for long periods.[^bar-lg] The ITU's October 2026 report on test patterns gives the same warning about its own pattern.[^bar-bt2575]
