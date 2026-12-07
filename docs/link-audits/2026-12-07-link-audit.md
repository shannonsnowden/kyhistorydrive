# KY outbound link audit: Monday 2026-12-07

Started from origin/main `e6319492`. Live OTA was re-read as `data_version` 122 (`last_brief_date` 2026-12-01) immediately before the first bump to 123. Repo packs matched live `https://kyhistorydrive.com/data/app/*.json` byte for byte (all 16 files). PR #447 (Fri Dec 4 pack) also claimed `data_version` 123 and then merged as `ccf67df`. This audit was rebased onto that main and shipped as **124** in #448 (`21700746`). History pins on that tree: **231**.

## Counts

- Checked, before edits: **4,228 unique outbound URLs (9,996 occurrences)** across the OTA pack (`public/data/app/*`, minus the derived search index), story JSON, built layers, `markers.geojson`, drive pages, and home preview. Same-site `kyhistorydrive.com` links, `schema.org`, the GPX namespace, and JavaScript map-template fragments (`${...}`) are not outbound.
  - The same extractor on the Nov 30 audit tip `4f294806` reproduces that week's Wikipedia count exactly (**245 unique / 556 occurrences**) and its exact-host `history.ky.gov` count exactly (**2,135**, all of them in the sitemap).
  - This week started at **246 unique / 555 occurrences** of Wikipedia. Bagdad's Wikipedia URL left in #444 (−1 unique, −3 occ). Wells added Beargrass Creek and William Wells (soldier) (+2 unique, +2 occ).
  - Versus the Nov 30 tip: **40 new URLs** (Dec 1 pack, Bagdad, portrait/source fix-up, Wells) and **2 gone** (the Bagdad Wikipedia URL, and a Shelby County courthouse Commons file replaced in that pack).
  - **2,135** `history.ky.gov` URLs are in today's live KHS sitemap (3,098 URLs across the seven child sitemaps). None of the pack URLs on that host were missing. A 25-URL live sample, including `/about/history`, all returned HTTP 200. Marker HTML is client-rendered, so those titles were empty except the about page ("History | About | Kentucky Historical Society").
  - Everything else was fetched live: GET, redirects followed, title read. Wikipedia HTML returned 429. All 246 Wikipedia articles were then read from the REST summary API (HTTP 200), including the 33 that 429'd on the first pass.
  - A parked/spam scan of the non-KHS, non-wiki 200 responses hit `/lander` once, on `https://www.barn8.com/`. That is the restaurant's own site, not a GoDaddy parking page. No slot, gacor, or togel page.
- After edits: **4,222 unique outbound (9,993 occurrences)**.
- Fixed: **2**.
- Removed: **1**. locals / `milkwood` (MilkWood, 316 W Main St, Louisville). Permanently closed. Locals went from 276 to 275, and the `place:milkwood` search document was dropped.
- Wikipedia → Grokipedia swaps: **25 articles (26 URL forms, 75 occurrences)**. Cornstalk was stored twice, once with percent-encoded parentheses.
- Wikipedia remaining: **220 unique (480 occurrences)**. Last week ended at 245 unique / 556 occurrences.
- Held for judgment (new): **5**. The three broader-scope Wikipedia redirects from prior Mondays still redirect the same way, and the five Nov 30 broader redirects still do too. They stay held.
- History-ruled holds unchanged: Green Clay ×3, Catawba, Moluntha's Tecumseh sentence, Whitney Young birthplace. Bernheim Arboretum, Fort Jefferson, Hopkins County, and Six Nations stay on Wikipedia. The #436 Wikipedia links (Black Hoof, Gaines' Denmark, John Breckinridge ×3) stay parked.
- Unverified (not dead): **603**. Bot walls and rate limits: 184 `commons.wikimedia.org` 429s (a slow retry of the three new Commons files returned 200), 122 `loc.gov` 403s, 121 `chroniclingamerica.loc.gov` 403s, 17 historypin 403s, 16 Yelp 403s, 15 hmdb.org 403s, 12 Facebook 400s, 8 TripAdvisor 403s, 7 tDAR 403s, plus the same restaurant, Cloudflare, TLS, and Gutenberg failures as prior weeks. New pack links left in place on that list: Kentucky Genealogical Society railroad history, Visit ShelbyKY "Flat and Fast to Bagdad", Hall-Taylor funeral home history, the Kentucky Lantern Collins obituary, and the Sentinel-News Collins marker.

## Fixed

- history / `david-snowden-jr-homestead-st-helens`: the pension URL was stored with a trailing period, `https://kygenweb.net/estill/site/records/military/revwar/snowden01.htm.` That address is HTTP 404 ("Lost in Kentucky"). Without the period it is HTTP 200, title "David & Nancy Snowden", the Revolutionary War pension transcript W 9308. The period is not part of the URL. The sentence period after the URL is restored: `Pension abstract: https://kygenweb.net/estill/site/records/military/revwar/snowden01.htm.` The pin stays.
- history / `louisville-nashville-railroad-main-line-1850-1859` and story `louisville-nashville-railroad-opens-the-interior`: `https://www.lnrr.org/History.aspx` is HTTP 404. `https://www.lnrr.org/history` is HTTP 200 and is Charles B. Castner's "A Brief History of The Louisville & Nashville Railroad", including the March 5, 1850 Kentucky charter, the December 4, 1851 Tennessee act, and track laying at Ninth and Broadway. The story's anchor stays "L&N Historical Society's history".

## William Wells

In `william-wells-the-beargrass-boy-who-became-blacksnake`, the first mention in the Blacksnake paragraph was plain text ("Gen. Anthony Wayne"). It is now `Gen. [Anthony Wayne](/people/#anthony-wayne)`, the same people link the later mention already used. `build-story-people` still matches the committed index.

## Grokipedia swaps (25)

Each target was fetched today (HTTP 200). The title and `og:description` are the same subject as the Wikipedia article. Labels that said `Wikipedia:` or `(Wikipedia)` for these URLs now say `Grokipedia:` or `(Grokipedia)`. Learn-more rows that were the bare URL now use the article name. None of these slugs contain parentheses; the working form is the lower-case slug prior weeks used. Parentheses in other Grokipedia URLs already in the pack stay percent-encoded.

- `Octagon_Hall` (5) → `https://grokipedia.com/page/octagon_hall` — octagonal house in Simpson County, Andrew Jackson Caldwell.
- `Moluntha` (1) → `https://grokipedia.com/page/moluntha` — the remaining row is the Nonhelema story’s link on the name Moluntha. The Moluntha story's Tecumseh sentence stays on Wikipedia, and the inline "one account" link stays on `https://en.wikipedia.org/wiki/Moluntha`. The Learn more row that read "Moluntha on Grokipedia" is dropped in the follow-up: Grokipedia says he was killed in 1779, which contradicts the 1786 text. The Wikipedia source stays.
- `Louisville_and_Portland_Canal` (4) → `https://grokipedia.com/page/louisville_and_portland_canal` — the canal around the Falls of the Ohio.
- `Long_Run_Massacre` (4) → `https://grokipedia.com/page/long_run_massacre` — 13 September 1781, Jefferson County.
- `Lincoln_Homestead_State_Park` (4) → `https://grokipedia.com/page/lincoln_homestead_state_park` — the park north of Springfield.
- `Owingsville,_Kentucky` (3) → `https://grokipedia.com/page/owingsville_kentucky` — Bath County seat.
- `Mountain_Homeplace` (3) → `https://grokipedia.com/page/mountain_homeplace` — living-history farm at Paintsville Lake.
- `Jenny_Wiley_State_Resort_Park` (3) → `https://grokipedia.com/page/jenny_wiley_state_resort_park` — the Prestonsburg resort park.
- `James_A._Ramage_Civil_War_Museum` (3) → `https://grokipedia.com/page/james_a._ramage_civil_war_museum` — the Fort Wright museum, including its closure.
- `Frazier_History_Museum` (3) → `https://grokipedia.com/page/frazier_history_museum` — the Louisville museum.
- `Big_Sandy_Heritage_Center` (3) → `https://grokipedia.com/page/big_sandy_heritage_center` — the Pikeville museum.
- `Big_Sandy_Milling_Company` (3) → `https://grokipedia.com/page/big_sandy_milling_company` — the Louisa mill.
- `Battle_of_Paducah` (3) → `https://grokipedia.com/page/battle_of_paducah` — 25 March 1864, Forrest's raid.
- `Battle_of_Lebanon_(Kentucky)` (3) and `Battle_of_Lebanon` (5) → `https://grokipedia.com/page/battle_of_lebanon_kentucky` — 5 July 1863, Morgan's Raid. The unparenthesized Wikipedia slug now redirects to the Kentucky battle, which is this page.
- `Adams_site` (3) → `https://grokipedia.com/page/adams_site` — Mississippian site 15FU4 near Hickman.
- `Wendover_(Hyden,_Kentucky)` (2) → `https://grokipedia.com/page/wendover_hyden_kentucky` — Frontier Nursing Service headquarters, 1925.
- `Washington,_Kentucky` (2) → `https://grokipedia.com/page/washington_kentucky` — Old Washington, now part of Maysville.
- `The_Travelling_Church` (2) → `https://grokipedia.com/page/the_travelling_church` — Lewis Craig's Separate Baptist congregation.
- `Nonhelema` (2) → `https://grokipedia.com/page/nonhelema` — Nonhelema Hokolesqua, Shawnee leader.
- `Joseph_Bowman` (2) → `https://grokipedia.com/page/joseph_bowman` — Clark's second-in-command, 1752–1779.
- `John_Finley_(frontiersman)` (2) → `https://grokipedia.com/page/john_finley_frontiersman` — the trader who brought Boone into Kentucky.
- `James_C._Crow` (2) → `https://grokipedia.com/page/james_c._crow` — the sour-mash distiller.
- `Cornstalk_(Shawnee_leader)` (3, two URL forms) → `https://grokipedia.com/page/cornstalk_shawnee_leader` — Hokoleskwa.
- `Battle_of_Munfordville` (2) → `https://grokipedia.com/page/battle_of_munfordville` — 14–17 September 1862.

Not swapped, and not retried: the known-missing slugs from earlier Mondays (Joseph Desha, John L. Helm, Richard Hawes, Lazarus W. Powell, Ephraim Brank, Thomas Hines, George Nicholas, John Y. Brown born 1835, Joseph Horace Lewis, Whiskey Row, Bernheim Arboretum, Paris Cemetery, Siege of Fort Harrison, Peoria War, Treaty of Sycamore Shoals). Spalding Hall stays on Wikipedia because the Grokipedia date for the building does not match the drive text. Henry Skaggs stays because the biography dates do not match. Fort Jefferson, Hopkins County, and Six Nations stay by the earlier History ruling. William Wells (soldier) stays on Wikipedia as the second source beside the Grokipedia link the Wells pack just added.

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

Cleared: locals / guist-creek. `https://spotonkentucky.com/ky-derby-region/595408/guist-creek-marina-hopes-to-expand-with.html` was HTTP 521 on Nov 30. Today it is HTTP 200, title "Guist Creek Marina hopes to expand with a restaurant — Spot On Kentucky". The marina's own site is also 200.

Still held, not re-argued: story `frankfort-franks-ford-becomes-the-capital`, the EBSCO Research Starters page "Kentucky". It is HTTP 200 again. The fetched page is still the state overview.

New, not changed:

- `Hidden_River_Cave` now serves "Horse Cave, Kentucky" (the city, not the cave).
- `Logan's_Fort` now serves "Stanford, Kentucky" (the city, not the fort).
- `Old_Morrison` now serves "Transylvania University" (the college, not the building).
- `Jacobs_Hall,_Kentucky_School_for_the_Deaf` now serves "Kentucky School for the Deaf" (the school, not the hall).
- story `bagdad-how-a-shelby-county-rail-stop-took-over-consolation`: the word "gristmill" links to `https://grokipedia.com/page/Gristmill`, HTTP 200, the general article on gristmills. It is not the Bagdad mill. Left in place.

Same-subject Wikipedia title changes were read and left. They are not the broader redirects above. Examples: `African_Cemetery_No._2` → "African Cemetery No. 2 (Lexington, Kentucky)", `Battery_Hooper` → "Hooper Battery", `Locust_Grove_(Louisville,_Kentucky)` → "Historic Locust Grove", `Pleasant_Hill,_Kentucky` → "Shaker Village of Pleasant Hill", `Treaty_of_Fort_Stanwix` → "Treaty of Fort Stanwix (1768)", `Kincaid_Mounds` → "Kincaid Mounds State Historic Site", `William_S._Webb` → "William Snyder Webb".

## New pack links kept

Re-checked live. New Grokipedia articles match their anchors (HTTP 200): William Wells (soldier); St. Clair's defeat; Legion of the United States; Battle of Fort Dearborn; Battle of Kenapacomaqua; Brandenburg, Kentucky; Bagdad, Kentucky; Royal Proclamation of 1763; Treaty of Paris (1763); Martha Layne Collins; Governor of Kentucky; Toyota Motor Manufacturing Kentucky; Kentucky in the American Civil War; Gristmill (held, above).

Other new URLs that are on topic and kept: ExploreKYHistory item 46 (Solomon Brandenburg); the Dant KYGenWeb biography (HTTP 200, "KYBiog Bio"); the Pre-Pro Whiskey Men Dant essay; Rufus Putnam's memoirs and Volney's *View of the Soil and Climate* on Archive.org; the 1792 Wabash and Illinois treaty; Hutton's Wells article in the Indiana Magazine of History; the American Battlefield Trust Wells biography; Rennick's Shelby County place-name files; the 1914 Register volume; the NPS "Kentucky Battles" page (`/civilwar/kentucky.htm`); the Dutch Cousins Akers PDF (HTTP 200, a PDF, so the title was empty). The new Commons files retried slowly are HTTP 200 (Heth Township from Brandenburg, the Low Dutch Station marker, the Fort Dearborn attack).

## Notes

- Layers were rebuilt with `KY_LAYER_JSON_DIR=public/data/app` (history 231, museums 94, national 36, war 50, locals 275, bridges 11, industry 103, newspapers 121, parks 46, cemeteries 56, distilleries 55, stories 235). The history count is 231 after #447. Locals went from 276 to 275 when MilkWood was removed. Unrelated rebuild drift was reverted: history county and geocode changes, three industry cross-list text normalizations, story-location coordinate churn, story-photo churn, search-index county text, and home-preview timestamp churn. The committed layer diff is the swapped `website` values, the L&N history URL, the Snowden pension sentence with its period restored, and the MilkWood removal (`place:milkwood` dropped from the search index). `ky-markers-drive` was not touched. `build-story-people` matches the committed `public/data/web/story-people.json`.
- check-ota-types ok, test-ota-types ok, test-grokipedia-links ok, test-grokipedia-learn-more-labels ok, test-markdown-link-parens ok, test-story-markdown ok, test-story-links ok, test-story-people ok, test-pin-cards ok at 124, test-drive-links ok (6,228 expected leg URLs: 200 starts on the 320 byod stops, 0.05° grid mean 31.142 per start; a single random run is a sample, which is why 6,260 and 6,268 both appear), check-generated-diff ok.
- The Moluntha research note's Fort Finney citation moved to Grokipedia with the story. Its Moluntha citation stayed on Wikipedia (`https://en.wikipedia.org/wiki/Moluntha`) and was not a Grokipedia source row. The Dec 1 raw brief still has `https://www.lnrr.org/History.aspx`.
