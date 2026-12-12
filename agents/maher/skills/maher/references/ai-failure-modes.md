# Known AI video failure modes — and the direction that avoids them

| Failure | What it looks like | Prevention in the prompt | Fix |
|---|---|---|---|
| Hand morphing | fingers fuse, extra digit, thumb through an object | keep hands still or out of frame; one slow deliberate action; "hands relaxed at sides" | cut around it, or regenerate at a wider size |
| Text rendering | garbled signage, wrong letters, pseudo-Arabic | no on-screen text in frame; shoot plain surfaces; add text in the edit | always fix in edit |
| Identity drift | face changes across cuts, product label shifts | reference pack + explicit "@Image1 is the same woman throughout" | regenerate, or cut to a different size |
| Physics errors | liquids defying gravity, objects passing through surfaces | avoid precise interaction; use slow pours, static product, weather | replace with a real insert |
| Flicker / strobing | luminance pumping, texture crawling | "steady, evenly lit, no flicker" | deflicker filter, or regenerate |
| Crowd mush | faces in background melt | shallow depth of field, background out of focus, few people | crop tighter |
| Cuts inside a clip | model invents a cut mid-generation | one action arc per generation; explicit "single continuous shot" | split the generation |
| Camera drift | a "static" shot slowly slides | "locked-off camera, no movement" | stabilise or accept |
| Warped architecture | straight lines bend | avoid wide-angle interiors; centre the subject | reframe |
| Lip-sync drift | mouth and audio diverge | avoid dialogue in generated shots; dub in post with a real VO | replace audio, or use a lip-sync tool |
| Plastic skin | waxy, over-smoothed faces | "natural skin texture, visible pores, film grain" | regrade, or accept for beauty |
| Overcooked grade | crushed blacks, saturated skin | specify a palette and a reference frame | regrade in post |

## Direction principles that prevent most of these
1. Slow, single, continuous action per generation.
2. One camera move, stated once.
3. Product/face references assigned explicitly and repeated in the consistency line.
4. No text, no crowds, no precise object interaction.
5. Keep generations at 4–8 s for complex action; chain clips in the edit.
6. Test at the cheapest resolution that answers the blocking question.
