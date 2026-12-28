# KY outbound link audit: Monday 2026-12-28

Started from origin/main `ba174969`. Live OTA was re-read as `data_version` 132 (`last_brief_date` 2026-12-25, `entry_count` 255) immediately before the bump to 133. Repo packs matched live `https://kyhistorydrive.com/data/app/*.json` byte for byte (all 16 files). No open content pull request claimed a `data_version`. History pins: **255**. Locals stay **275**.

Last Monday ended at History **248**. The Dec 22 pack (#461, `data_version` 131) and the Dec 25 pack (#462, `data_version` 132) added seven History pins: John Adair, Munfordville, Dowling House, Old Mud Meeting House, Mount Lebanon, Monticello, and Isaac Burns Murphy. `entry_count` 255 is the History pin count. Locals remain 275. MilkWood stays off the map.

Place and story descriptions were read from the OTA pack and the built layers. Homepage resource links and People cards were included. Changes ship in `/data/app/`, story JSON, the History layer sources, and the caves layer source row. Nothing was committed to ky-markers-drive.

## Counts

- Checked, before edits: **4,353 unique outbound URLs (9,743 occurrences)** across the OTA pack (`public/data/app/*`, minus the derived search index), story JSON, built layers, `markers.geojson`, People cards, and homepage resource links. Same-site `kyhistorydrive.com` links, `schema.org`, and the GPX namespace are not outbound.
  - Wikipedia started at **183 unique / 382 occurrences**, matching last Monday's remaining unique count. Last Monday's occurrence count (434) used a wider file set that included drive pages and territory rows.
  - **2,135** exact-host `history.ky.gov` URLs are all in today's live KHS sitemap (3,114 URLs across the seven child sitemaps). A live sample, including `/markers`, `/about/history`, `montiecllo`, `old-mud-meeting-house`, and `neighbors-governors`, returned HTTP 200. `https://history.ky.gov/markers/monticello` is HTTP 404; the stored slug `montiecllo` is the live marker page.
  - Wikipedia HTML 429'd on the first pass. All 183 Wikipedia articles were then read from the REST summary API (HTTP 200). No summary said "may refer to". No `type: disambiguation`.
  - Apostrophe URLs that a first extractor truncated were rechecked at the stored address. `https://archaeology.ky.gov/Find-a-Site/Pages/Logan's-Fort.aspx` is HTTP 200, title "Logan's Fort". `https://www.kentuckytourism.com/explore/miguel's-pizza-5437` is HTTP 200, title "Explore | Miguel's Pizza". `https://grokipedia.com/page/Meriwether_Lewis_Clark_Jr.` is HTTP 200; the period-stripped slug 404s and is not the stored URL.
- After edits: **4,343 unique outbound (9,740 occurrences)**. The Editor-gate follow-up restored Wikipedia `Ramey_Mound`, dropped the unused Grokipedia `ramey_mound` URL, and removed duplicate stored source rows on Mary Draper Ingles, William Wells, and Matthew Lyon. The Glasgow follow-up restored Wikipedia `Glasgow,_Kentucky` on the "A history of Glasgow" anchor.
- Fixed: **0** dead or generic-root corrections. No stored outbound URL in this week's scope was a confirmed 4xx or DNS failure.
- Removed: **0**.
- Wikipedia → Grokipedia swaps: **23 articles**.
- Wikipedia remaining, this week's listed scope: **159 unique (354 occurrences)**. A recount of the same scope starts at **182 unique / 382 occurrences**. After 23 swaps, `Ramey_Mound` and `Glasgow,_Kentucky` stay, so remaining unique is 159.
- Held for judgment (new): **0**. Prior holds were re-checked and stay held.
- Unverified (not dead): **686** after the Wikipedia REST retry. Bot walls and transport failures: 212 Commons 429s on the first pass, 123 `loc.gov` 403s, 121 `chroniclingamerica.loc.gov` 403s, 24 `hmdb.org` 403s, 17 historypin 403s, 16 Yelp 403s, 12 Facebook, 8 TripAdvisor 403s, 8 NPS 500s, 7 tDAR 403s, plus the same restaurant, archive, and TLS failures as prior weeks. Abandoned Online returned HTTP 200, then 502, then a SiteGround captcha on recheck; those three cards stay as unverified, not dead.

## Rechecks

- David Snowden House card `https://abandonedonline.net/location/david-snowden-house/`: HTTP 200 earlier today, title "David Snowden House - Abandoned". Later the same URL returned 502 and a captcha. Not confirmed dead. Left in place. No replacement proposed.
- `https://abandonedonline.net/location/abandoned-houses-in-kentucky/` and `https://abandonedonline.net/david-snowden-jrs-house/` behaved the same way. Left in place.
- 30 Days of Kentucky Archaeology card still points at the 7 September 2023 post, HTTP 200, "Governor Proclaims September as Kentucky Archaeology Month". Judgment hold stays.
- Homepage Find a Site card stays on `https://archaeology.ky.gov/Find-a-Site/Pages/default.aspx` because the card is that directory. `history.ky.gov/markers` stays as the marker index card.

## Grokipedia swaps (23)

Each target was confirmed today by web search and a live fetch. The title matches the Wikipedia article, and the lead names the same place or person. Park `website` values stay on `parks.ky.gov`. The Old Mud pin website stays the history.ky.gov marker page. The Isaac Burns Murphy pin website stays the HMDB marker page.

Queued from Dec 21:

- `General_Burnside_State_Park` → `https://grokipedia.com/page/general_burnside_island_state_park` (`general-burnside-island-state-park` sources)
- `Old_Fort_Harrod_State_Park` → `https://grokipedia.com/page/old_fort_harrod_state_park` (`old-fort-harrod-state-park` sources)
- `Fitchburg_Furnace` → `https://grokipedia.com/page/fitchburg_furnace` (`fitchburg-red-river-furnace` sources)
- `Lexington_(automobile)` → `https://grokipedia.com/page/lexington_automobile` (`lexington-motor-car-company` sources)
- `Lincoln_Hall,_Berea_College` → `https://grokipedia.com/page/lincoln_hall_berea_college` (`lincoln-hall-berea` sources)

Also swapped:

- `Augusta,_Kentucky` → `https://grokipedia.com/page/Augusta,_Kentucky`
- `Bardstown,_Kentucky` → `https://grokipedia.com/page/Bardstown,_Kentucky`
- `Bath_County,_Kentucky` → `https://grokipedia.com/page/Bath_County,_Kentucky`
- `Burkesville,_Kentucky` → `https://grokipedia.com/page/Burkesville,_Kentucky`
- `Dutch_Reformed_Church_(Harrodsburg,_Kentucky)` → `https://grokipedia.com/page/dutch_reformed_church_harrodsburg_kentucky`
- `Isaac_Burns_Murphy` → `https://grokipedia.com/page/isaac_burns` (the Grokipedia page is the jockey; `isaac_murphy` is the Arkansas governor and was not used)
- `Flemingsburg,_Kentucky` → `https://grokipedia.com/page/flemingsburg_kentucky`
- `Fleming_County,_Kentucky` → `https://grokipedia.com/page/fleming_county_kentucky`
- `Munfordville,_Kentucky` → `https://grokipedia.com/page/Munfordville,_Kentucky`
- `New_Castle,_Kentucky` → `https://grokipedia.com/page/new_castle_kentucky`
- `Breaks_Interstate_Park` → `https://grokipedia.com/page/Breaks_Interstate_Park`
- `Daniel_Trabue_House` → `https://grokipedia.com/page/daniel_trabue_house`
- `Great_Saltpetre_Cave` → `https://grokipedia.com/page/great_saltpetre_cave`
- `Mary_Draper_Ingles` → `https://grokipedia.com/page/Mary_Draper_Ingles`
- `Matthew_Lyon` → `https://grokipedia.com/page/Matthew_Lyon`
- `Mount_Horeb_Earthworks_Complex` → `https://grokipedia.com/page/mount_horeb_earthworks_complex`
- `Wild_Turkey_(bourbon)` → `https://grokipedia.com/page/Wild_Turkey_(bourbon)`
- `William_Wells_(soldier)` → `https://grokipedia.com/page/William_Wells_%28soldier%29`

Not swapped:

- `Dowling_House` stays on Wikipedia. Wikipedia is the Lawrenceburg house at 321 S. Main. Grokipedia `dowling_house` is the Galena, Illinois trading post.
- `John_Adair` stays on Wikipedia. Grokipedia `John_Adair` is a British leadership theorist.
- `James_Garrard` stays on Wikipedia. No dedicated Grokipedia article.
- `Turk_Site` stays on Wikipedia. Grokipedia `turk_site` is Amazon Mechanical Turk.
- `Paris_Cemetery` stays on Wikipedia. Grokipedia `paris_cemetery` is the Paris, Texas cemetery.
- `Ramey_Mound` stays on Wikipedia. The story remains county-only and unpinned. Grokipedia `ramey_mound` opens as Mound 56 at Cahokia in Collinsville, Illinois. Later sections mention Bath County 15Bh1, but the lead a reader lands on is the Illinois mound. No replacement swap was added.
- `Glasgow,_Kentucky` stays on Wikipedia for the "A history of Glasgow" anchor. That sentence cites a central location, a large spring, and John Gorin's donation of 50 acres. Wikipedia `Glasgow,_Kentucky` states those reasons. Grokipedia `Glasgow,_Kentucky` does not. Other Glasgow anchors that Grokipedia does support stay on Grokipedia. No replacement swap was added.

## Held (re-check next Monday)

Still the same three, confirmed again via the summary API:

- `Siege_of_Fort_Harrison` still serves "Fort Harrison, Indiana".
- `Peoria_War` still serves "Illinois Territory in the War of 1812".
- `Treaty_of_Sycamore_Shoals` still serves "Transylvania Colony".

Still the Nov 30 five, confirmed again where the article is still in this week's set:

- `Batts_and_Fallam_expedition` still serves "Thomas Batts".
- `Bottled-in-Bond_Act_of_1897` still serves "Bottled in bond".
- `Battle_of_Cynthiana` still serves "Second Battle of Cynthiana".
- `Fort_Harrod` still serves "Old Fort Harrod State Park".
- `Barton_1792_Distillery` is not in this week's remaining Wikipedia set.

Still the Dec 7 five, confirmed again where the article is still in this week's set:

- `Logan's_Fort` still serves "Stanford, Kentucky".
- `Old_Morrison` still serves "Transylvania University".
- `Jacobs_Hall,_Kentucky_School_for_the_Deaf` still serves "Kentucky School for the Deaf".
- story `bagdad-how-a-shelby-county-rail-stop-took-over-consolation`: "gristmill" still links to the general Grokipedia gristmill article.
- `Hidden_River_Cave` is not in this week's remaining Wikipedia set.

Still the Dec 14 hold: `Treaty_of_Fort_Finney` still serves "Fort Finney (Ohio)".

History-ruled holds unchanged: Green Clay, Catawba, Moluntha's Tecumseh sentence, Whitney Young birthplace. Bernheim Arboretum, Fort Jefferson, Hopkins County, and Six Nations stay on Wikipedia. The #436 Wikipedia links stay parked. The Louisville and Portland Canal "first major improvement" sentence and the Moluntha "one account" sentence stay on Wikipedia.

## What KY History needs to ingest

OTA-only. These History pin `sources` values are in `public/data/app/ky-history.json` and `public/data/layers/history.geojson`. They are not committed to ky-markers-drive. The next History pack should carry the same sources or it will overwrite them.

- `old-mud-meeting-house-harrodsburg-mercer-1800`: sources include `https://grokipedia.com/page/dutch_reformed_church_harrodsburg_kentucky`. Website stays `https://history.ky.gov/markers/old-mud-meeting-house`.
- `isaac-burns-murphy-lexington-fayette-1861-1896`: sources include `https://grokipedia.com/page/isaac_burns`. Website stays `https://www.hmdb.org/m.asp?m=119100`.

## Needs Editor/owner decision

- MilkWood (Louisville, 316 W Main) stayed off the map. This audit did not restore the pin.

No business pin looked closed on this pass. Sites that only failed TLS or a bot wall were left on the pin.

## Judgment calls

- Restaurant, museum, distillery, and park homepages that are the place's own site stay.
- `https://www.kentuckytourism.com/explore/miguel's-pizza-5437` is HTTP 200. Kept.
- NPS 500s were left in place as unverified, not dead.
- Courier-Journal restaurant-guide URLs returned HTTP 402. That is a bot wall on a listicle, held, not treated as dead.
- Protected archaeological sites Rosenberger 15Jf18, Stone Serpent Mound 15Bd6, and Crumps Sink stay unpinned, with no coordinates added.
- `Meriwether_Lewis_Clark_Jr.` with the trailing period is still the stored Grokipedia URL.
- Smithland stays on `https://grokipedia.com/page/Smithland,_Kentucky`. Marker 801 is the Livingston County naming marker and does not mention Smithland.

## Notes

- Layers were first rebuilt with `KY_LAYER_JSON_DIR=public/data/app` (history 255, museums 94, national 36, war 50, locals 275, bridges 11, industry 103, newspapers 121, parks 46, cemeteries 56, distilleries 55, stories 260, caves 79). The rebuild's unrelated diffs were reverted: 118 history county or marker-field drifts and 3 industry cross-list text normalizations. The committed History layer diff is the two swapped `sources` values. `caves.geojson` is not produced by that builder; only the Great Saltpetre Cave source row changed. `ky-markers-drive` was not touched.
- Editor-gate follow-up rebuilt with `KY_LAYER_JSON_DIR` unset. `data_version` stays 133. Story JSON edits: Ramey Mound body link restored to Wikipedia; Mary Draper Ingles paragraph break removed and duplicate Grokipedia source dropped; Burkesville stored source label now says Grokipedia; William Wells uses only `William_Wells_%28soldier%29`.
- Glasgow follow-up restored the "A history of Glasgow" anchor to `https://en.wikipedia.org/wiki/Glasgow,_Kentucky`. Duplicate stored source rows were dropped on Ingles, Wells, and Lyon. Some source labels changed from Wikipedia to Grokipedia, including the Burkesville namesake note. The Ramey story file was removed from `scripts/generated-diff-allowlist.json` because it matches main.
- Research JSON, raw briefs, and territory files still contain some of the Wikipedia URLs that moved. They are outside this week's edit scope and were not changed.
- OTA manifest `updated_at` is `2026-12-28T14:30:00Z` at `data_version` 133.
- `npm run build` passed every step through the Vite production build and the protected-marker checks. `check-protected-coords` then exited because `PROTECTED_COORDS_KEY` is not set in this VM. Amplify injects that secret. The build's unrelated rewrites were reverted. check-ota-types ok, test-ota-types ok, test-grokipedia-links ok, check-grokipedia-links ok (171 links, 0 missing), test-drive-links ok, test-pin-cards ok at 133, portrait checks ok. Preview on `127.0.0.1` loaded the homepage, resources cards, Flemingsburg story, and Old Mud story at 1280 and 390.
- Editor-gate follow-up re-ran `npm run build` with `KY_LAYER_JSON_DIR` unset. The same expected `check-protected-coords` stop occurred. Unrelated generated rewrites, including `split-long-descriptions` paragraph breaks, were reverted so the committed story files stay link-only. After restoring the Mary Draper Ingles paragraph, stories were reindexed and prerendered. check-generated-diff --worktree ok, test-pin-cards ok at 133, check-grokipedia-links on all story JSON ok (452 links, 0 missing). Preview on `127.0.0.1` loaded the homepage and the Ramey Mound, Mary Draper Ingles, Burkesville, and William Wells stories at 1280 and 390: Ramey links to Wikipedia `Ramey_Mound` and stays county-approximate; Mary keeps one paragraph after "cold and hunger" and one stored Grokipedia source; Burkesville sources say Grokipedia; Wells uses only `%28soldier%29`. History stays 255. Locals stay 275.
