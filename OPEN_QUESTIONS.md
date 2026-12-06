# Open questions

## Closed by owner decision (final pass)
Corporate identity (NEXUS BIOCORP, divisions AGRI, AQUA, NUTRA, LOGISTICS, BIOSEC; AGC and the Group retired), character roles (protagonist, Vikram, Meera, Vane, Old Miller), the intro as wider society, the b00 pre-signing hold. Details: NARRATIVE_CONTINUITY.md.

## Still open


0. **B03 to B04.** The reported stall after "Split your ration" did not reproduce: it reached Meera's parcel in the browser and in the harness. A likely real cause was the hidden-tab timer and paused-clip handling, which is fixed. No deadlock was found in the B03 code path. Retest by hand after a hidden-tab switch during an interlude.
1. **Audio listening pass.** Nobody has listened to the clips. Someone should check for stray AI speech or music in the new clips, the b09_sweep clipping, the quiet endings (E1, E3, E6, E7) and the menu loop point. Files are listed in QA_REPORT.md.
2. **b09_sweep.** The source peaks at +0.8 dBFS and is now muted. Decide after listening whether to restore it or supply a clean ambience.
3. **`compliance`.** Still counted and saved in the checkpoint, and no ending reads it. Removing it would change the save shape for no player benefit. Remove it later if a clean variable list matters.
4. **`vikram`.** Changes the b15 caption only.
5. **Save key prefix.** `idle_` is kept so old saves still load.
6. **Other browsers and devices.** Firefox, Safari/WebKit and real touch devices are untested.
7. **GitHub Pages workflow.** The new `_site` build step has not run on GitHub yet. Check the first deploy after approval.
8. **Large deploy.** The deployment is about 147 MiB, mostly video. Fine for Pages, but slow on mobile data. Smaller encodes would help if that matters.
