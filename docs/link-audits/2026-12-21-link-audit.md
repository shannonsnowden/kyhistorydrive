# KY outbound link audit: Monday 2026-12-21

Started from origin/main `14a16480`. Live OTA was re-read as `data_version` 129 (`last_brief_date` 2026-12-18) immediately before the bump to 130. Repo packs matched live `https://kyhistorydrive.com/data/app/*.json` byte for byte (all 16 files). No open content pull request claimed a `data_version`. History pins: **248**. Locals stay **275**.

Place and story descriptions were read from the OTA pack and the built layers. Homepage resource links, People cards, territory source rows, and the Fort McIntosh research list were included this week. Changes ship in `/data/app/`, the rebuilt History layer, homepage resource hrefs, web-only territory files, and the Fort McIntosh research list. Nothing was committed to ky-markers-drive.

## Counts

- Checked, before edits: **4,443 unique outbound URLs (11,258 occurrences)** across the OTA pack (`public/data/app/*`, minus the derived search index), story JSON, built layers, `markers.geojson`, drive pages, home preview, homepage resource links, People cards, territory files, and the Fort McIntosh research list. Same-site `kyhistorydrive.com` links, `schema.org`, the GPX namespace, and JavaScript map-template fragments (`${...}`, 49 occurrences) are not outbound.
  - The last-week extractor scope on this tree is **4,312 unique / 10,536 occurrences**. Wikipedia in that scope started at **203 unique / 457 occurrences**. Last Monday ended at 200 unique / 452 occurrences. The Dec 15 and Dec 18 packs added the difference.
  - **2,135** `history.ky.gov` URLs are in today's live KHS sitemap (3,109 URLs across the seven child sitemaps). None of the pack URLs on that host were missing. A 25-URL live sample, including `/about/history`, `/markers`, the long-hunters essay, and the eight marker pages restored this week, all returned HTTP 200. Marker HTML is client-rendered, so those titles were empty.
  - Wikipedia HTML 429'd on the first pass for 155 URLs. All 253 Wikipedia articles in the expanded scope were then read from the REST summary API (HTTP 200). No summary said "may refer to". No `type: disambiguation`.
  - A parked/spam scan of the 200 responses found no slot, gacor, togel, GoDaddy `/lander`, or searchvity frameset.
- After edits: **4,438 unique outbound (11,273 occurrences)**.
- Fixed: **16**. Eight History pins whose website was Grokipedia now use the live history.ky.gov marker page. Three homepage resource hrefs now land on topic-specific pages. Four web-only territory source rows now cite the Grokipedia articles swapped last week. One wrong-subject cemetery source: `eastern-cemetery-louisville` cited Wikipedia `Eastern_Cemetery`, which is the Portland, Maine cemetery. Smithland stays on `https://grokipedia.com/page/Smithland,_Kentucky`: marker 801 is a Robert R. Livingston biography and does not mention Smithland.
- Removed: **1**. The homepage "Abandoned Online" card pointed at `https://abandonedonline.net/`. The live host returned a SiteGround captcha (HTTP 202). The two topic-specific Abandoned Online cards stay.
- Wikipedia → Grokipedia swaps: **25 articles**. Territory rows, the Fort McIntosh research list, two History pin websites (Falmouth, Lancaster), twelve park `sources` rows, four national-cemetery `sources` rows, the Bowling Green L&N depot source, and the Ephraim McDowell House source.
- Wikipedia remaining, last-week scope: **183 unique (434 occurrences)**.
- Held for judgment (new): **0**. Prior holds were re-checked and stay held.
- Unverified (not dead): **478**. Bot walls and transport failures: 123 `loc.gov` 403s, 121 `chroniclingamerica.loc.gov` 403s, 24 `hmdb.org` 403s, 17 historypin 403s, 16 Yelp 403s, 14 NPS timeouts or 500s, 8 TripAdvisor 403s, 8 tDAR 403s, 3 Abandoned Online captcha pages, plus the same restaurant, archive, and TLS failures as prior weeks.

## Marker pages restored (8)

Each history.ky.gov marker page returned HTTP 200 today. The Grokipedia article stays as the second `sources` entry. These are not Wikipedia → Grokipedia swaps.

- `capt-jack-jouett-midnight-ride-1781` (marker 78): `https://grokipedia.com/page/Jack_Jouett` → `https://history.ky.gov/markers/capt-jack-jouett-house`
- `shepherdsville-founding-adam-shepherd` (marker 2494): `https://grokipedia.com/page/Shepherdsville,_Kentucky` → `https://history.ky.gov/markers/adam-shepherd`
- `john-finley-eskippakithiki-trader` (marker 1274): `https://grokipedia.com/page/john_finley_frontiersman` → `https://history.ky.gov/markers/indian-old-fields`
- `paducah-1827-clark-plat` (marker 1111): `https://grokipedia.com/page/Paducah,_Kentucky` → `https://history.ky.gov/markers/paducahs-indian-name`
- `martins-station-egushawa-odawa-1780` (marker 150): `https://grokipedia.com/page/egushawa` → `https://history.ky.gov/markers/martins-station`
- `levi-todd-ellerslie-lexington` (marker 1001): `https://grokipedia.com/page/levi_todd` → `https://history.ky.gov/markers/ellerslie`
- `somerset-founding-pulaski-seat-1801` (marker 1607): `https://grokipedia.com/page/Somerset,_Kentucky` → `https://history.ky.gov/markers/town-spring`
- `ashland-mambrino-chief-lexington-1854-1862` (marker 1): `https://grokipedia.com/page/Ashland_%28Henry_Clay_estate%29` → `https://history.ky.gov/markers/ashland`

Smithland (`smithland-founding-livingston-1797-1805`) keeps `https://grokipedia.com/page/Smithland,_Kentucky`. Marker 801, `https://history.ky.gov/markers/county-named-1798-2`, is the Livingston County naming marker and a Robert R. Livingston biography. The inscription does not mention Smithland, so that marker is not the pin website and is not a `sources` entry.

## Homepage resource links

- KYGenWeb: `https://kygenweb.net/` → `https://kygenweb.net/allky/counties/` (HTTP 200, "County Selection").
- Filson Historical Society: `https://filsonhistorical.org/` → `https://filsonhistorical.org/about-us/history/` (HTTP 200, "History – The Filson Historical Society"; the page says the institution evolved into Kentucky's privately supported historical society). The Museums-layer pin website stays the society's own site.
- 30 Days of Kentucky Archaeology: `https://30daysofkentuckyarchaeology.wordpress.com/` → `https://30daysofkentuckyarchaeology.wordpress.com/2023/09/07/governor-proclaims-september-as-kentucky-archaeology-month/` (HTTP 200, "Governor Proclaims September as Kentucky Archaeology Month").
- Abandoned Online homepage card removed. `https://abandonedonline.net/location/david-snowden-house/` and `https://abandonedonline.net/location/abandoned-houses-in-kentucky/` stay.

## Territory and research backlog

- Wyandot and Delaware territory rows: `https://en.wikipedia.org/wiki/Bryan_Station` → `https://grokipedia.com/page/bryan_station` (HTTP 200, "Bryan Station").
- Mississippian western Kentucky towns: `https://en.wikipedia.org/wiki/Tolu_Site` → `https://grokipedia.com/page/tolu_site` (HTTP 200, "Tolu Site").
- Fort Ancient farming villages: `https://en.wikipedia.org/wiki/Buckner_site` → `https://grokipedia.com/page/buckner_site` (HTTP 200, "Buckner site").
- Fort McIntosh research list: Treaty of Fort McIntosh and Fort McIntosh (Pennsylvania) now cite the Grokipedia articles already used in the story. Both returned HTTP 200 with matching titles and leads.

## Grokipedia swaps (25)

Each target was fetched today (HTTP 200). The title matches the Wikipedia article, and the lead names the same place. Park `website` values stay on `parks.ky.gov`. Cemetery, depot, and McDowell House websites stay on the institution pages.

- `Bryan_Station` (territory rows ×2) → `https://grokipedia.com/page/bryan_station`
- `Tolu_Site` → `https://grokipedia.com/page/tolu_site`
- `Buckner_site` → `https://grokipedia.com/page/buckner_site`
- `Treaty_of_Fort_McIntosh` → `https://grokipedia.com/page/treaty_of_fort_mcintosh`
- `Fort_McIntosh_(Pennsylvania)` → `https://grokipedia.com/page/fort_mcintosh_pennsylvania`
- `Falmouth,_Kentucky` → `https://grokipedia.com/page/falmouth_kentucky` — Falmouth pin website. No marker number on that pin.
- `Lancaster,_Kentucky` → `https://grokipedia.com/page/lancaster_kentucky` — Lancaster pin website. No marker number on that pin.
- `Barren_River_Lake_State_Resort_Park` → `https://grokipedia.com/page/barren_river_lake_state_resort_park`
- `Buckhorn_Lake_State_Resort_Park` → `https://grokipedia.com/page/buckhorn_lake_state_resort_park`
- `Dale_Hollow_Lake_State_Park` → `https://grokipedia.com/page/dale_hollow_lake_state_park`
- `Dawkins_Line_Rail_Trail` → `https://grokipedia.com/page/dawkins_line_rail_trail`
- `General_Butler_State_Resort_Park` → `https://grokipedia.com/page/general_butler_state_resort_park`
- `Grayson_Lake_State_Park` → `https://grokipedia.com/page/grayson_lake_state_park`
- `Green_River_Lake_State_Park` → `https://grokipedia.com/page/green_river_lake_state_park`
- `Isaac_Shelby_Cemetery_State_Historic_Site` → `https://grokipedia.com/page/isaac_shelby_cemetery_state_historic_site`
- `Kenlake_State_Resort_Park` → `https://grokipedia.com/page/kenlake_state_resort_park`
- `Kentucky_Dam_Village_State_Resort_Park` → `https://grokipedia.com/page/kentucky_dam_village_state_resort_park`
- `Lake_Cumberland_State_Resort_Park` → `https://grokipedia.com/page/lake_cumberland_state_resort_park`
- `Waveland_State_Historic_Site` → `https://grokipedia.com/page/waveland_state_historic_site`
- `Camp_Nelson_National_Cemetery` → `https://grokipedia.com/page/camp_nelson_national_cemetery`
- `Danville_National_Cemetery_(Kentucky)` → `https://grokipedia.com/page/danville_national_cemetery_kentucky`
- `Lexington_National_Cemetery` → `https://grokipedia.com/page/lexington_national_cemetery`
- `Mill_Springs_National_Cemetery` → `https://grokipedia.com/page/mill_springs_national_cemetery`
- `Bowling_Green_station_(Louisville_and_Nashville_Railroad)` → `https://grokipedia.com/page/bowling_green_station_louisville_and_nashville_railroad`
- `Ephraim_McDowell_House` → `https://grokipedia.com/page/ephraim_mcdowell_house`

Not swapped: Grokipedia `turk_site` is "Amazon Mechanical Turk", not the Carlisle County site. Grokipedia `eastern_cemetery` is the Portland, Maine cemetery. Twin Mounds, Pilot Knob, Mann's Lick, Kentucky Association, Zane's Trace, and Charles Scott had no matching lower-case Grokipedia slug. Known-missing slugs and History-ruled holds were not retried.

## Wrong-subject fix

This is not one of the 25 weekly Wikipedia → Grokipedia swaps.

- `eastern-cemetery-louisville` sources: `https://en.wikipedia.org/wiki/Eastern_Cemetery` → `https://grokipedia.com/page/eastern_cemetery_louisville`. Wikipedia `Eastern_Cemetery` is the cemetery in Portland, Maine. The Grokipedia page returned HTTP 200, title "Eastern Cemetery (Louisville)", and the lead names 641 Baxter Avenue in Louisville, Kentucky, the 1854 Methodist incorporation, and the 1935 crematorium. The cemetery pin website stays `https://history.ky.gov/markers/history-of-eastern-cemetery`.

## Queued for next week's audit

This week already uses the 25-swap cap. These five Wikipedia sources were left in place:

- General Burnside Island: `https://en.wikipedia.org/wiki/General_Burnside_State_Park` (`general-burnside-island-state-park`)
- Old Fort Harrod: `https://en.wikipedia.org/wiki/Old_Fort_Harrod_State_Park` (`old-fort-harrod-state-park`)
- Fitchburg Furnace: `https://en.wikipedia.org/wiki/Fitchburg_Furnace` (`fitchburg-red-river-furnace`)
- Lexington automobile: `https://en.wikipedia.org/wiki/Lexington_(automobile)` (`lexington-motor-car-company`)
- Lincoln Hall, Berea: `https://en.wikipedia.org/wiki/Lincoln_Hall,_Berea_College` (`lincoln-hall-berea`)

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

Still the Dec 14 hold: `Treaty_of_Fort_Finney` still serves "Fort Finney (Ohio)".

History-ruled holds unchanged: Green Clay, Catawba, Moluntha's Tecumseh sentence, Whitney Young birthplace. Bernheim Arboretum, Fort Jefferson, Hopkins County, and Six Nations stay on Wikipedia. The #436 Wikipedia links stay parked. The Louisville and Portland Canal "first major improvement" sentence and the Moluntha "one account" sentence stay on Wikipedia.

## What KY History needs to ingest

OTA-only. These History pin `website` values are in `public/data/app/ky-history.json` and `public/data/layers/history.geojson`. They are not committed to ky-markers-drive. The next History pack should carry the same websites or it will overwrite them.

- `capt-jack-jouett-midnight-ride-1781`: website `https://history.ky.gov/markers/capt-jack-jouett-house`; secondary `https://grokipedia.com/page/Jack_Jouett`
- `shepherdsville-founding-adam-shepherd`: website `https://history.ky.gov/markers/adam-shepherd`; secondary `https://grokipedia.com/page/Shepherdsville,_Kentucky`
- `john-finley-eskippakithiki-trader`: website `https://history.ky.gov/markers/indian-old-fields`; secondary `https://grokipedia.com/page/john_finley_frontiersman`
- `paducah-1827-clark-plat`: website `https://history.ky.gov/markers/paducahs-indian-name`; secondary `https://grokipedia.com/page/Paducah,_Kentucky`
- `martins-station-egushawa-odawa-1780`: website `https://history.ky.gov/markers/martins-station`; secondary `https://grokipedia.com/page/egushawa`
- `levi-todd-ellerslie-lexington`: website `https://history.ky.gov/markers/ellerslie`; secondary `https://grokipedia.com/page/levi_todd`
- `somerset-founding-pulaski-seat-1801`: website `https://history.ky.gov/markers/town-spring`; secondary `https://grokipedia.com/page/Somerset,_Kentucky`
- `ashland-mambrino-chief-lexington-1854-1862`: website `https://history.ky.gov/markers/ashland`; secondary `https://grokipedia.com/page/Ashland_%28Henry_Clay_estate%29`

Smithland stays `https://grokipedia.com/page/Smithland,_Kentucky` and is not in this ingest list.
- `falmouth-licking-forks-pendleton`: `https://en.wikipedia.org/wiki/Falmouth,_Kentucky` → `https://grokipedia.com/page/falmouth_kentucky`
- `lancaster-founding-wallace-s-crossroads`: `https://en.wikipedia.org/wiki/Lancaster,_Kentucky` → `https://grokipedia.com/page/lancaster_kentucky`

Park, cemetery, depot, and McDowell House `sources` rows also moved to Grokipedia in the OTA pack. The Eastern Cemetery Louisville source is a wrong-subject fix, not a weekly swap: `https://grokipedia.com/page/eastern_cemetery_louisville`.

## Needs Editor/owner decision

- MilkWood (Louisville, 316 W Main) stayed off the map. This audit did not restore the pin.

No business pin looked closed on this pass. Sites that only failed TLS or a bot wall were left on the pin.

## Judgment calls

- Restaurant, museum, distillery, and park homepages that are the place's own site stay. The homepage-resource rule this week applied to the four related-site cards named in the backlog.
- `https://www.kentuckytourism.com/explore/miguel's-pizza-5437` is HTTP 200, title "Explore | Miguel's Pizza". Kept.
- NPS article timeouts and 500s were left in place as unverified, not dead.
- Protected archaeological sites Rosenberger 15Jf18, Stone Serpent Mound 15Bd6, and Crumps Sink stay unpinned, with no coordinates added.
- `Meriwether_Lewis_Clark_Jr.` with the trailing period is still the stored Grokipedia URL.

## Notes

- `public/data/layers/history.geojson` was restored from main `14a16480`, then only the ten intended `website` values were re-applied. A JSON diff against main shows those ten website fields and no other property, geometry, county, era, photo, geocode, or marker-field change. Smithland is not among them. `ky-markers-drive` was not touched.
- Research JSON other than the Fort McIntosh list, raw briefs, and `docs/tribal-review-packet.md` still contain some of the Wikipedia URLs that moved. They are outside the edit scope and were not changed.
- SEO-gate follow-up: OTA manifest `updated_at` is `2026-12-21T11:00:00Z` at `data_version` 130. The allowlist note now says 8 History pins moved to marker pages. The David Snowden House card is unchanged.
- `npm run build` passed every step through the Vite production build and the protected-marker checks. `check-protected-coords` then exited because `PROTECTED_COORDS_KEY` is not set in this VM. Amplify injects that secret. The build's unrelated rewrites were reverted. check-ota-types ok, test-ota-types ok, test-grokipedia-links ok, check-grokipedia-links ok, test-drive-links ok, test-pin-cards ok at 130, portrait checks ok, check-generated-diff ok.
