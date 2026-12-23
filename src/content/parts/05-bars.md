## Color bars

**The short version:** Color bars are seven stripes of known color, sent so that anyone downstream can see what the chain did to them. They run from brightest to darkest, with blue switched on in every other stripe, which lets a technician set color by eye through a blue filter. Two RCA engineers filed for the first patent on a generator in 1951, CBS and SMPTE added the monitor-alignment strips in the late 1970s, and the current versions cover HD, UHD and HDR.

### What are color bars for?

They give everyone in a television chain the same known picture, so an error shows up as a difference from a published number. The main job is aligning and checking the equipment that encodes and decodes color.[^bar-robin1] Bars are no substitute for proper measurements of a transmission channel.[^bar-robin1]

They also show that the line is alive. The ITU includes that among the uses of its current HDR bars: confirming that a video circuit and its audio are active.[^bar-bt2111]

The pattern is made by electronics, with no camera pointed at anything. David Holmes, one of the two engineers on the original patent, complained that the scanned slides used before it were "dreadful, full of noise and other junk."[^bar-holmes]

### Why are the seven bars in that order?

The order is a brightness staircase: white, yellow, cyan, green, magenta, red, blue, each darker than the one before.[^bar-robin1] With the color switched off, a correct set of bars becomes seven steps of gray.

The steps come from how much each primary contributes to brightness. In standard-definition video, luminance is 58.7 percent green, 29.9 percent red and 11.4 percent blue.[^bar-robin1] Bars at 75 percent strength, put through that formula, work out like this:[^bar-robin1]

| Bar | Made from | Luminance, % of full white | Contains blue? |
|---|---|---|---|
| White (really gray) | red + green + blue | 75.0 | Yes |
| Yellow | red + green | 66.5 | No |
| Cyan | green + blue | 52.6 | Yes |
| Green | green | 44.0 | No |
| Magenta | red + blue | 31.0 | Yes |
| Red | red | 22.4 | No |
| Blue | blue | 8.6 | Yes |

The last column follows from the mix in the second. HD uses a different formula, and decoding HD bars with the SD version gives visibly wrong colors.[^bar-videoq]

Read down that column and blue goes on, off, on, off, on, off, on. With only blue showing, these bars should turn into four equal stripes with black between them. If the four don't match, the color or tint setting is off.

### Who invented color bars?

The [first patent](/history/) belongs to Norbert D. Larky and David D. Holmes of RCA, who filed for a "Color test pattern generator" on April 27, 1951, and received it on April 17, 1956.[^bar-patent] A modern engineer would not recognize the picture. The top half ran red, blue, green, white, and the bottom half held gray steps for checking gamma.[^bar-patent]

Holmes told the story in a 2005 letter to his family. By his account he was new at RCA's Princeton lab and idle, and he built the generator while his boss was on vacation.[^bar-holmes] When the boss got back, six were being built in the model shop. Holmes later saw bar generators everywhere he traveled, "tens of thousands of them."[^bar-holmes]

The patent was still pending when the FCC adopted the NTSC color system on December 17, 1953, and regular color service began on January 23, 1954.[^bar-eg27] One bar pattern dated to 1954 gave more than half the screen to its bottom row.[^bar-vice]

### How did CBS and SMPTE change the pattern?

They added two small areas that let a technician set a monitor by eye, with no instruments. A. A. Goldberg of the CBS Technology Center described the idea in the 1977 NAB engineering proceedings, noting that monitors drift and need checking, usually before each show.[^bar-nab77]

His change was a thin strip under the big bars, with the colors swapped: blue below the gray bar and gray below the blue, magenta below cyan and cyan below magenta.[^bar-nab77] Switch off the picture tube's red and green guns and, on a correctly set monitor, each patch matches the bar above it. The lower right corner took a black-level signal. CBS sent the design to SMPTE and said it would not seek a patent.[^bar-nab77]

SMPTE published it as a proposed recommendation in February 1978.[^bar-smpte78] The recommendation was numbered ECR 1-1978, and its revision, Engineering Guideline EG 1-1990, was approved on March 28, 1990.[^bar-eg1] The guideline praised the black-level patch for giving "a positive go-no-go criterion for the proper setting."[^bar-eg1]

Hank Mahler, a CBS engineer for more than 60 years, is credited in his TV Tech obituary with standardizing and building the first SMPTE bar generator.[^bar-mahler] CBS collected a Technical Emmy at a ceremony in New York on October 2, 2002, for the "development and standardization of the alignment color bar test."[^bar-emmy] The published proposal was by then 24 years old.

### What are the odd purple and blue patches, and what is PLUGE?

The dark blue and purple patches along the bottom are -I and +Q, and PLUGE is the set of near-black stripes to their right.

I and Q are the two color signals inside NTSC. The I axis was placed so skin tones fall along it, running from orange to blue, while Q runs from green to purple.[^bar-kdenlive] NTSC gave I the wider bandwidth because the eye resolves color best there.[^bar-eg27] Flipping I, hence the minus sign, gives it the same blue content as Q, handy when setting a studio monitor.[^bar-sencore] By 2002 one broadcast engineer was calling the pair "a heritage of the early NTSC encoding practices" with no useful purpose left.[^bar-robin2] SMPTE's 2014 HD standard still offers them, and suggests +I as a rough skin-tone reference.[^bar-rp2191]

PLUGE is for setting black. The ITU derives the name from "Picture Line Up Generating Equipment."[^bar-bt814] A British engineer's tutorial calls it "a BBC acronym for Picture Line-Up Generator."[^bar-batc] The method was in print by September 1967, in a technical note by S. F. Quinn and C. A. Siocos.[^bar-quinn]

One stripe sits slightly below black and one slightly above. Goldberg's version put black at 7.5 IRE, with neighbors at 3.5 and 11.5.[^bar-nab77] IRE is a video voltage scale on which 100 is full white. When the darker stripe is invisible and the lighter one can be seen, black is right.[^bar-nab77]

### What is the difference between 75 percent and 100 percent bars, or SMPTE and EBU bars?

The percentage says how hard the colored bars are driven. Full-strength yellow and cyan would overload an analog AM transmitter, and 75 percent bars would not.[^bar-robin2]

A four-number code settles which bars are meant. It lists the white bar, the black bar, then the highest and lowest primary levels in the colored bars, all as percentages of white.[^bar-bt471]

| Code | What it describes |
|---|---|
| 100/0/100/0 | Everything at full strength[^bar-bt471] |
| 100/0/75/0 | EBU bars: full white, 75% colors[^bar-videoq] |
| 75/0/75/0 | SMPTE-style bars: the "white" is 75% gray[^bar-videoq] |
| 75/7.5/75/7.5 | North American analog bars, with black raised to 7.5%[^bar-robin2] |
| 100/0/100/25 | A UK version, also called 95% bars[^bar-robin2] |

The six colored bars are the same in EBU and SMPTE-style sets, so the first stripe tells them apart.[^bar-videoq] If it glows white, it is EBU. If it looks like putty, it is SMPTE.

### What do the bars look like on a waveform monitor and vectorscope?

A waveform monitor shows them as a descending staircase, brightest on the left.[^bar-tedium] On SMPTE-style bars the gray step should sit at 75 IRE.[^bar-soseman]

A vectorscope throws away brightness and plots color alone as dots around a center point. Each dot should land in its marked box. Turn up chroma gain, the strength of the color, and the dots move outward. Change the hue and the whole constellation rotates.[^bar-soseman] A PAL screen has 12 target boxes and an NTSC screen has six, with small boxes marking an error of 3 degrees and large ones 10.[^bar-batc]

The BBC's Designs Department built a vectorscope for Alexandra Palace in 1955.[^bar-bbceng] Tektronix introduced its Type 526 in May 1959, at a catalog price of $1,800.[^bar-tek526]

### What is the tone that plays with color bars?

It is a steady sine wave, usually 1 kHz, recorded at a known level so the next person can match their meters to it.[^bar-sos]

| | SMPTE practice | EBU practice |
|---|---|---|
| Line-up level | -20 dBFS[^bar-bs1726] | -18 dBFS[^bar-bs1726] |
| Matching analog level | +4 dBu, or 0 VU[^bar-sos] | 0 dBu[^bar-sos] |

The unit dBFS counts down from the loudest value a digital system can hold, so -20 leaves 20 dB for the loud parts. The 2 dB gap between the two camps is why the ITU wants recordings labeled with the level they use.[^bar-bs1726]

On [tape](https://tape.cold.fyi/), bars and tone went at the front. SMPTE's 1996 standard called for at least 30 seconds of tone, anywhere from 400 to 1,000 Hz, then 10 seconds at 10 kHz.[^bar-st256] WJCT's guidelines asked for a full minute of bars and tone, then a slate and a 10-second countdown.[^bar-wjct]

With files there is less of it. CBC's 2016 delivery spec shows bars on files for exactly one frame, with a 1 kHz tone, two seconds before the program.[^bar-cbc] PBS Distribution's October 2025 spec says to leave bars and tone off the front.[^bar-pbsd]

### What changed for HD, UHD and HDR bars?

HD bars kept the old pattern in the middle and filled the wider screen around it. Japan standardized the design first, as ARIB's STD-B28 on December 14, 2000.[^bar-b28][^bar-rp2191] SMPTE followed with RP 219, approved on June 19, 2002: 75 percent bars in a 4:3 center, 40 percent gray panels at the sides, a black-to-white ramp and a PLUGE below.[^bar-rp219] Cut the picture down to 4:3 and familiar bars come out. A 2016 edition stretches the scheme to 7680 x 4320.[^bar-rp2192]

HDR has its own pattern, ITU-R BT.2111. It was first issued in 2017 and revised in May 2025, and it covers both HDR systems, HLG and PQ.[^bar-bt2111] HLG uses 75 percent bars, as ever. PQ uses 58 percent, which looks like a typo and is not: at the reference level of 1,000 cd/m2 (candelas per square meter, the unit for screen brightness) it matches 75 percent HLG.[^bar-bt2111] A row of ordinary HD bars sits inside the pattern for comparison.[^bar-bt2111]

The EBU's own HLG version, from March 2020, adds saturation ramps and bars that should land on the HD vectorscope targets after conversion.[^bar-tech3373] Neither [pattern](/patterns/) is meant for setting black level, which the ITU says "is best set using a PLUGE signal."[^bar-bt2111]

### Why do color bars show up in art, music and glitch effects?

Because seven stripes are enough to say "television." The art group General Idea printed SMPTE bars on porcelain plates and arranged them in three banks of 144, like walls of security monitors.[^bar-generalidea] A related artist's book in MoMA's collection is dated 1988.[^bar-moma] Elliott Smith put a song called "Color Bars" on *Figure 8*, released April 18, 2000.[^bar-smith] The phone game HQ Trivia riffed on the pattern just before its shows began.[^bar-tedium]

Stock libraries sell the broken version. One Adobe Stock clip offers bars with dropped pixels and signal interference, as shorthand for technical difficulties.[^bar-adobe]

A bar generator turns up in early video games too. In 1967 Ralph Baer used a Heathkit IG-62 color bar and dot generator with his first game test unit, producing a dot a person could move around the screen.[^bar-baer] It is now in the Smithsonian's collection.[^bar-baer]

[[MODULE:patterns]]
