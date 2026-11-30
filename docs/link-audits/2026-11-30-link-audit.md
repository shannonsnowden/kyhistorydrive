# KY outbound link audit: Monday 2026-11-30

Started from origin/main `c8985ace`. Live OTA was re-read as `data_version` 118 (`last_brief_date` 2026-11-27) immediately before the bump to 119. Repo packs matched live `https://kyhistorydrive.com/data/app/*.json` byte for byte (all 16 files). Not merged, not self-approved, not deployed.

## Counts

- Checked, before edits: **4,002 unique outbound URLs (9,590 occurrences)** across the OTA pack (`public/data/app/*`, minus the derived search index), story JSON, built layers, `markers.geojson`, drive pages, and home preview.
  - The same extractor on the Nov 23 base `11f27c3f` reproduces that week's Wikipedia count exactly (**292 unique / 733 occurrences**) and its `history.ky.gov` count exactly (**2,134**). Overall unique on that tree is 3,950 against the published 3,940.
  - Versus that tree: **78 new URLs, 26 gone**. The 26 gone are the Nov 23 Grokipedia swaps. The new URLs are those swap targets plus links from #436, #440, #441, #437, and #438.
  - **2,135** `history.ky.gov` URLs are in today's live KHS sitemap (3,108 URLs across the seven child sitemaps). A 25-URL live sample, including the new `/about/history` page, all returned HTTP 200. Marker HTML is client-rendered, so those titles were empty.
  - Everything else was fetched live: GET, redirects followed, title read. Wikipedia's HTML endpoint answered 429 (rate limit) for 249 URLs. Those are unverified, not dead. Titles for the swap set, the three known broader redirects, and the five parked #436 links were read from Wikipedia's summary API (HTTP 200).
  - A parked/spam scan of the non-KHS, non-wiki 200 responses found one real hijack (Max's Brick Oven) and two false hits (Hartfield & Co. and McConnell Springs Park; the page titles are the real places).
- After edits: **4,000 unique (9,586 occurrences)**.
- Fixed: **0** (no dead link was replaced with a different URL).
- Removed: **2**.
- Wikipedia → Grokipedia swaps: **25 URLs (99 occurrences)**.
- Wikipedia remaining: **245 unique (556 occurrences)**. Last week ended at 267 unique / 650 occurrences. This week started at 270 / 655 because #436 added Black Hoof, Gaines' Denmark, and John Breckinridge (U.S. Attorney General) ×3. Then −25 URLs / −99 occurrences swapped.
- Held for judgment (new): **7**. The three broader-scope Wikipedia redirects from prior Mondays still redirect the same way and stay held.
- History-ruled holds unchanged: Green Clay ×3, Catawba, Moluntha's Tecumseh sentence, Whitney Young birthplace. Bernheim Arboretum, Fort Jefferson, Hopkins County, and Six Nations stay on Wikipedia. The five #436 Wikipedia links (Black Hoof, Gaines' Denmark, John Breckinridge ×3) stay parked.
- Unverified (not dead): **700** after dropping four extractor artifacts (an archive.org inner URL, two apostrophe-truncated paths, and `Meriwether_Lewis_Clark_Jr` with the trailing period stripped). The story link `Meriwether_Lewis_Clark_Jr.` is the real URL. Bot walls: 122 `loc.gov` 403s, 121 `chroniclingamerica.loc.gov` 403s, 249 Wikipedia HTML 429s, 17 historypin 403s, 16 Yelp 403s, 15 hmdb.org 403s, 12 Facebook 400s, 8 TripAdvisor 403s, 7 tDAR 403s, 7 commons 429s, plus the same restaurant and encyclopedia walls as prior weeks.

## Removed

- locals / `maxs-brick-oven-paducah`: `https://www.maxsbrickovencafe.com/` returns HTTP 200 with the title "TOKEK55: Situs Slot 4D Gacor Hari Ini Link Slot Online Rekomendasi GOOGLE". The domain is hijacked. No other official URL could be verified, so `website` is dropped and `sources` is `[]`. The pin stays.
- locals / `la-cocina-de-mama`: `https://www.louisvillehotbytes.com/enchiladas-cocina-mama` is HTTP 404 (empty body from the site's load balancer). The restaurant's own about and contact pages stay.

## New pack links kept

Re-checked live. New Grokipedia articles match their anchors (HTTP 200): Frankfort, Kentucky; Frankfurt (the German city in the naming tradition); Greenville, Kentucky; Smithland, Kentucky; Black Hoof; Wapakoneta, Ohio; Denmark (horse); American Saddlebred; John Breckinridge (U.S. Attorney General); Kentucky and Virginia Resolutions; Nathanael Greene; American Antiquarian Society; 1811–1812 New Madrid earthquakes.

Other new URLs that are on topic and kept: Collins volumes 1 and 2, the 1881 Franklin County history, the American Turf Register (the old `/stream/` page URLs redirect to the same volume's viewer), the Saddle Horse Breeders' register, ExploreKYHistory item 610 (Captain Daniel Weisiger III), the Frankfort city history page, the Secretary of State's 1792 constitution timeline, the Legislative Research Commission capitol note, Section 255 of the Kentucky Constitution, the Old Statehouse National Register nomination, the NPS capitols guide, `history.ky.gov/about/history` (it states that in 1920 the Old State Capitol became KHS's permanent home), the Anchorage city history page (it names Isaac Hite and Hite's Mill on Filson's map), the Kentucky tourism listing for Miguel's Pizza (the apostrophe is part of the URL; it is HTTP 200), and `archaeology.ky.gov` Logan's Fort (HTTP 200, "Logan's Fort - Discover Kentucky Archaeology").

## Grokipedia swaps (25)

Each target was fetched today (HTTP 200). The title and lead are the same subject as the Wikipedia article. The Wikipedia summary API also returned that same title, so none of these 25 is a redirect to a different article. Labels that said `Wikipedia:` or `(Wikipedia)` for these URLs now say `Grokipedia:` or `(Grokipedia)`. Parentheses are not in the new slugs; Grokipedia's lower-case form is the one that exists.

- `Switzer_Covered_Bridge` (7) → `https://grokipedia.com/page/switzer_covered_bridge`
- `Red_River_Meeting_House` (7) → `https://grokipedia.com/page/red_river_meeting_house`
- `Old_Bank_of_Louisville` (6) → `https://grokipedia.com/page/old_bank_of_louisville`
- `Civil_War_Museum_(Bardstown)` (6) → `https://grokipedia.com/page/civil_war_museum_bardstown`
- `Burlington,_Kentucky` (6) → `https://grokipedia.com/page/burlington_kentucky`
- `Old_Mulkey_Meetinghouse_State_Historic_Site` (5) → `https://grokipedia.com/page/old_mulkey_meetinghouse_state_historic_site`
- `Great_Crossing,_Kentucky` (5) → `https://grokipedia.com/page/great_crossing_kentucky`
- `Lebanon_National_Cemetery` (4) → `https://grokipedia.com/page/lebanon_national_cemetery`
- `John_Bradford_(printer)` (4) → `https://grokipedia.com/page/john_bradford_printer`
- `Fort_Hill_(Frankfort,_Kentucky)` (4) → `https://grokipedia.com/page/fort_hill_frankfort_kentucky`
- `United_States_Marine_Hospital_(Louisville,_Kentucky)` (3) → `https://grokipedia.com/page/united_states_marine_hospital_louisville_kentucky`
- `Union_Station_(Louisville,_Kentucky)` (3) → `https://grokipedia.com/page/union_station_louisville_kentucky`
- `Mayor_Andrew_Broaddus` (3) → `https://grokipedia.com/page/mayor_andrew_broaddus` (the lifesaving station, not a person)
- `Machpelah_Cemetery_(Mount_Sterling,_Kentucky)` (3) → `https://grokipedia.com/page/machpelah_cemetery_mount_sterling_kentucky`
- `Linden_Grove_Cemetery` (3) → `https://grokipedia.com/page/linden_grove_cemetery`
- `Levi_Jackson_Wilderness_Road_Park` (3) → `https://grokipedia.com/page/levi_jackson_wilderness_road_park`
- `Kentucky_Coal_Museum` (3) → `https://grokipedia.com/page/kentucky_coal_museum`
- `Hartford,_Kentucky` (3) → `https://grokipedia.com/page/hartford_kentucky`
- `Garrard_Mills` (3) → `https://grokipedia.com/page/garrard_mills`
- `Fort_McIntosh_(Pennsylvania)` (3) → `https://grokipedia.com/page/fort_mcintosh_pennsylvania`
- `Evergreen_Cemetery_(Southgate,_Kentucky)` (3) → `https://grokipedia.com/page/evergreen_cemetery_southgate_kentucky`
- `Egushawa` (3) → `https://grokipedia.com/page/egushawa`
- `Doe_Run_Inn` (3) → `https://grokipedia.com/page/doe_run_inn`
- `Daniel_Carter_Beard_Boyhood_Home` (3) → `https://grokipedia.com/page/daniel_carter_beard_boyhood_home`
- `Churchill_Weavers` (3) → `https://grokipedia.com/page/churchill_weavers`

Not swapped: Paris Cemetery. Grokipedia's `paris_cemetery` article is the cemetery in Paris, Texas. Known-missing slugs from earlier Mondays were not retried. `Treaty_of_Fort_McIntosh` (the treaty, 2 occurrences) is a different article from the fort and stays on Wikipedia.

## Held (re-check next Monday)

Still the same three, confirmed again via the summary API:

- `Siege_of_Fort_Harrison` still serves "Fort Harrison, Indiana".
- `Peoria_War` still serves "Illinois Territory in the War of 1812".
- `Treaty_of_Sycamore_Shoals` still serves "Transylvania Colony".

New, not changed:

- `Barton_1792_Distillery` now serves "Barton Brands".
- `Batts_and_Fallam_expedition` now serves "Thomas Batts".
- `Bottled-in-Bond_Act_of_1897` now serves "Bottled in bond".
- `Battle_of_Cynthiana` now serves "Second Battle of Cynthiana".
- `Fort_Harrod` now serves "Old Fort Harrod State Park".
- locals / guist-creek: `https://spotonkentucky.com/ky-derby-region/595408/guist-creek-marina-hopes-to-expand-with.html` is HTTP 521 (origin down). The marina's own site stays. Re-check next Monday.
- story `frankfort-franks-ford-becomes-the-capital`: the EBSCO Research Starters page "Kentucky" is a state overview cited for a later "compromise" sentence. The fetched HTML names Frankfort as the capital and lists Compromise of 1850 as a related topic. It does not show the Louisville/Lexington compromise sentence in the HTML shell. The page is HTTP 200. Left in place.

## Notes

- Layers were rebuilt with `KY_LAYER_JSON_DIR=public/data/app` (history 223, museums 94, national 36, war 50, locals 276, bridges 11, industry 103, newspapers 121, parks 46, cemeteries 56, distilleries 55, stories 228). Unrelated rebuild drift was reverted: 83 history county/geocode changes, 3 industry cross-list normalizations, and story-location, home-preview, and search-index churn. The committed layer diff is the swapped `website` values plus Max's website removal. `ky-markers-drive` was not touched.
- check-ota-types ok, test-ota-types ok, test-grokipedia-links ok, test-markdown-link-parens ok, test-pin-cards ok at 119, test-drive-links ok (6,188 leg URLs), check-generated-diff ok, check-grokipedia-links on the eight edited stories: 14 links, 0 missing.
- Research JSON is outside the OTA edit scope and was not changed. It still has the Hartford and Fort McIntosh Wikipedia URLs.
