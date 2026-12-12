# Film grammar — the vocabulary Maher directs in

Craft canon, not platform fact. No citation needed for the vocabulary itself; use it precisely.

## Shot sizes (human subject, vertical frame)
| Size | Framing | Emotion / job |
|---|---|---|
| Extreme wide (EWS) | subject tiny, environment dominates | scale, isolation, "where are we" |
| Wide (WS) | full body, headroom above | geography, blocking, group dynamics |
| Medium wide / cowboy | mid-thigh up | action with hands, product in use |
| Medium (MS) | waist up | conversation, gesture, standard coverage |
| Medium close-up (MCU) | chest up | the workhorse of social; face + hands |
| Close-up (CU) | head fills frame | emotion, reaction, detail of expression |
| Extreme close-up (ECU) | eyes, mouth, texture, logo | intensity, product macro, punctuation |
| Insert | object fills frame | proof, texture, the thing being sold |

In 9:16 the vertical axis is the subject; the top third and bottom fifth are usually covered by UI. Compose the face in the upper-middle band.

## Angles
- **Eye level** — neutral, peer-to-peer; default for UGC and testimonials.
- **Low angle** — power, heroism, product dominance; careful with faces (nostril risk).
- **High angle** — vulnerability, oversight, "looking down at the plate".
- **Overhead / top-down** — flat-lay, food, process, hands.
- **Dutch / canted** — unease only; overused in ads and reads as amateur when arbitrary.
- **POV / first person** — immersion, "you are doing it"; strong for tutorial and unboxing.
- **Over-the-shoulder (OTS)** — relationship, instruction, screen content.

## Lenses (full-frame equivalent) and what they do
| Focal | Effect | Use for |
|---|---|---|
| 14–24 mm | extreme perspective, distortion, wide space | FPV, architecture, energetic push-ins |
| 24–28 mm | environmental, subject-in-context | handheld UGC, restaurant interiors |
| 35 mm | natural reportage, mild context | the documentary default |
| 50 mm | neutral, close to human vision | dialogue, honest product-in-hand |
| 85 mm | flattering compression, creamy separation | beauty, portraits, testimonial CU |
| 100–135 mm | strong compression, thin DOF | product macro, detail isolation |
| 200 mm+ | flattened planes, voyeuristic | crowd isolation, sport, surveillance feel |

Depth of field: wider aperture (f/1.4–f/2.8) and longer lens = shallower. Deep focus (f/8+) keeps product and hands both sharp — usually what a product demo needs. Vertical screens make shallow DOF read as "premium" and deep focus read as "real".

## Camera movement vocabulary
| Move | Definition | Directed as |
|---|---|---|
| Static / locked-off | no movement | "static medium shot, locked off, 3 s" |
| Push-in / dolly in | camera moves toward subject | "slow push-in, MS→MCU, 2 s" |
| Pull-back / dolly out | away from subject | "pull back to WS revealing the room" |
| Pan | rotate on vertical axis | "pan left 30° following the tray" |
| Tilt | rotate on horizontal axis | "tilt up from plate to face" |
| Truck / track | lateral translation | "truck right, parallel to the counter" |
| Crane / jib | vertical translation | "crane down from ceiling to table" |
| Orbit / arc | circle the subject | "30° orbit around the product, clockwise" |
| Handheld | operator-held, micro-shake | "handheld follow, slight sway" |
| Gimbal | stabilized walk | "gimbal follow through the kitchen" |
| FPV drone | fast, diving, aggressive | "FPV dive through the doorway" |
| Whip pan | fast pan with motion blur | transition; "whip pan right into the next shot" |
| Rack focus | focus shifts between planes | "rack from foreground glass to background face" |
| Dolly zoom | push in + zoom out | disorientation; use once per film at most |
| Speed ramp | time remap | "ramp to 40% at contact, back to 100%" |

Rule: **one move per shot.** Two moves in one prompt cancels both in current models (BytePlus states this explicitly for Seedance).

## Blocking and performance direction
- Blocking = where bodies are and how they move relative to camera and each other. Write it as positions and paths: "starts screen-left at the counter, crosses to frame-right, stops with the plate at chest height."
- Direct behaviour, not emotion: "she looks down, exhales, then looks up and smiles" beats "she feels relieved".
- Give the actor an action verb and an obstacle. "Trying to open the jar while talking" is playable.
- Hands are the hardest thing to generate and the most important in product work. Plan hand actions as slow, single, deliberate.

## Continuity and the 180° rule
- **180° rule:** keep the camera on one side of the line between two subjects. Crossing it flips screen direction and disorients.
- **Eyeline match:** if A looks frame-right, B must look frame-left in the reverse.
- **Screen direction:** a subject exiting frame-right should enter frame-left in the next shot of the same journey.
- **30° rule:** a cut between two shots of the same subject needs at least 30° of angle change or a size change, or it reads as a jump cut.
- **Match on action:** cut mid-gesture so the movement carries across the cut and hides it.
- **Props/wardrobe:** note the state (sleeves rolled, glass half full) per shot; generated footage will drift otherwise.

## Coverage
- A scene needs: an establishing shot, a master, and coverage of each beat (usually a CU per speaker plus inserts).
- In short form, "coverage" is often just: hook shot, proof shot, payoff shot, CTA shot.
- Shoot/generate 20% more than the edit needs — the extra 2 seconds is what saves a cut.
