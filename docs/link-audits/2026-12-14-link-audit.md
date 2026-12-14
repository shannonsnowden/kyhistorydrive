# KY outbound link audit: Monday 2026-12-14

Started from origin/main `b94ce76a`. Live OTA was re-read as `data_version` 126 (`last_brief_date` 2026-12-11) again immediately before the pull request. Repo packs matched live `https://kyhistorydrive.com/data/app/*.json` byte for byte (all 16 files). No open content pull request claimed a `data_version`. This audit ships as **127**. History pins: **239**. Locals stay **275**.

Place and story descriptions were read from the OTA pack and the built layers, which is how both kyhistorydrive and ky-markers-drive show them. Changes ship in `/data/app/` and the rebuilt layers only. Nothing was committed to ky-markers-drive.

## Counts

- Checked, before edits: **4,292 unique outbound URLs (10,143 occurrences)** across the OTA pack (`public/data/app/*`, minus the derived search index), story JSON, built layers, `markers.geojson`, drive pages, and home preview. Same-site `kyhistorydrive.com` links, `schema.org`, the GPX namespace, and three JavaScript map-template fragments (`${...}`, 49 occurrences) are not outbound.
  - The same extractor on the Dec 7 audit tip `21700746` reproduces that week's Wikipedia count exactly (**220 unique / 480 occurrences**) and its exact-host `history.ky.gov` count exactly (**2,135**).
  - This week started at **225 unique / 490 occurrences** of Wikipedia. The Dec 8 and Dec 11 packs added Choctaw Academy, Matthew Lyon, Treaty of Fort Finney, Tyrone, and Wild Turkey (bourbon).
  - Versus the Dec 7 tip: **55 new URLs** (Dec 8 pack, Dec 11 pack, and the Dec 7 follow-up's extra occurrences of links already in the tree) and **0 removed**.
  - **2,135** `history.ky.gov` URLs are in today's live KHS sitemap (3,102 URLs across the seven child sitemaps). None of the pack URLs on that host were missing. A 25-URL live sample, including `/about/history`, `/markers`, the long-hunters essay, and marker pages added since Dec 7 (Matthew Lyon, Irvine, Choctaw Academy, the two county-named markers, Estill Springs), all returned HTTP 200. Marker HTML is client-rendered, so those titles were empty except pages that render a title.
  - Everything else was fetched live: GET, redirects followed, title read. All 225 Wikipedia articles were read from the REST summary API (HTTP 200), including Turk Site, which timed out on the first try and returned "Turk Site" / "The Turk Site (15CE6)…" on the retry. No summary said "may refer to". No `type: disambiguation`.
  - A parked/spam scan of the non-KHS, non-wiki 200 responses found no slot, gacor, togel, GoDaddy `/lander`, or searchvity frameset. `barn8.com` is not in this week's new set.
- After edits: **4,286 unique outbound (10,146 occurrences)**. The three marker-page corrections add a `sources` pair on each pin.
- Fixed: **0**.
- Removed: **1**. locals / `bn-food-market` sources entry `https://maps.apple/ug/r~_n8D5TZ0pA-zGGYr--4C`. Live title is "Local Restaurants - Apple Maps", a guide list, not the B&N store. The pin stays. Its website stays the Visit ShelbyKY B&N story. Locals stay 275.
- Wikipedia → Grokipedia swaps: **22 articles (32 occurrences)**, counted on app data (`public/data/app`) and story bodies (`public/content/stories`). That is the set of Wikipedia URLs replaced in those files after Saltpeter Cave, Bryan Station, and Simpsonville were pointed at their history.ky.gov marker pages. A count that also includes the same URLs where layer geojson repeats them is **38** removed Wikipedia URLs. The same removal count without the layer geojson is **28**. Saltpeter Cave (marker 209), Bryan Station (marker 21), and Simpsonville (marker 1128, Capt. John Simpson) each have a live `history.ky.gov` marker page (HTTP 200). That page is the pin website. The Grokipedia article stays as the second `sources` entry.
- Wikipedia remaining: **200 unique (452 occurrences)**. Last week ended at 220 unique / 480 occurrences. This week started at 225 / 490.
- Held for judgment (new): **1**. The Dec 7 five, the three older broader-scope Wikipedia redirects, and the five Nov 30 broader redirects still redirect the same way. They stay held.
- History-ruled holds unchanged: Green Clay ×3, Catawba, Moluntha's Tecumseh sentence, Whitney Young birthplace. Bernheim Arboretum, Fort Jefferson, Hopkins County, and Six Nations stay on Wikipedia. The #436 Wikipedia links (Black Hoof, Gaines' Denmark, John Breckinridge) stay parked. The Louisville and Portland Canal "first major improvement" sentence and the Moluntha "one account" sentence stay on Wikipedia.
- Unverified (not dead): **460**. Bot walls and transport failures: 122 `loc.gov` 403s, 121 `chroniclingamerica.loc.gov` (101 of them 403, the rest Cloudflare 525 or timeouts), 21 `hmdb.org` 403s, 17 historypin 403s, 16 Yelp 403s, 12 Facebook 400s, 8 TripAdvisor 403s, 8 tDAR 403s, 7 Encyclopedia Virginia empty 202s, 5 Tennessee Encyclopedia empty 202s, plus the same restaurant, archive, and TLS failures as prior weeks. The six new HMDB marker pages and both new Northern Kentucky Tribune stories are in that unverified set and were left in place. Grokipedia pages that reset the connection on the first try (Zachary Taylor, Margaret Taylor, Zachary Taylor National Cemetery) were HTTP 200 on retry.

## Removed

- locals / `bn-food-market`: dropped the Apple Maps "Local Restaurants" source. The Visit ShelbyKY page and the Birdeye review stay. The pin stays.

## Grokipedia swaps (22)

Each target was fetched today (HTTP 200). The title matches the Wikipedia article, and the page text contains the place's distinguishing name (county, river, or park). These are pin `website` fields or `sources` / Learn-more rows, not inline sentences. Labels that were the bare Wikipedia URL now use the article name. Parentheses are not in these slugs; the working form is the lower-case slug. Saltpeter Cave, Bryan Station, and Simpsonville are not in this list: each marker page on history.ky.gov returns HTTP 200, so that page is the pin website and Grokipedia is only the second source.

- `Tolu_Site` (2) → `https://grokipedia.com/page/tolu_site` — Mississippian site near Tolu, Crittenden County.
- `Rowlandton_Mound_Site` (2) → `https://grokipedia.com/page/rowlandton_mound_site` — 15MCN3, Paducah, McCracken County.
- `Hansen_site` (2) → `https://grokipedia.com/page/hansen_site` — 15GP14, Greenup County.
- `Edward_Worthington` (2) → `https://grokipedia.com/page/edward_worthington` — the frontiersman at Worthington's Fort.
- `Buckner_site` (2) → `https://grokipedia.com/page/buckner_site` — 15BB12, Bourbon County, Fort Ancient.
- `Battle_of_Sacramento_(Kentucky)` (2) → `https://grokipedia.com/page/battle_of_sacramento_kentucky` — 28 December 1861, Forrest at Sacramento.
- `Mill_Springs_Mill` (2) → `https://grokipedia.com/page/mill_springs_mill` — the 1877 mill in Wayne County.
- `Perryville_Battlefield_State_Historic_Site` (2) → `https://grokipedia.com/page/perryville_battlefield_state_historic_site` — the state historic site. The pin's own website stays `perryvillebattlefield.org`.
- `Statue_of_Abraham_Lincoln_(Hodgenville,_Kentucky)` (2) → `https://grokipedia.com/page/statue_of_abraham_lincoln_hodgenville_kentucky` — Weinman's statue on the Hodgenville square. Learn more: "Statue of Abraham Lincoln (Hodgenville, Kentucky)".
- `Treaty_of_Fort_McIntosh` (2) → `https://grokipedia.com/page/treaty_of_fort_mcintosh` — the 21 January 1785 treaty with the Wyandot, Delaware, Ojibwe, and Odawa. The fort page was already Grokipedia. Learn more: "Treaty of Fort McIntosh".
- `Yatesville_Lake_State_Park` (1) → `https://grokipedia.com/page/yatesville_lake_state_park`
- `Taylorsville_Lake_State_Park` (1) → `https://grokipedia.com/page/taylorsville_lake_state_park`
- `Rough_River_Dam_State_Resort_Park` (1) → `https://grokipedia.com/page/rough_river_dam_state_resort_park`
- `Pine_Mountain_State_Resort_Park` (1) → `https://grokipedia.com/page/pine_mountain_state_resort_park`
- `Paintsville_Lake_State_Park` (1) → `https://grokipedia.com/page/paintsville_lake_state_park`
- `Pennyrile_Forest_State_Resort_Park` (1) → `https://grokipedia.com/page/pennyrile_forest_state_resort_park`
- `Nolin_Lake_State_Park` (1) → `https://grokipedia.com/page/nolin_lake_state_park`
- `Mineral_Mound_State_Park` (1) → `https://grokipedia.com/page/mineral_mound_state_park`
- `Lake_Malone_State_Park` (1) → `https://grokipedia.com/page/lake_malone_state_park`
- `Kingdom_Come_State_Park` (1) → `https://grokipedia.com/page/kingdom_come_state_park`
- `Lake_Barkley_State_Resort_Park` (1) → `https://grokipedia.com/page/lake_barkley_state_resort_park`
- `Kincaid_Lake_State_Park` (1) → `https://grokipedia.com/page/kincaid_lake_state_park`

The twelve park rows are `sources` entries. Each park's `website` stays its `parks.ky.gov` page.

Not swapped, and not retried: the known-missing slugs from earlier Mondays (Joseph Desha, John L. Helm, Richard Hawes, Lazarus W. Powell, Ephraim Brank, Thomas Hines, George Nicholas, John Y. Brown born 1835, Joseph Horace Lewis, Whiskey Row, Bernheim Arboretum, Paris Cemetery, Siege of Fort Harrison, Peoria War, Treaty of Sycamore Shoals). Lower-case probes that 404'd this week and were left on Wikipedia include Tyrone, Wild Turkey (bourbon), Diamond Caverns, Liberty Hall (Frankfort), White Hall, Wickliffe Mounds, Yahoo Falls, Carter Caves, and Lexington Union Station. Matthew Lyon and Choctaw Academy stay as the Wikipedia source beside the Grokipedia source the packs already added. Fort Jefferson, Hopkins County, and Six Nations stay by the earlier History ruling. The canal's "first major improvement" sentence stays on Wikipedia.

## Held (re-check next Monday)

Still the same three, confirmed again via the summary API:

- `Siege_of_Fort_Harrison` still serves "Fort Harrison, Indiana".
- `Peoria_War` still serves "Illinois Territory in the War of 1812".
- `Treaty_of_Sycamore_Shoals` still serves "Transylvania Colony".

Still the Nov 30 five, confirmed again:

- `Barton_1792_Distillery` still serves "Barton Brands".
- `Batts_and_Fallam_expedition` still serves "Thomas Batts".
- `Bottled-in-Bond_Act_of_1897` still serves "Bottled in bond".
- `Battle_of_Cynthiana` still serves "Second Battle of Cynthiana".
- `Fort_Harrod` still serves "Old Fort Harrod State Park".

Still the Dec 7 five, confirmed again:

- `Hidden_River_Cave` still serves "Horse Cave, Kentucky".
- `Logan's_Fort` still serves "Stanford, Kentucky".
- `Old_Morrison` still serves "Transylvania University".
- `Jacobs_Hall,_Kentucky_School_for_the_Deaf` still serves "Kentucky School for the Deaf".
- story `bagdad-how-a-shelby-county-rail-stop-took-over-consolation`: "gristmill" still links to the general Grokipedia gristmill article.

Still held, not re-argued: story `frankfort-franks-ford-becomes-the-capital`, the EBSCO Research Starters page "Kentucky".

New, not changed:

- story `treaty-of-fort-finney-1786-the-shawnee-peace-that-failed`: the source line "Treaty of Fort Finney (Wikipedia)" now serves the summary title "Fort Finney (Ohio)". The story already links the fort itself to `https://grokipedia.com/page/fort_finney_ohio`. The Wikipedia row was left in place.

Same-subject Wikipedia title changes were read and left. They are not the broader redirects above. Examples: `Battery_Hooper` → "Hooper Battery", `George_Nicholas_(lawyer)` → "George Nicholas (politician)", `Lazarus_W._Powell` → "Lazarus Powell", `Ephraim_Brank` → "Ephraim McLean Brank", `Pleasant_Hill,_Kentucky` → "Shaker Village of Pleasant Hill", `General_Burnside_State_Park` → "General Burnside Island State Park", `William_S._Webb` → "William Snyder Webb", `Locust_Grove_(Louisville,_Kentucky)` → "Historic Locust Grove".

## What KY History needs to ingest

OTA-only. These eight History pin `website` values are in `public/data/app/ky-history.json` and `public/data/layers/history.geojson`. They are not committed to ky-markers-drive. The next History pack should carry the same websites or it will overwrite them.

- `hansen-site-15gp14-greenup-county`: `https://en.wikipedia.org/wiki/Hansen_site` → `https://grokipedia.com/page/hansen_site`
- `simpsonville-laid-out-1816` (marker 1128, Capt. John Simpson): website `https://history.ky.gov/markers/capt-john-simpson`; secondary source `https://grokipedia.com/page/simpsonville_kentucky`
- `tolu-site-15cn1-crittenden-county`: `https://en.wikipedia.org/wiki/Tolu_Site` → `https://grokipedia.com/page/tolu_site`
- `saltpeter-cave-carter-caves-15cr99` (marker 209): website `https://history.ky.gov/markers/saltpeter-cave`; secondary source `https://grokipedia.com/page/saltpeter_cave`
- `buckner-site-15bb12-bourbon-county`: `https://en.wikipedia.org/wiki/Buckner_site` → `https://grokipedia.com/page/buckner_site`
- `worthingtons-fort-danville`: `https://en.wikipedia.org/wiki/Edward_Worthington` → `https://grokipedia.com/page/edward_worthington`
- `bryans-station-siege-1782` (marker 21): website `https://history.ky.gov/markers/bryans-station`; secondary source `https://grokipedia.com/page/bryan_station`
- `rowlandton-mound-site-15mcn3-mccracken`: `https://en.wikipedia.org/wiki/Rowlandton_Mound_Site` → `https://grokipedia.com/page/rowlandton_mound_site`

Two History story Learn-more rows, in the story JSON only:

- `hodgenville-from-hodgens-mill-to-county-seat`: Statue of Abraham Lincoln (Hodgenville, Kentucky) → `https://grokipedia.com/page/statue_of_abraham_lincoln_hodgenville_kentucky`
- `treaty-of-fort-mcintosh-1785`: Treaty of Fort McIntosh → `https://grokipedia.com/page/treaty_of_fort_mcintosh`

## Needs Editor/owner decision

- MilkWood (Louisville, 316 W Main). The locals site was removed on Dec 7 and the pin was taken off the map in that audit. It is still absent. This audit did not restore the pin and did not add a Facebook page. The owner decision is whether the pin comes back.

No other business pin looked closed on this pass. Sites that only failed TLS or a bot wall were left on the pin.

## Judgment calls

- `https://www.eddyvilleky.com/aboutus.html` is the city's own history page (HTTP 200, "City of Eddyville"). The Matthew Lyon sentence cites it for how Lyon heard of the town. Kept.
- `https://www.kentuckytourism.com/explore/miguel's-pizza-5437` is HTTP 200, title "Explore | Miguel's Pizza". The path without the apostrophe is 404 and is not the stored URL. Miguel's own site returned a Cloudflare challenge (unverified). The tourism page stays.
- `https://maps.apple.com/place?place-id=ICB412289ACB1FF26` is "Wallace Station Deli and Bakery in Midway, KY", the place itself. Kept.
- Same-business redirects were left: `greenriverdistilling.com` → `greenriverwhiskey.com`, `pinemountainsettlementschool.com` → `pinemtn.org`, `kirchhoffsbakery.com` → `kirchhoffsbakery.net`, `ale-8-one.com` → `ale8one.com`, `capitalcitymuseum.com` → `capitalcitymuseum.org`, `aph.org/museum` → `thedotexperience.org`, `explorium.com` → `lexingtonchildrensmuseum.org`. A DOI for the Newt Kash article still lands on the Cambridge record.
- The home-preview "Find a Site" card points at `archaeology.ky.gov/.../default.aspx` because the card is that directory. `history.ky.gov/markers` and `kygenweb.net/` are the same kind of related-site card. Left in place.
- MilkWood is listed under Needs Editor/owner decision. The pin stays off the map until that call.
- `Meriwether_Lewis_Clark_Jr.` with the trailing period is still HTTP 200, "Meriwether Lewis Clark Jr." The period-stripped slug 404s and is not the stored URL.

## New pack links kept

Re-checked live. New Grokipedia articles match their anchors (HTTP 200): Alien and Sedition Acts; Campbell County; Choctaw; Dutchess County, New York; Eddyville; Franklin; Grayson County; Indian Removal Act; Irvine; Julia Chinn; Leitchfield; Licking River (Kentucky); Scott County; Serpent Mound; Standardbred; Treaty of Dancing Rabbit Creek; Louisville and Nashville Railroad; Matthew Lyon; Prohibition; Woodford County; Fort Finney (Ohio); Hopewell tradition; Woodland period; Ashland (Henry Clay estate).

Other new URLs that are on topic and kept: Rosenberger and the Boyd County stone serpent on archaeology.ky.gov; ExploreKYHistory items 531 (Leitch's Station) and 594 (Choctaw Academy); the Avalon Project Shawnee treaty of 1786; Bourbon Veach on the Ripys; Simpson County Historical Society on the founding of Franklin; the House historian's Matthew Lyon page; the two National Register PDFs on npgallery; Busbey's two Archive.org books and Collins's Kentucky; the Kentucky Secretary of State land-office city page for Irvine; Tales of Legendary Trotters on Mambrino Chief. Commons files added with the packs returned HTTP 200 (Ashland, the Congressional Pugilists, Flannery Island, Irvine, the Simpson County courthouse, the T. B. Ripy House, the mouth of the Licking). HMDB, the Northern Kentucky Tribune, and the Rosenberger tDAR record are in the unverified set above.

## Notes

- Layers were rebuilt with `KY_LAYER_JSON_DIR=public/data/app` (history 239, museums 94, national 36, war 50, locals 275, bridges 11, industry 103, newspapers 121, parks 46, cemeteries 56, distilleries 55, stories 243). The rebuild's other diffs were reverted: 102 history county drops, geocode and marker-number drift, three industry cross-list text normalizations, two story-location coordinate changes, a Frankfort summary rewrite, story-photo churn, search-index county text, and the home-preview timestamp. The committed layer diff is the swapped `website` values only. `ky-markers-drive` was not touched. `build-story-people` matches the committed `public/data/web/story-people.json` (the Fort McIntosh portrait order follows the rebuilt story text). `proseChars` for the Hodgenville and Fort McIntosh stories equal the edited body lengths (1668 and 4525).
- Research JSON, raw briefs, and `docs/tribal-review-packet.md` still contain some of the Wikipedia URLs that moved in the OTA pack. They are outside the edit scope and were not changed.
- `npm run build` passed every step through the Vite production build and the protected-marker checks. `check-protected-coords` then exited because `PROTECTED_COORDS_KEY` is not set in this VM. Amplify injects that secret. The build's unrelated rewrites (county drops, photo derivatives, story-pin art, search text) were reverted. check-ota-types ok, test-ota-types ok, test-grokipedia-links ok, test-grokipedia-learn-more-labels ok, test-markdown-link-parens ok, test-story-markdown ok, test-story-links ok, test-story-people ok, test-pin-cards ok at 127, check-generated-diff ok.
