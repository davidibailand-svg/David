# STATUS: ugly-businesses-10k
- Topic chosen by viewer (custom): "12 'Ugly' Businesses That Quietly Pay $10,000 A Month"
- Stages 3-4 done (25 min). Stage 5 Script delivered: script.md (3,655 spoken words), script_spoken.txt, voiceover-instructions.md. Style: original pack style (viewer rejected the comic rig3 test). Waiting: voice choice (own VO or AI voice) + "next" → Stage 6.
- Viewer uploaded VO part 1 (MiniMax, 93.8 s = cold open + intro) and asked to build Part 1 → treated as "start" for Part 1.
- Part 1 built: src/videos/ugly-businesses-10k/{Plates,Icons,Common,ScenesA,ScenesB,Part1}.tsx, cues.json, comp UBPart1 / UBPart1Silent (94.78 s).
  VO used untrimmed (already fast, ~200 wpm). Mix -16.2 LUFS / -1.5 dBTP. Render → 99-exports/ugly-businesses-10k_part1.mp4
- Next: viewer sends VO for the next part (business #1 onward) → same pipeline, reuse OFFICE/YARD plates + Icons.
- Part 2 VO (MiniMax, 320.9 s = #1 dog poop, #2 trash cans, #3 pressure washing). Built: Kit2.tsx (NumberCard, PriceTag, ProTip, Scorecard, TownMap, YardDay, Street), Icons2.tsx, P2A/P2B/P2C.tsx, Part2.tsx, cues_p2.json; new plates YardFarDay/YardMidDay/YardFgDay/StreetFarDawn/StreetFarDay/StreetMid. Comp UBPart2Silent (321.9 s). Mix -16.1 LUFS.
- Next part = #4 parking lot striping onward (reuse Kit2: NumberCard/PriceTag/ProTip/Scorecard/TownMap).
- Part 3 VO (285.2 s = #4 striping, #5 grease traps, #6 junk). Built Kit3.tsx (icons, ParkingSet, KitchenSet, GarageSet, Bar3), P3A/P3B.tsx, Part3.tsx, cues_p3.json; plates ParkingFarNight/Dawn, ParkingGround, Kitchen, GarageEmpty, GarageJunk. Comp UBPart3Silent (286.4 s). Mix -16.2 LUFS.
- Next part = #7 dumpster rental onward.
- Part 4 VO (248.9 s = #7 dumpsters, #8 porta-potties, #9 septic). Built Kit4.tsx (RollOff, HardHat, HandWash, LuxTrailer, Wrench, Clipboard, Postcard, ConstructionSet), P4A/P4B.tsx, Part4.tsx, cues_p4.json; plates ConstructionGround/ConstructionFg. Comp UBPart4Silent (249.9 s). Mix -16.0 LUFS.
- Next part = #10 crime-scene cleanup onward (+ #11, #12, honest math, outro).
- Part 5 VO (296.0 s = #10 biohazard, #11 laundromat, #12 pest control + recap/tiers/stomach/routes). Built Kit5.tsx (DANNY_HAZ/DANNY_PEST, Respirator, HallSet, LaundrySet, PestKitchen, icons), P5A/P5B.tsx, Part5.tsx, cues_p5.json; plates Hallway, Laundromat, LaundryFg, BioFg. Comp UBPart5Silent (297.0 s). Mix -16.1 LUFS.
- REMAINING: "The honest math" + outro (script blocks 14-15) — waiting for the viewer's VO. Then Stage 9 thumbnails.
- Part 6 VO (vo_06b, 110.9 s = honest math + outro; the disclaimer line wasn't recorded, so it's shown as on-screen text 111-115.5 s). Built P6.tsx (UBPart6Silent 115.5 s), cues_p6.json, mix -16.3 LUFS.
- FULL video joined: 99-exports/ugly-businesses-10k_FULL.mp4 (1365.5 s). Stage 8 DONE. Next: Stage 9 thumbnails when the viewer says next.
- Stage 9: thumbnails rendered (Thumbs.tsx UBThumb1-3) -> 99-exports/ugly-businesses-10k_thumb1-3.jpg (1280x720).
- Spanish (LatAm) script written: 02-videos/ugly-businesses-10k/es/parte_1..6 (same split as EN parts). Waiting for ES audios.
- SPANISH (LatAm) version: viewer sent audio_1..5 (cover intro → end of #11; split differs from EN parts). Built:
  tools/voice/es_align.py (CMU Sphinx es-5.2 from SourceForge, LatAm G2P), tools/voice/build_es_warp.py (align per file with split/fallback,
  join, cut per EN part, ES→EN time-warp JSON), src/videos/ugly-businesses-10k/es/dict.ts (EN→ES on-screen text), EsParts.tsx (UBEsPart1-4:
  global __UBWARP time-warp + __UBTR translator + DOM text translation), es/cues_es_pK.json, mix_es_pK.wav.
  Rendering ES parts 1-4 → 99-exports/ugly-businesses-10k_ES_partK.mp4. PENDING: final audio (#12 + recap + honest math/outro) → ES parts 5 and 6.

## Spanish (LatAm) version — DONE
- ES parts 1-6 + ES_FULL (25:22, -16.1 LUFS / -1.3 dBTP), 3 ES thumbnails (UBEsThumb1-3). Files in /home/user/stickstory/version_espanol/.
- Method: time-warp (es/warp_p*.json) + DOM/Tag translation (es/dict.ts); plate signage stays in English.
