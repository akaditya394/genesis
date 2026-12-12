/**
 * Every citation on the site points here. In any content string, {src:hublin2017,green2010}
 * becomes a numbered link to this list. Add a source once, cite it anywhere.
 */
export interface Source { id: string; cite: string; url: string; topic: 'Origins' | 'History' | 'Present' | 'Future' | 'Mind' }

const doi = (d: string) => 'https://doi.org/' + d

export const SOURCES: Source[] = [
  // Origins
  { id: 'planck', topic: 'Origins', cite: 'Planck Collaboration (2020). Planck 2018 results VI: Cosmological parameters. Astronomy & Astrophysics 641.', url: doi('10.1051/0004-6361/201833910') },
  { id: 'b2fh', topic: 'Origins', cite: 'Burbidge, Burbidge, Fowler & Hoyle (1957). Synthesis of the Elements in Stars. Reviews of Modern Physics 29.', url: doi('10.1103/RevModPhys.29.547') },
  { id: 'betts2018', topic: 'Origins', cite: 'Betts et al. (2018). Integrated genomic and fossil evidence illuminates life’s early evolution. Nature Ecology & Evolution 2.', url: doi('10.1038/s41559-018-0644-x') },
  { id: 'smithsonian', topic: 'Origins', cite: 'Smithsonian National Museum of Natural History. What Does It Mean to Be Human?', url: 'https://humanorigins.si.edu/' },
  { id: 'hublin2017', topic: 'Origins', cite: 'Hublin et al. (2017). New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens. Nature 546.', url: doi('10.1038/nature22336') },
  { id: 'harmand2015', topic: 'Origins', cite: 'Harmand et al. (2015). 3.3-million-year-old stone tools from Lomekwi 3, West Turkana, Kenya. Nature 521.', url: doi('10.1038/nature14464') },
  { id: 'green2010', topic: 'Origins', cite: 'Green et al. (2010). A Draft Sequence of the Neandertal Genome. Science 328.', url: doi('10.1126/science.1188021') },
  { id: 'mcbrearty2000', topic: 'Origins', cite: 'McBrearty & Brooks (2000). The revolution that wasn’t. Journal of Human Evolution 39.', url: doi('10.1006/jhev.2000.0435') },
  { id: 'henshilwood2002', topic: 'Origins', cite: 'Henshilwood et al. (2002). Emergence of Modern Human Behavior: Middle Stone Age Engravings from South Africa. Science 295.', url: doi('10.1126/science.1067575') },
  { id: 'sulawesi2026', topic: 'Origins', cite: 'Griffith University (2026). World’s oldest rock art found in Sulawesi: a hand stencil at least 67,800 years old (reported in Nature, January 2026).', url: 'https://www.eurekalert.org/news-releases/1112900' },
  { id: 'clarkson2017', topic: 'Origins', cite: 'Clarkson et al. (2017). Human occupation of northern Australia by 65,000 years ago. Nature 547.', url: doi('10.1038/nature22968') },
  { id: 'bennett2021', topic: 'Origins', cite: 'Bennett et al. (2021). Evidence of humans in North America during the Last Glacial Maximum. Science 373.', url: doi('10.1126/science.abg7586') },
  { id: 'nielsen2017', topic: 'Origins', cite: 'Nielsen et al. (2017). Tracing the peopling of the world through genomics. Nature 541.', url: doi('10.1038/nature21347') },
  { id: 'wilmshurst2011', topic: 'Origins', cite: 'Wilmshurst et al. (2011). High-precision radiocarbon dating shows recent and rapid initial human colonization of East Polynesia. PNAS 108.', url: doi('10.1073/pnas.1015876108') },
  // History
  { id: 'dietrich2012', topic: 'History', cite: 'Dietrich et al. (2012). The role of cult and feasting in the emergence of Neolithic communities. Antiquity 86.', url: doi('10.1017/S0003598X00047840') },
  { id: 'larson2014', topic: 'History', cite: 'Larson et al. (2014). Current perspectives and the future of domestication studies. PNAS 111.', url: doi('10.1073/pnas.1323964111') },
  { id: 'mummert2011', topic: 'History', cite: 'Mummert et al. (2011). Stature and robusticity during the agricultural transition. Economics & Human Biology 9.', url: doi('10.1016/j.ehb.2011.03.004') },
  { id: 'met', topic: 'History', cite: 'The Metropolitan Museum of Art. Heilbrunn Timeline of Art History.', url: 'https://www.metmuseum.org/toah/' },
  { id: 'bm', topic: 'History', cite: 'The British Museum. Collection online.', url: 'https://www.britishmuseum.org/collection' },
  { id: 'koch2019', topic: 'History', cite: 'Koch et al. (2019). Earth system impacts of the European arrival and Great Dying in the Americas after 1492. Quaternary Science Reviews 207.', url: doi('10.1016/j.quascirev.2018.12.004') },
  { id: 'slavevoyages', topic: 'History', cite: 'SlaveVoyages. Trans-Atlantic Slave Trade Database.', url: 'https://www.slavevoyages.org/' },
  { id: 'britannica', topic: 'History', cite: 'Encyclopaedia Britannica.', url: 'https://www.britannica.com/' },
  { id: 'whosmallpox', topic: 'History', cite: 'World Health Organization. Smallpox.', url: 'https://www.who.int/health-topics/smallpox' },
  { id: 'unesco', topic: 'History', cite: 'UNESCO World Heritage Centre. World Heritage List.', url: 'https://whc.unesco.org/en/list/' },
  { id: 'maddison', topic: 'History', cite: 'Bolt & van Zanden (2024). Maddison Project Database 2023.', url: 'https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023' },
  { id: 'harari', topic: 'History', cite: 'Harari, Y. N. Sapiens (2014) and Homo Deus (2016). Cited here as interpretation, not as evidence.', url: 'https://www.ynharari.com/' },
  { id: 'graeber', topic: 'History', cite: 'Graeber & Wengrow (2021). The Dawn of Everything. Allen Lane.', url: 'https://en.wikipedia.org/wiki/The_Dawn_of_Everything' },
  // Present
  { id: 'owid', topic: 'Present', cite: 'Our World in Data. Population, life expectancy, child mortality, literacy, emissions, urbanization and poverty series.', url: 'https://ourworldindata.org/' },
  { id: 'wpp2024', topic: 'Present', cite: 'United Nations (2024). World Population Prospects 2024.', url: 'https://population.un.org/wpp/' },
  { id: 'wir2026', topic: 'Present', cite: 'World Inequality Lab (2025). World Inequality Report 2026.', url: 'https://wir2026.wid.world/' },
  { id: 'wbpoverty', topic: 'Present', cite: 'World Bank (September 2026). Global poverty update.', url: 'https://blogs.worldbank.org/en/opendata/september-2026-global-poverty-update-from-the-world-bank--one-in' },
  { id: 'aiindex', topic: 'Present', cite: 'Stanford HAI (2026). The 2026 AI Index Report.', url: 'https://hai.stanford.edu/ai-index/2026-ai-index-report' },
  { id: 'wmo2025', topic: 'Present', cite: 'World Meteorological Organization (2026). State of the Global Climate 2025.', url: 'https://wmo.int/media/press-release/earths-climate-swings-increasingly-out-of-balance' },
  { id: 'gistemp', topic: 'Present', cite: 'NASA GISS. Surface Temperature Analysis (GISTEMP v4).', url: 'https://data.giss.nasa.gov/gistemp/' },
  { id: 'noaaco2', topic: 'Present', cite: 'NOAA Global Monitoring Laboratory. Trends in atmospheric CO₂, Mauna Loa.', url: 'https://gml.noaa.gov/ccgg/trends/' },
  { id: 'ipccsyr', topic: 'Present', cite: 'IPCC (2023). AR6 Synthesis Report: Climate Change 2023.', url: 'https://www.ipcc.ch/report/ar6/syr/' },
  { id: 'unep2026', topic: 'Present', cite: 'UN Environment Programme (2026). Emissions Gap Report 2026, as reported by IISD.', url: 'https://sdg.iisd.org/news/emissions-gap-report-2026-aims-for-lowest-possible-15c-overshoot/' },
  { id: 'lpr2026', topic: 'Present', cite: 'WWF (2026). Living Planet Report 2026.', url: 'https://www.worldwildlife.org/publications/2026-living-planet-report/' },
  { id: 'baron2018', topic: 'Present', cite: 'Bar-On, Phillips & Milo (2018). The biomass distribution on Earth. PNAS 115.', url: doi('10.1073/pnas.1711842115') },
  { id: 'ipbes', topic: 'Present', cite: 'IPBES (2019). Global Assessment Report on Biodiversity and Ecosystem Services.', url: 'https://www.ipbes.net/global-assessment' },
  { id: 'vdem2026', topic: 'Present', cite: 'V-Dem Institute (2026). Democracy Report 2026: Unraveling the Democratic Era?', url: 'https://www.v-dem.net/documents/75/V-Dem_Institute_Democracy_Report_2026_lowres.pdf' },
  { id: 'ucdp2026', topic: 'Present', cite: 'Uppsala Conflict Data Program (June 2026). Record number of conflicts between states.', url: 'https://www.uu.se/en/news/2026/2026-06-09-ucdp-record-number-of-conflicts-between-states' },
  { id: 'pew2025', topic: 'Present', cite: 'Pew Research Center (2025). How the Global Religious Landscape Changed From 2010 to 2020.', url: 'https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/' },
  { id: 'artemis2', topic: 'Present', cite: 'NASA (2026). NASA Welcomes Record-Setting Artemis II Moonfarers Back to Earth.', url: 'https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/' },
  { id: 'exoplanets', topic: 'Present', cite: 'NASA Exoplanet Archive. 2026 news and confirmed planet counts.', url: 'https://exoplanetarchive.ipac.caltech.edu/docs/exonews_archive.html' },
  { id: 'bryce2025', topic: 'Present', cite: 'BryceTech (2026). Orbital Launches 2025.', url: 'https://www.brycetech.com/reports/report-documents/global-orbital-activity-2025/BryceTech_Orbital_Launches_2025.pdf' },
  { id: 'voyager', topic: 'Present', cite: 'NASA. Voyager: mission status.', url: 'https://science.nasa.gov/mission/voyager/' },
  // Future
  { id: 'grace2024', topic: 'Future', cite: 'Grace et al. (2024). Thousands of AI Authors on the Future of AI. arXiv:2401.02843.', url: 'https://arxiv.org/abs/2401.02843' },
  { id: 'cais', topic: 'Future', cite: 'Center for AI Safety (2023). Statement on AI Risk.', url: 'https://aistatement.com/' },
  { id: 'good1965', topic: 'Future', cite: 'Good, I. J. (1965). Speculations Concerning the First Ultraintelligent Machine. Advances in Computers 6.', url: doi('10.1016/S0065-2458(08)60418-0') },
  { id: 'imf2024', topic: 'Future', cite: 'IMF (2024). Gen-AI: Artificial Intelligence and the Future of Work. Staff Discussion Note 2024/001.', url: 'https://www.imf.org/en/Publications/Staff-Discussion-Notes/Issues/2024/01/14/Gen-AI-Artificial-Intelligence-and-the-Future-of-Work-542379' },
  { id: 'dong2016', topic: 'Future', cite: 'Dong, Milholland & Vijg (2016). Evidence for a limit to human lifespan. Nature 538.', url: doi('10.1038/nature19793') },
  { id: 'barbi2018', topic: 'Future', cite: 'Barbi et al. (2018). The plateau of human mortality. Science 360.', url: doi('10.1126/science.aat3119') },
  { id: 'hallmarks', topic: 'Future', cite: 'López-Otín et al. (2023). Hallmarks of aging: An expanding universe. Cell 186.', url: doi('10.1016/j.cell.2022.11.001') },
  { id: 'kj', topic: 'Future', cite: 'Children’s Hospital of Philadelphia (2026). One-year anniversary of the world’s first personalized CRISPR gene therapy.', url: 'https://www.chop.edu/news/one-year-anniversary-worlds-first-personalized-crispr-gene-therapy-child-rare-genetic-disease' },
  { id: 'jinek2012', topic: 'Future', cite: 'Jinek et al. (2012). A Programmable Dual-RNA–Guided DNA Endonuclease in Adaptive Bacterial Immunity. Science 337.', url: doi('10.1126/science.1225829') },
  { id: 'willett2023', topic: 'Future', cite: 'Willett et al. (2023). A high-performance speech neuroprosthesis. Nature 620.', url: doi('10.1038/s41586-023-06377-x') },
  { id: 'sun2008', topic: 'Future', cite: 'Schröder & Connon Smith (2008). Distant future of the Sun and Earth revisited. MNRAS 386.', url: doi('10.1111/j.1365-2966.2008.13022.x') },
  { id: 'russell', topic: 'Future', cite: 'Russell, S. (2019). Human Compatible: Artificial Intelligence and the Problem of Control. Viking.', url: 'https://people.eecs.berkeley.edu/~russell/hc.html' },
  { id: 'wna', topic: 'Future', cite: 'World Nuclear Association. Storage and Disposal of Radioactive Waste.', url: 'https://world-nuclear.org/information-library/nuclear-fuel-cycle/nuclear-waste/storage-and-disposal-of-radioactive-waste' },
  // Mind
  { id: 'chalmers1995', topic: 'Mind', cite: 'Chalmers, D. (1995). Facing Up to the Problem of Consciousness. Journal of Consciousness Studies 2.', url: 'https://consc.net/papers/facing.html' },
  { id: 'cogitate2025', topic: 'Mind', cite: 'Cogitate Consortium (2025). Adversarial testing of global neuronal workspace and integrated information theories of consciousness. Nature.', url: doi('10.1038/s41586-025-08888-1') },
  { id: 'libet1983', topic: 'Mind', cite: 'Libet et al. (1983). Time of conscious intention to act in relation to onset of cerebral activity. Brain 106.', url: doi('10.1093/brain/106.3.623') },
  { id: 'schurger2012', topic: 'Mind', cite: 'Schurger, Sitt & Dehaene (2012). An accumulator model for spontaneous neural activity prior to self-initiated movement. PNAS 109.', url: doi('10.1073/pnas.1210467109') },
  { id: 'killingsworth2023', topic: 'Mind', cite: 'Killingsworth, Kahneman & Mellers (2023). Income and emotional well-being: A conflict resolved. PNAS 120.', url: doi('10.1073/pnas.2208661120') },
  { id: 'nozick', topic: 'Mind', cite: 'Nozick, R. (1974). Anarchy, State, and Utopia. Discussed in: Stanford Encyclopedia of Philosophy, Well-Being.', url: 'https://plato.stanford.edu/entries/well-being/' },
  { id: 'sepfree', topic: 'Mind', cite: 'Stanford Encyclopedia of Philosophy. Free Will.', url: 'https://plato.stanford.edu/entries/freewill/' },
  { id: 'sepmeaning', topic: 'Mind', cite: 'Stanford Encyclopedia of Philosophy. The Meaning of Life.', url: 'https://plato.stanford.edu/entries/life-meaning/' },
  { id: 'nydecl', topic: 'Mind', cite: 'The New York Declaration on Animal Consciousness (2024).', url: 'https://sites.google.com/nyu.edu/nydeclaration/declaration' },
  { id: 'debrigard2010', topic: 'Mind', cite: 'De Brigard, F. (2010). If you like it, does it matter if it’s real? Philosophical Psychology 23.', url: doi('10.1080/09515080903532290') },
  { id: 'olkowicz2016', topic: 'Mind', cite: 'Olkowicz et al. (2016). Birds have primate-like numbers of neurons in the forebrain. PNAS 113.', url: doi('10.1073/pnas.1517131113') },
  { id: 'herculano2009', topic: 'Mind', cite: 'Herculano-Houzel, S. (2009). The human brain in numbers: a linearly scaled-up primate brain. Frontiers in Human Neuroscience 3.', url: doi('10.3389/neuro.09.031.2009') },
]

const index = new Map(SOURCES.map((s, i) => [s.id, i]))
export function sourceNo(id: string) {
  const i = index.get(id)
  if (i === undefined) throw new Error(`Unknown source "${id}"`)
  return i + 1
}
