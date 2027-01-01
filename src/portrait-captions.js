/**
 * Visible caveats for portraits whose identity or date is not settled.
 * Group scenes are the full Commons file; the site square-crops them.
 */
export const PORTRAIT_CAPTIONS = {
  'robert-patterson': 'Attributed portrait',
  'henry-hamilton': 'Attributed portrait',
  'thomas-lincoln': 'Attributed portrait',
  'john-lawson': 'Attributed portrait',
  'john-jolly': 'Attributed portrait',
  cornstalk: 'Imagined posthumous portrait',
  'simon-girty': 'Imagined posthumous portrait',
  'christopher-gist': 'Imagined posthumous portrait',
  'little-turtle': 'Imagined posthumous portrait',
  'la-salle': 'Imagined posthumous portrait',
  attakullakulla: 'Detail from a group scene',
  'alexander-mckee': 'Detail from a group scene',
  'matthew-elliott': 'Detail from a group scene',
  // Dec 1 2026 pack.
  'william-wells': 'Attributed portrait',
  'james-robertson': 'Imagined posthumous portrait',
  pontiac: 'Imagined posthumous portrait',
  'jacques-marquette': 'Imagined posthumous portrait',
}

export function portraitCaption(person) {
  if (!person?.id || person.ai) return ''
  return PORTRAIT_CAPTIONS[person.id] || ''
}

/** Credit line keeps the artist credit and leads with the caveat. */
export function creditWithCaption(person, credit) {
  const caption = portraitCaption(person)
  const text = String(credit || '').trim()
  if (!caption) return text
  if (text === caption || text.startsWith(`${caption}.`) || text.startsWith(`${caption} `)) return text
  return text ? `${caption}. ${text}` : caption
}

/** Hand-written alt text for portraits that need more than the name (illustration briefs). */
export const PORTRAIT_ALTS = {
  'david-rice': 'AI illustration of Father David Rice, Presbyterian minister and founder of Concord Church in Danville, about 1792',
  'walker-daniel': "AI illustration of Walker Daniel, Danville lawyer and Kentucky's first attorney general, about 1784",
  // Portrait sweep batch 1 (canonical faces).
  'thomas-marshall-col': 'Portrait of Col. Thomas Marshall, Virginia surveyor and Buck Pond founder, painted in the 1790s, with graying hair, a dark coat, and a white cravat',
  'hugh-mcgary': 'AI illustration of Hugh McGary, Harrodsburg frontiersman, about 1782',
  'hugh-forbes': 'AI illustration of Hugh Forbes, Scottish-born founder of Mount Sterling, about 1790',
  'daniel-boone': "AI illustration of Daniel Boone in old age, after Chester Harding's 1820 portrait",
  'benjamin-logan': 'AI illustration of Benjamin Logan, Kentucky pioneer and militia general',
  'george-rogers-clark': 'Portrait of George Rogers Clark, engraved by James B. Longacre after John Wesley Jarvis, 1825',
  'john-bradford': 'AI illustration of John Bradford, printer of the Kentucke Gazette',
  moluntha: 'AI illustration of Moluntha, elderly Mekoche Shawnee civil chief, about 1786',
  blackfish: 'AI illustration of Blackfish, Chillicothe Shawnee war chief, about 1778',
  'blue-jacket': 'AI illustration of Blue Jacket (Weyapiersenwah), Shawnee war chief, about 1787; no known likeness exists',
  egushawa: 'AI illustration of Egushawa, Odawa war leader, about 1780',
  'robert-johnson': "AI illustration of Robert Johnson, founder of Johnson's Station, about 1783",
  // Item 69: related-box people and Jack Jouett.
  'john-todd': "AI illustration of John Todd, Kentucky militia colonel, about 1782; no known likeness exists",
  'levi-todd': "AI illustration of Levi Todd, Lexington co-founder and militia officer: a young man with tied-back hair in a brown coat and ruffled shirt, about 1782",
  'john-finley': "AI illustration of John Finley, trader and long hunter who guided Daniel Boone, about 1769",
  'john-hardin': "AI illustration of Col. John Hardin, Kentucky militia officer, about 1790",
  'stephen-trigg': "AI illustration of Colonel Stephen Trigg, killed at Blue Licks: a heavyset, greying man in a brown coat and white cravat, about 1782",
  'john-bowman': "AI illustration of Col. John Bowman of Harrodsburg, about 1779",
  'john-strode': "AI illustration of John Strode, founder of Strode's Station, about 1780",
  'jacob-beam': "AI illustration of Jacob Beam, Kentucky miller and distiller, about 1795",
  'daniel-trabue': "AI illustration of Daniel Trabue of Columbia, Kentucky, about 1805",
  'silas-harlan': "AI illustration of Major Silas Harlan, about 1782",
  'squire-boone': "AI illustration of Squire Boone, long hunter and preacher, about 1780",
  'hancock-taylor': "AI illustration of Hancock Taylor, Virginia surveyor, about 1774",
  'john-holder': "AI illustration of Capt. John Holder, founder of Holder's Station, about 1782",
  'william-hoy': "AI illustration of William Hoy, founder of Hoy's Station, 1780s",
  'william-christian': "AI illustration of Col. William Christian of Virginia, about 1785",
  'isaac-ruddell': "AI illustration of Capt. Isaac Ruddell of Ruddle's Station, about 1780",
  'james-knox': "AI illustration of James Knox, long hunter, about 1770",
  'william-russell-iii': "AI illustration of Gen. William Russell of Kentucky, about 1795",
  'william-whitley': "AI illustration of William Whitley, Kentucky frontiersman, about 1790",
  'michael-stoner': "AI illustration of Michael Stoner, long hunter, about 1774",
  'jack-jouett': "AI illustration of Jack Jouett in profile, based on the silhouette by his son Matthew Harris Jouett",
  // Item 92: canonical faces, no known likeness (Oct 19, 2026).
  'israel-boone': "AI illustration of Israel Boone, son of Daniel Boone, killed at Blue Licks in 1782",
  'jemima-boone': "AI illustration of Jemima Boone, daughter of Daniel Boone, about 1776",
  'ann-logan': "AI illustration of Ann Logan Hardin, daughter of Benjamin Logan, about 1800",
  'burr-harrison': "AI illustration of Burr Harrison, settler at Logan's Fort, about 1777",
  'captain-dick': "AI illustration of Captain Dick, Cherokee leader who met Knox's long hunters, about 1770",
  'doublehead': "AI illustration of Doublehead, Cherokee chief, about 1805",
  'elinipsico': "AI illustration of Elinipsico, Shawnee son of Cornstalk, about 1777",
  'fanny-callaway': "AI illustration of Fanny Callaway, daughter of Richard Callaway, about 1776",
  'george-boone': "AI illustration of George Boone, Daniel Boone's brother and co-founder of Hoy's Station, about 1781",
  'hannah-boone': "AI illustration of Hannah Boone Stewart Pennington, Daniel Boone's sister and Kentucky pioneer",
  'james-boone': "AI illustration of James Boone, Daniel Boone's eldest son, about 1773",
  'jean-baptiste-ducoigne': "AI illustration of Jean-Baptiste Ducoigne, Kaskaskia leader of the Illinois Confederation, about 1780",
  'oconostota': "AI illustration of Oconostota, Overhill Cherokee war chief of Chota, about 1775",
  'path-killer': "AI illustration of Path Killer, Cherokee principal chief, about 1805",
  'pluggy': "AI illustration of Pluggy, Mingo leader, about 1776",
  'scarouady': "AI illustration of Scarouady, Oneida leader at Logstown, about 1752",
  'tanacharison': "AI illustration of Tanacharison, the Half King, Seneca leader at Logstown, about 1752",
  // Nov 20 2026: Treaty of Lancaster (1744) faces (Design PASS, Critiquito).
  canassatego: 'AI illustration of Canassatego, Onondaga speaker for the Six Nations at Lancaster in 1744, in a linen trade shirt with a silver gorget',
  tachanoontia: 'AI illustration of Tachanoontia, Onondaga speaker at Lancaster in 1744, in a red wool matchcoat and calico shirt',
  'conrad-weiser': 'AI illustration of Conrad Weiser, Pennsylvania interpreter at Lancaster in 1744, in a plain brown coat',
  'william-beverley': 'AI illustration of William Beverley, Virginia commissioner at Lancaster in 1744, in a powdered wig and claret coat',
  'the-glass': "AI illustration of The Glass, Cherokee chief, about 1805",
  // Cleared follow-up (not Item 92), Oct 2026. Will Emery is v2.
  'nonhelema': "AI illustration of Nonhelema, Shawnee Chalakatha chief and diplomat, about 1786",
  'will-emery': "AI illustration of Captain Will Emery, Shawnee-aligned leader who met Daniel Boone in 1769",
  // Likeness batch 2, waves 1–3 (Oct 2026). All v1, none-known.
  'abraham-owen': "AI illustration of Abraham Owen, Kentucky militia colonel, about 1811",
  'andrew-lewis': "AI illustration of Andrew Lewis, Virginia colonel at Point Pleasant, about 1774",
  'james-estill': "AI illustration of Capt. James Estill, Kentucky militia, about 1782",
  'joseph-bowman': "AI illustration of Maj. Joseph Bowman, Illinois campaign, about 1778",
  'john-stuart': "AI illustration of John Stuart, British southern Indian superintendent, about 1768",
  'george-nicholas': "AI illustration of George Nicholas, Kentucky constitution framer, about 1792",
  'jemima-suggett-johnson': "AI illustration of Jemima Suggett Johnson of Bryan's Station, about 1782",
  'jones-hoy': "AI illustration of Jones Hoy as a boy at Hoy's Station, about 1782",
  'matthew-arbuckle': "AI illustration of Matthew Arbuckle Sr., Fort Randolph commander, about 1777",
  'matthew-walton': "AI illustration of Matthew Walton, Kentucky congressman, about 1803",
  'nathaniel-gist': "AI illustration of Nathaniel Gist, Revolutionary colonel at Canewood, about 1793",
  'peter-hildebrand': "AI illustration of Peter Hildebrand, Cherokee removal detachment conductor, about 1838",
  'william-campbell': "AI illustration of William Campbell, Kings Mountain commander, about 1780",
  'william-fleming': "AI illustration of Col. William Fleming, physician-soldier, about 1780",
  'william-preston': "AI illustration of William Preston, Fincastle surveyor, about 1772; no known likeness exists",
  // River Raisin: modeled on the Earl oil, c. 1817. A real likeness exists.
  'james-winchester': 'AI illustration of Brig. Gen. James Winchester, about age 60 at River Raisin, 1813, modeled on the Ralph E.W. Earl portrait',
  // Susannah Hart Shelby v1 (Oct 2026). None-known.
  'susannah-shelby': 'AI illustration of Susannah Hart Shelby, Kentucky first First Lady, about 1792–95',
  'george-garvin-brown': 'Portrait photograph of George Garvin Brown, founder of Brown-Forman, about 1905',
  // Approvals 111: Rice Wave 1 (Oct 2026). All v1, none-known.
  'abraham-lincoln-capt': "AI illustration of Capt. Abraham Lincoln, the president's grandfather, about 1784",
  'henry-bird': 'AI illustration of Henry Bird, British officer on the 1780 Kentucky expedition; no known likeness exists',
  'robert-tyler': 'AI illustration of Robert Tyler, co-founder of Tyler Station, about 1781',
  'william-caldwell': "AI illustration of Capt. William Caldwell of Butler's Rangers, about 1782",
  'edward-worthington': "AI illustration of Edward Worthington, founder of Worthington's Fort, about 1780",
  // Nov 5 2026 batch. Dunmore and Ballard are modeled on known likenesses; the rest are none-known.
  'thomas-walker': 'AI illustration of Dr. Thomas Walker, physician and explorer of Cumberland Gap, about 1750',
  'lord-dunmore': 'AI illustration of John Murray, 4th Earl of Dunmore, royal governor of Virginia, modeled on the Sir Joshua Reynolds portrait of 1765',
  'thomas-bullitt': "AI illustration of Capt. Thomas Bullitt, surveyor of Bullitt's Lick, about 1773",
  'mary-draper-ingles': 'AI illustration of Mary Draper Ingles after her 1755 escape through Kentucky, about age 23',
  'jenny-wiley': 'AI illustration of Jenny Wiley after her 1789 escape from captivity, about age 29',
  'nathaniel-hart': 'AI illustration of Capt. Nathaniel Hart, Transylvania Company proprietor, about 1775',
  'william-calk': 'AI illustration of William Calk, diarist of the 1775 journey into Kentucky, about age 35',
  'bland-ballard': 'AI illustration of Bland W. Ballard in late life, modeled on the portrait in Kentucky Ante-Bellum Portraiture',
  'john-donelson': 'AI illustration of Col. John Donelson, surveyor, about 1771',
  'chief-paduke': 'AI illustration of Chief Paduke, legendary Chickasaw namesake of Paducah',
  // Nov 6 2026. None-known. Studio/History alts.
  'catherine-spears-carpenter': 'AI illustration: imagined portrait of Catherine Spears Carpenter, rural Kentucky farm woman associated with an 1818 Casey County mash-recipe sheet. No likeness survives.',
  'ebenezer-zane': 'AI illustration: imagined portrait of Col. Ebenezer Zane, who cut Zane’s Trace in 1796–97. No likeness survives.',
  'tomepomehala': 'AI illustration: imagined portrait of Tomepomehala, a Native guide on Zane’s Trace in 1796–97. No likeness survives.',
  // Frederick Stitzel v1 (Nov 6 2026). None-known; not E. H. Taylor Jr.
  'frederick-stitzel': 'AI illustration: imagined portrait of Frederick Stitzel, Louisville distiller who patented barrel warehouse racks in 1879. No likeness in the public domain is cleared for use.',
  // Nov 6 2026 v1 faces. None-known. Inline only; the Photos sidebar stays the topic image.
  'basil-hayden': 'AI illustration: imagined portrait of Basil Hayden Sr., Maryland Catholic settler and distiller, in the 1780s. No known likeness exists.',
  'jacob-spears': 'AI illustration: imagined portrait of Jacob Spears, early Bourbon County distiller, about 1794. No known likeness exists.',
  'ann-mcginty': 'AI illustration: imagined portrait of Ann McGinty, who brought a spinning wheel to Harrodstown in 1775. No known likeness exists.',
  'william-hubbell': 'AI illustration: imagined portrait of Capt. William Hubbell, Ohio River flatboat captain, 1791. No known likeness exists.',
  'henry-mckenna': 'AI illustration: imagined portrait of Henry McKenna, Fairfield distiller, about 1855. No known likeness exists.',
  // Nov 20 2026 (#436). AI portrait v1, History CLEAR. None-known; not the Kings Mountain william-campbell.
  'william-campbell-muhlenberg': "AI illustration: imagined portrait of Col. William Campbell of Muhlenberg County, founder of Greenville, as a frontier Kentucky landowner and militia colonel about 1795–1800, in a plain wool coat, waistcoat and linen neckcloth; no known likeness exists.",
  // Nov 20 2026 (#436). AI portrait render v3, History CLEAR. Imagined in life; never the remains.
  'woman-from-short-cave': "AI illustration: imagined portrait of the Woman from Short Cave, an older Native woman of the prehistoric Eastern Woodlands, in deerskin and woven cloth, with a feather in her hair and bead and pendant necklaces; no known likeness exists.",
  // Nov 20 2026 (#436 round 3). AI portraits, History CLEAR + Design PASS. None-known.
  'mary-ann-castleman': "Imagined oil-style portrait of Mary Ann Breckinridge Castleman as a young woman about 1811–16, in a grey Empire gown with a muslin chemisette; no known likeness exists",
  'david-castleman': "Imagined oil-style portrait of David Castleman about 1816, in a dark high-collared tailcoat and tall white neckcloth; no known likeness exists",
  'james-craig-greenville': "Imagined oil-style portrait of James Craig of Greenville about 1800, grey hair queued, in a worn brown coat and mustard waistcoat; no known likeness exists",
  'samuel-russell-greenville': "Imagined oil-style portrait of Samuel Russell, Greenville's first postmaster, in a plum tailcoat and white neckcloth; no known likeness exists",
  'tabitha-campbell-greenville': "Imagined oil-style portrait of Tabitha Campbell about 1800, in a muslin cap, white fichu and dark green gown; no known likeness exists",
  'philip-kennerly': "Imagined oil-style portrait of Methodist preacher Philip Kennerly about 1815, long straight hair, plain black coat and white stock; no known likeness exists",
  'william-v-cromwell': "Imagined oil-style portrait of horse breeder William V. Cromwell about 1851, with greying side-whiskers and a brown frock coat; no known likeness exists",
  'edward-p-gaines': "Imagined oil-style portrait of Scott County stockman Edward P. Gaines about 1855, in a black frock coat and bow tie; no known likeness exists",
  'isaac-byrd': "Imagined oil-style portrait of horseman Isaac Byrd about 1857, in a work jacket, vest and blue neckerchief; no known likeness exists",
  'edward-braddock': "Imagined oil-style portrait of Maj. Gen. Edward Braddock about 1755, in a scarlet British general's coat with blue facings and crimson sash; no known likeness exists",
  'peter-chartier': "Imagined oil-style portrait of Pekowi Shawnee leader and trader Peter Chartier about 1745, in a linen trade shirt with silver brooches and a blue stroud blanket; no known likeness exists",
  // Nov 20 2026 (#436). AI portrait render v1, History CLEAR. None-known.
  'john-dennis-greenville': "AI illustration of John Dennis, Muhlenberg County tavern keeper at whose house the county's first court met in 1799; no known likeness exists.",
  // Nov 20 2026 (#436). Horse series, AI portrait render v1, History CLEAR. No sourced period likeness.
  // Nov 20 2026 (#436). Horse series, AI portrait render v2, History CLEAR. Sire of gaines-denmark.
  'denmark-1839': "AI illustration of Denmark, the brown Thoroughbred stallion foaled in 1839 who became the foundation sire of the American Saddlebred, standing in a Kentucky pasture; no known likeness exists.",
  'gaines-denmark': "AI illustration: imagined portrait of Gaines' Denmark, a black saddle-type stallion with two white hind socks, standing in profile in the manner of 1850s American horse painting; no known likeness exists.",
  // Nov 27 2026 pack. AI portraits v1, Studio WIRE GO + Critiquito Design PASS. None-known.
  'isaac-hite': "Illustrated portrait of Isaac Hite, Virginia-born surveyor and builder of Cave Spring, in 1780s frontier coat and waistcoat with a surveyor's compass; no known likeness exists",
  'zachariah-cox': 'Illustrated portrait of Zachariah Cox, Georgia surveyor and land speculator who planned Smithland, in a 1790s dark coat and cravat before a river landing; no known likeness exists',
  'john-smith-smithland': 'Illustrated portrait of Capt. John Smith, the 1790s river frontiersman for whom Smithland is named, in a hunting shirt and felt hat by the river; no known likeness exists',
  'jared-brooks': 'Illustrated portrait of Jared Brooks, the Louisville man who measured the 1811–12 New Madrid earthquakes, in an 1810s tailcoat beside a frame of hanging pendulums; no known likeness exists',
  'james-harrod': "Illustrated portrait of James Harrod, Pennsylvania frontiersman who founded Harrod's Town in 1774, in a fringed hunting shirt and wool cap beside a half-built log cabin; no known likeness exists",
  'h-t-duncan': 'Illustrated portrait of Maj. H. T. Duncan, Bluegrass breeder of Grey Eagle, in a green tailcoat before a pasture with a grey colt; no known likeness exists',
  'a-l-shotwell': 'Illustrated portrait of A. L. Shotwell, Kentucky owner of Grey Eagle in 1839, in a navy tailcoat at a racecourse rail; no known likeness exists',
  'daniel-dugger': 'Illustrated portrait of Daniel Dugger, Brunswick County, Virginia, breeder of Wagner, in a brown coat before a pasture with a chestnut colt; no known likeness exists',
  'john-campbell-baltimore': 'Illustrated portrait of John Campbell of Baltimore, owner of Wagner in 1839, in a black coat and red waistcoat in a city drawing room; no known likeness exists',
  'stephen-welch': 'Illustrated portrait of Stephen Welch, the jockey who rode Grey Eagle at Oakland in 1839, in a blue silk cap and jacket; no known likeness exists',
  // Dec 1 2026 Bagdad expansion. AI portraits v1, History CLEAR + Design PASS. None-known.
  'richard-radford': "Richard Radford, Bagdad's first postmaster in 1861, imagined on the depot platform beside stacked grain sacks; no known likeness exists",
  'reuben-w-hawkins': "Reuben W. Hawkins, Consolation's first postmaster in 1849, imagined at the counter of a crossroads store and post office; no known likeness exists",
  // Dec 1 2026 portrait/source fix-up (PR #445). AI portraits, History CLEAR + Design PASS. None-known.
  'robert-moore': "Robert Moore, a founder of Bowling Green who gave land for its first courthouse in 1798, imagined in a settler's coat; no known likeness exists",
  'george-moore': "George Moore, who with his brother Robert gave Bowling Green its courthouse ground, imagined in shirtsleeves and waistcoat; no known likeness exists",
  'william-trent': "William Trent, a Pennsylvania trader with a storehouse at Lower Shawneetown, imagined in a mid-1700s frock coat; no known likeness exists",
  'jacob-drennon': "Jacob Drennon, who claimed Drennon's Lick in 1773, imagined in a long hunter's shirt; no known likeness exists",
  'matthew-bracken': "Matthew Bracken, Jacob Drennon's companion at the lick in 1773, imagined in frontier dress; no known likeness exists",
  'william-dudley-col': "Col. William Dudley, the Kentucky militia colonel at Fort Meigs in 1813, imagined in an officer's coat; no known likeness exists",
  'sally-lewis-clay': "Sally Lewis, who married Green Clay in 1795 and kept house at Clermont, imagined in a high-waisted gown; no known likeness exists",
  'valentine-stone': "Valentine Stone, who opened the Kentucky River crossing later called Clay's Ferry, imagined as a river settler; no known likeness exists",
  // Dec 4 2026 pack. Studio AI portraits v1, approved via CoS 7:02 AM ET; History CLEAR. None-known.
  'alexander-scott-bullitt': "Alexander Scott Bullitt, who bought Oxmoor in 1787 and became Kentucky's first lieutenant governor, imagined in a Federal-era coat and cravat around 1800; no known likeness exists",
  'priscilla-christian-bullitt': "Priscilla Christian Bullitt, daughter of Col. William Christian and wife of Alexander Scott Bullitt, imagined in a linen cap and fichu around 1790; no known likeness exists",
  'john-ware': "John Ware, the Revolutionary War officer whose 2,000-acre grant became Oxmoor, imagined in a Continental officer's blue and buff coat; no known likeness exists",
  'benjamin-sebastian': "Benjamin Sebastian, who sold the western Ware tract to Bullitt in 1787 and later sat on the Court of Appeals, imagined in profile in a lawyer's dark coat; no known likeness exists",
  'william-hardin-indian-bill': "Capt. William \"Indian Bill\" Hardin, the heavy-set founder of Hardin's Fort in 1780, imagined in a plain brown coat around 1800; no known likeness exists",
  'christopher-bush': "Christopher Bush, one of the builders of Hardin's Fort in 1780, imagined in a fringed linen hunting shirt; no known likeness exists",
  'sinclair-hardin': "Sinclair Hardin, William Hardin's young cousin on the 1779 exploring party, imagined in a blue linen hunting shirt; no known likeness exists",
  'james-jolly': "James Jolly, a seventeen-year-old newcomer at Hardin's Fort, imagined in profile in a homespun shirt; no known likeness exists",
  'john-harper-nantura': "John Harper, who bred and trained Longfellow at Nantura farm near Midway, imagined at about seventy in a frock coat around 1871; no known likeness exists",
  'william-kincheloe': "Capt. William Kincheloe, a leader of Kincheloe's Station in the early 1780s, imagined in a fringed hunting coat and red sash; no known likeness exists",
  'charles-polke': "Charles Polke, the claimant for whom Kincheloe's Station was later called Polke's Station, imagined in a plain wool coat; no known likeness exists",
  'benjamin-polk': "Benjamin Polk, who built a fort on Simpson's Creek near Kincheloe's Station, imagined in profile in a linen hunting shirt; no known likeness exists",
  'mrs-polk': "Mrs. Polk, a settler taken captive in 1782 and later freed through Detroit, imagined in a linen cap and checked kerchief; no known likeness exists",
  'john-d-wickliffe': "Capt. John D. Wickliffe of Bardstown, Union cavalry veteran and local historian who died in 1923, imagined in old age in a dark three-piece suit and stiff collar; no known likeness exists",
  'roger-griswold': "Roger Griswold, the Connecticut Federalist congressman who caned Matthew Lyon on the House floor in 1798, imagined in a dark high-collared coat and white stock; no known likeness exists",
  'david-walker-eddyville': "David Walker, the Logan County man who laid out Eddyville's lots on the Cumberland in 1798, imagined in a plain brown coat and linen neckcloth; no known likeness exists",
  'chittenden-lyon': "Chittenden Lyon, Eddyville merchant and Kentucky congressman for whom Lyon County is named, imagined around 1830 in a black frock coat and white stock; no known likeness exists",
  'william-irvine-madison': "Col. William Irvine, Madison County pioneer wounded at Estill's Defeat in 1782, imagined around 1800 in a dark blue coat and white stock; no known likeness exists",
  'christopher-irvine': "Capt. Christopher Irvine, Madison County militia captain killed on Logan's 1786 expedition, imagined in a fringed linen hunting shirt with powder-horn strap; no known likeness exists",
  'joseph-proctor': "Joseph Proctor, the frontiersman who covered the retreat at Estill's Defeat in 1782, imagined in a blue hunting shirt with rifle sling; no known likeness exists",
  'james-ripy': "James Ripy, Irish-born Lawrenceburg grocer and Tyrone distillery partner, imagined around 1865 with a grey chin-beard and black cravat; no known likeness exists",
  'thomas-beebe-ripy': "Thomas Beebe Ripy, the Tyrone distiller who built the T. B. Ripy House in 1888, imagined with a full moustache and watch chain; no known likeness exists",
  'w-h-mcbrayer': "W. H. McBrayer, the Anderson County distiller who co-owned the Tyrone plant in 1869, imagined with a full beard and brown frock coat; no known likeness exists",
  'james-p-ripy': "Col. James P. Ripy, Confederate veteran who bought Old Hickory Springs Distillery in 1888, imagined in profile with a grey goatee and bow tie; no known likeness exists",
  'samuel-holden-parsons': "Gen. Samuel Holden Parsons, U.S. commissioner at the 1786 Treaty of Fort Finney, imagined in a Continental general's blue and buff coat; no known likeness exists",
  'walter-finney': "Maj. Walter Finney, whose company built Fort Finney in 1785, imagined in a 1780s U.S. Army blue coat with red facings; no known likeness exists",
  'kekewepelethy': "Kekewepelethy (Captain Johnny), Shawnee war chief who spoke at Fort Finney in 1786, imagined with a feathered scalp-lock, silver gorget and red trade blanket; no known likeness exists",
  'aweecony': "Aweecony, Shawnee war chief who came with Moluntha to Fort Finney in 1786, imagined in profile in a striped trade-cloth headwrap and green blanket; no known likeness exists",
  'jean-du-charleville': "Jean du Charleville, the French trader who lived in a deserted Shawnee fort near French Lick around 1710, imagined in a blanket capot; no known likeness exists",
  'jacques-marquette': 'Imagined posthumous portrait of Jacques Marquette',
  // Dec 11 2026 pack. Studio AI portraits v1, History CLEAR + Design PASS. None-known.
  'david-leitch': "David Leitch, Revolutionary War major and founder of Leitch's Station, imagined around 1789 with curly dark hair, a loose white cravat and a green frontier coat; no known likeness exists",
  'william-hudspeth': "William Hudspeth, the Simpson County landowner who sold the land for Franklin in 1819, imagined in a plain waistcoat and short coat; no known likeness exists",
  'john-simpson': "Capt. John Simpson, Shelby County lawyer, Speaker of the Kentucky House and namesake of Simpson County, imagined around 1811 in a dark civilian coat and white stock; no known likeness exists",
  'josiah-downing': "Josiah Downing, the horseman sent to ride Mambrino Chief from New York to Ashland in 1854, imagined in a plain wool coat and brimmed felt hat; no known likeness exists",
  'thomas-henderson': "Rev. Thomas Henderson, Baptist minister and first superintendent of the Choctaw Academy, imagined around 1830 in a black coat and white collar; no known likeness exists",
  'julia-chinn': "Julia Chinn, who managed Richard M. Johnson's Blue Spring plantation where the Choctaw Academy stood, imagined around 1825 in a white head wrap and plain dark dress; no known likeness exists",
  // Dec 15 2026 pack. Studio AI portraits v1. None-known.
  'samuel-burks': "Samuel Burks, the landowner on whose land Burkesville was laid out in 1798, imagined in a homespun shirt, waistcoat and plain coat; no known likeness exists",
  'jack-beam': "Jack Beam, the Nelson County distiller who founded Early Times, imagined around 1870 in shirtsleeves and a dark vest; no known likeness exists",
  'a-g-nall': "A. G. Nall, Jack Beam's partner in the Early Times whiskey business, imagined around 1863 in a dark frock coat and cravat; no known likeness exists",
  // Dec 18 2026 pack. AI portraits v1. None-known.
  'william-vance': "William Vance, co-founder and namesake of Vanceburg on the Ohio River in 1797, imagined as a weathered man with dark hair tied back, in an open white shirt, tan waistcoat and brown coat, head turned to the left; no known likeness exists",
  'joseph-baird': "Joseph Baird, co-founder of Vanceburg in 1797, imagined with wavy blond hair to his shoulders, in an open-collared white shirt and a dark waistcoat with brass buttons, facing forward; no known likeness exists",
  'jacob-myers': "Jacob Myers, the German-born ironmaster who built the Bourbon Iron Works in 1791, imagined with dark wavy hair graying at the temples, in a white cravat and a dark high-collared double-breasted coat, looking up to the right; no known likeness exists",
  'john-cockey-owings': "John Cockey Owings, Maryland-born merchant and partner in the Bourbon Iron Works, imagined around 1791 with gray hair tied back, in a white stock and jabot and a navy double-breasted coat with brass buttons, turned slightly left; no known likeness exists",
  'thomas-dye-owings': "Thomas Dye Owings, Kentucky ironmaster and War of 1812 militia colonel, imagined around 1812 with reddish-brown hair and sideburns, in a high white collar, black cravat, brown waistcoat and dark coat, looking to the right; no known likeness exists",
  'memeskia': "Memeskia, the Miami chief known as Old Briton who led Pickawillany until 1752, imagined with two long braids tied with red cloth, a silver earring and crescent gorget, a white shirt, and blue and red trade blankets, looking to the left; no known likeness exists",
  'charles-michel-de-langlade': "Charles Michel de Langlade, the Odawa-French trader and militia officer who led the 1752 raid on Pickawillany, imagined as a young man with long dark curly hair, in an open white shirt, a blue hooded coat and a red patterned sash across his chest; no known likeness exists",
  'george-croghan': "George Croghan, the Irish-born frontier trader who established the English post at Pickawillany, imagined with reddish hair tied back, in a white neckcloth, buff waistcoat and brown coat with a broad collar, turned left and looking toward the viewer; no known likeness exists",
  // Dec 19 2026 backlog. Studio AI portraits v1. None-known.
  'james-mcgready': "James McGready, Presbyterian revival preacher of the Logan County meetings of 1800, imagined as a solemn man with dark wavy hair swept back, in a plain black coat and waistcoat and a white neckcloth, facing the viewer; no known likeness exists",
  'john-stewart': "John Stewart, Daniel Boone's hunting companion in Kentucky in 1769, imagined as a lean frontiersman in a low-crowned dark felt hat and a fringed tan hunting shirt with a leather strap across his chest, hair tied back, turned to the right and looking to the right; no known likeness exists",
  'kasper-mansker': "Kasper Mansker, long hunter of the Kentucky and Cumberland country, imagined as a young man with short fair hair, in a blue-gray jacket with brass buttons over an open linen shirt, a leather pouch strap across his chest, turned to the right and looking to the right, with autumn woods behind him; no known likeness exists",
  'gabriel-arthur': "Gabriel Arthur, the young English servant of Abraham Wood who traveled beyond the mountains in 1673-74, imagined as a youth with shoulder-length wavy auburn hair, in a plain brown wool doublet with small buttons and a white linen collar, turned to the left and looking to the left; no known likeness exists",
  'abraham-wood': "Abraham Wood, Virginia trader and militia officer at Fort Henry, imagined as an older man with shoulder-length gray hair and a gray mustache, in a dark buttoned coat and a white linen collar with two hanging bands, turned slightly left and looking toward the viewer; no known likeness exists",
  // Dec 22 2026 pack. AI portraits v1. None-known.
  'richard-j-munford': "Richard J. Munford, Virginian landowner who laid out Munfordville in 1816, imagined as a clean-shaven man in his forties with dark wavy hair, in a dark navy coat, buff waistcoat and white cravat, turned to the left and looking to the left; no known likeness exists",
  'thomas-b-munford': "Thomas B. Munford, Kentucky frontier innkeeper who built the Old Munford Inn in 1810, imagined with short sandy-brown hair and sideburns, in a brown wool coat over a dark waistcoat and white linen neckcloth, turned to the right and looking to the right; no known likeness exists",
  'john-dowling': "John Dowling, Irish-born cooper and Anderson County bourbon distiller, imagined as a man in his fifties with silver-streaked dark hair and a full mustache, in a dark charcoal suit, vest, white collar and dark tie, facing the viewer; no known likeness exists",
  'thomas-kyle': "Dominie Thomas Kyle, first pastor of Old Mud Meeting House in Mercer County, imagined as a solemn man in his fifties with graying hair combed back, in a plain black clerical coat and waistcoat with a white linen neckcloth, turned slightly right and looking toward the viewer; no known likeness exists",
  // Dec 22 2026 pack. Real ca. 1902 photograph, published-source exception (not Commons).
  'mary-dowling': "Photograph of Mary Dowling, ca. 1902: a sepia portrait of the Lawrenceburg bourbon distiller with light hair swept up, in a dark dress with a wide V neckline, looking slightly to the left",
  'william-augustus-duke-of-cumberland': 'Prince William Augustus, Duke of Cumberland, in Garter robes, painted by Joshua Reynolds in 1764',
  // Dec 25 2026 pack. AI portraits v1. None-known.
  'joshua-jones': "AI illustration of Joshua Jones, Revolutionary War veteran and surveyor who laid out Monticello in 1801, in an early 1800s wool coat and waistcoat; no known likeness exists",
  'eli-jordan': "AI illustration of Eli Jordan, Lexington Thoroughbred trainer who apprenticed Isaac Burns Murphy, in an 1870s wool sack coat and waistcoat; no known likeness exists",
  'old-tassel': "AI illustration of Old Tassel, First Beloved Man of the Cherokee Nation and lead negotiator of the 1785 Treaty of Hopewell, in a linen trade shirt and dark mantle; no known likeness exists",
  // Dec 29 2026 pack. AI portraits v1. None-known.
  'major-john-gray': "AI illustration of Major John Gray, stagecoach operator who laid out Elkton's trapezoid public square in 1820, in an early 1820s wool tailcoat and buff waistcoat; no known likeness exists",
  'robert-samuels': "AI illustration of Robert Samuels, Revolutionary War veteran and pioneer Nelson County distiller, in an early 1800s dark wool coat and linen shirt; no known likeness exists",
  't-w-samuels': "Nineteenth-century photograph of Taylor William Samuels, Nelson County high sheriff and founder of the Deatsville commercial distillery, an older man with thinning light hair and a white beard, in a dark suit and white shirt",
  'w-i-samuels': "AI illustration of W. I. Samuels, partner in T. W. Samuels & Son at Deatsville, in a late 1800s wool sack coat and waistcoat; no known likeness exists",
  'leslie-b-samuels': "AI illustration of Leslie B. Samuels, manager of the Deatsville distillery through the 1909 fire and 1933 rebuild, in an early 1900s dark wool suit; no known likeness exists",
  'john-wade-jr': "AI illustration of John Wade Jr., survivor of the April 1, 1793 Morgan's Station raid in Montgomery County, in an early 1800s homespun wool coat; no known likeness exists",
  'john-d-shane': "AI illustration of Reverend John D. Shane, Presbyterian minister and collector of Kentucky frontier oral histories, in a mid-1800s clerical frock coat; no known likeness exists",
  // Jan 1 2027 pack. AI portraits v1. None-known.
  'michael-cassidy': "AI illustration of Michael Cassidy, Irish-born Revolutionary War veteran and founder of Cassidy Station near Flemingsburg, in a late 1780s dark wool coat and linen neck cloth; no known likeness exists",
  'dorinda-cassidy': "AI illustration of Dorinda Cassidy, daughter of Michael Cassidy, in an early 1800s high-waisted dress and shawl; no known likeness exists",
  'abraham-leforge': "AI illustration of Abraham LeForge, Fleming County miller who had a gristmill on Fleming Creek by 1798, in a dark coat and waistcoat; no known likeness exists",
  'ayres-leforge': "AI illustration of Ayres LeForge, son of Abraham LeForge and husband of Dorinda Cassidy, in an early 1800s brown wool coat; no known likeness exists",
  'hugh-white': "Portrait of Gen. Hugh White of Manchester, Clay County, by Matthew Harris Jouett",
  'james-cambron': "AI illustration of James Cambron, avocational archaeologist who named the Savage Cave point in 1975, in a 1970s khaki shirt; no known likeness exists",
  'puckeshinwau': "AI illustration of Puckeshinwau, Kispoko Shawnee war chief and father of Tecumseh, with roached hair and a trade-cloth shirt; no known likeness exists",
  'jack-keene': "AI illustration of Jack Keene, horseman who built the private track that became Keeneland, in a 1920s tweed suit and flat cap; no known likeness exists",
  'hal-price-headley': "AI illustration of Hal Price Headley, first president of the Keeneland Association, an older man with glasses in a dark suit, based on a 1960 photograph",
  'jack-westrope': "AI illustration of Jack Westrope, the jockey who rode Fencing to win the first Blue Grass Stakes at Keeneland in 1937, smiling in a jockey cap and racing silks, based on a 1937 photograph",
  'fencing-horse': "AI illustration of Fencing, the Thoroughbred that won the first Blue Grass Stakes at Keeneland in April 1937, a bay horse standing in a paddock; no known likeness exists",
}

export function portraitAlt(person) {
  if (person?.id && Object.hasOwn(PORTRAIT_ALTS, person.id)) return PORTRAIT_ALTS[person.id]
  const name = person?.name || ''
  if (person?.ai) return `AI illustration of ${name}`
  const caption = portraitCaption(person)
  if (caption) return `${caption} of ${name}`
  return `Portrait of ${name}`
}

/** AI portrait credit text: always 'AI illustration · Kentucky History Drive' (plus any note). */
export function aiCreditText(person) {
  const c = String(person?.credit || 'Kentucky History Drive')
  return /^AI illustration\b/i.test(c) ? c : `AI illustration · ${c}`
}

/** Escaped credit HTML with the site name in a nowrap span, so the credit wraps cleanly at 390. */
export function creditHtml(text, esc) {
  const site = 'Kentucky History Drive'
  const s = String(text || '')
  // Keep 'no known likeness exists' on its own unbroken line after 'Drive;'.
  const note = '; no known likeness exists'
  const body = s.endsWith(note) ? s.slice(0, -note.length) : s
  const tail = body === s ? '' : '; <span class="story-portrait-note">no known likeness exists</span>'
  const at = body.indexOf(site)
  if (at < 0) return esc(body) + tail
  return `${esc(body.slice(0, at))}<span class="credit-site">${esc(site)}</span>${esc(body.slice(at + site.length))}${tail}`
}
