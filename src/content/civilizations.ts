/**
 * Historical polities with hand-drawn, deliberately generalised extents (longitude, latitude).
 * Shapes are clipped to land when drawn, so coastal points can sit in the sea. `frames` are moments;
 * the atlas interpolates between them. Extents before modern surveying are always approximate.
 */
type Ring = [number, number][]
export type Region = 'africa' | 'westasia' | 'southasia' | 'eastasia' | 'europe' | 'americas'

export interface Civ {
  id: string; name: string; region: Region; start: number; end: number
  frames: { y: number; rings: Ring[] }[]
  label: [number, number]
  made: string
  ended: string
}

export const REGION_COLOUR: Record<Region, string> = {
  africa: '#b06f12', westasia: '#24466c', southasia: '#6b3f73', eastasia: '#a3301d', europe: '#4d5b2b', americas: '#17635c',
}
export const REGION_NAME: Record<Region, string> = {
  africa: 'Africa', westasia: 'West Asia', southasia: 'South and Southeast Asia', eastasia: 'East Asia and the steppe', europe: 'Europe', americas: 'The Americas',
}

export const CIVS: Civ[] = [
  { id: 'sumer', name: 'Sumer', region: 'westasia', start: -3500, end: -2000, label: [46, 31.5], frames: [{ y: -3200, rings: [[[43.5, 33.5], [45.5, 33.5], [48.5, 31], [48, 29.8], [45, 30.5]]] }],
    made: 'Cities, the wheel in use, the sixty-minute hour, and the first writing we can read.', ended: 'Absorbed by Akkad and later Babylon. Over centuries, irrigation salted the fields that had fed it.' },
  { id: 'egypt', name: 'Egypt', region: 'africa', start: -3100, end: -30, label: [30, 26.5], frames: [
    { y: -3000, rings: [[[29.3, 31.5], [32.8, 31.5], [33, 29], [34, 25], [33, 23.8], [31.8, 24], [30.5, 27], [29.3, 29]]] },
    { y: -1450, rings: [[[27, 31.8], [33, 31.2], [35.5, 35.8], [37.5, 35], [35.5, 31], [34, 28], [36, 23], [35, 18.5], [30.5, 18], [30, 23], [28, 28]]] },
    { y: -1000, rings: [[[28, 31.6], [33, 31.5], [34, 28], [35, 24], [31.5, 23], [30, 27]]] }],
    made: 'A single state that lasted, with interruptions, for three thousand years. Cleopatra lived closer in time to us than to the building of the Great Pyramid.', ended: 'Annexed by Rome in 30 BCE.' },
  { id: 'caral', name: 'Norte Chico', region: 'americas', start: -3000, end: -1800, label: [-76, -10.8], frames: [{ y: -2600, rings: [[[-79, -9.8], [-76.6, -9.8], [-76.4, -11.8], [-78.5, -12]]] }],
    made: 'Monumental platforms at Caral, as old as Egypt’s pyramids, apparently without pottery. Little sign of war has been found.', ended: 'Abandoned around 1800 BCE, perhaps after earthquakes and drought.' },
  { id: 'indus', name: 'Indus civilization', region: 'southasia', start: -2600, end: -1900, label: [71, 27.5], frames: [{ y: -2500, rings: [[[62, 25], [66, 24.5], [70, 21.5], [73, 22], [74, 26], [77.5, 29], [76, 31.5], [72, 33.5], [69, 31], [66, 28]]] }],
    made: 'Planned cities with drains and standard weights. No palaces or kings have been identified. Nobody can read the script.', ended: 'The monsoon weakened and the cities were gradually abandoned.' },
  { id: 'shang', name: 'Shang and Zhou', region: 'eastasia', start: -1600, end: -256, label: [113, 35], frames: [
    { y: -1400, rings: [[[110, 33.5], [115, 32.5], [118.5, 35.5], [117, 38.5], [112, 38]]] },
    { y: -900, rings: [[[105, 33], [112, 30.5], [119, 31], [122.5, 37], [118, 41], [110, 39], [105, 36]]] }],
    made: 'Bronze casting without equal, and the ancestor of the script still used by more than a billion people. Confucius lived as the Zhou order fell apart.', ended: 'Broken into warring states, then unified by Qin.' },
  { id: 'olmec', name: 'Olmec', region: 'americas', start: -1400, end: -400, label: [-94, 18], frames: [{ y: -900, rings: [[[-96.3, 19.2], [-93, 18.8], [-92, 17.8], [-94, 16.6], [-96.4, 17.4]]] }],
    made: 'Colossal stone heads weighing up to dozens of tonnes, and patterns of ritual that echo through later Mesoamerica.', ended: 'Its centres emptied by about 400 BCE. We do not know why. We do not even know what they called themselves.' },
  { id: 'assyria', name: 'Assyria', region: 'westasia', start: -1350, end: -609, label: [42, 35.5], frames: [
    { y: -1250, rings: [[[39, 37.5], [43.5, 37.8], [45, 35], [43, 34], [39.5, 35.3]]] },
    { y: -670, rings: [[[30, 31.5], [32, 26], [34, 29], [37, 31], [42, 31], [48.5, 30], [49, 33], [46, 37.5], [41, 39], [35, 37.5], [34.5, 33], [33, 31.2]]] }],
    made: 'The first empire run by provinces, roads and a postal service, and Ashurbanipal’s library, where the Epic of Gilgamesh survived.', ended: 'Destroyed by Babylonians and Medes. Nineveh burned in 612 BCE, and the fire baked the clay library hard.' },
  { id: 'kush', name: 'Kush', region: 'africa', start: -1070, end: 350, label: [32, 17.5], frames: [{ y: -800, rings: [[[30, 22], [33.5, 22], [35.5, 18], [34.5, 14], [32, 13.5], [30.5, 17]]] }],
    made: 'More pyramids than Egypt, an ironworking capital at Meroë, and for nearly a century the pharaohs of Egypt itself.', ended: 'Declined in the fourth century CE, about when Aksum invaded.' },
  { id: 'persia', name: 'Achaemenid Persia', region: 'westasia', start: -550, end: -330, label: [54, 33], frames: [
    { y: -548, rings: [[[36, 38], [45, 41], [52, 37.5], [60, 37], [61, 30], [57, 26], [50, 29], [47, 32], [42, 36]]] },
    { y: -490, rings: [[[21, 33], [25, 29], [31, 23], [34, 27], [38, 31], [46, 29.5], [56, 26], [67, 24], [73, 32], [72, 38], [66, 42], [58, 42], [52, 37], [46, 42], [37, 41], [28, 43.5], [23, 41.5], [27, 36.5], [34, 35], [31, 31.5]]] }],
    made: 'The largest empire the world had seen, perhaps a third of all humanity, ruled with unusual tolerance for local gods and laws.', ended: 'Conquered by Alexander, who then adopted much of its method of rule.' },
  { id: 'rome', name: 'Rome', region: 'europe', start: -509, end: 476, label: [12, 43], frames: [
    { y: -500, rings: [[[11.5, 42.4], [13, 42.6], [13.6, 41.5], [12.3, 41.2]]] },
    { y: -264, rings: [[[10, 44], [13, 44], [18.5, 40.5], [16, 37.8], [14, 40], [10.5, 42.5]]] },
    { y: -100, rings: [[[-8, 37], [-4, 36], [3, 41], [8, 43.5], [12, 37], [10, 33], [14, 32], [22, 36], [30, 37.5], [28, 41], [19, 43], [13, 46], [6, 45], [0, 43], [-5, 41]]] },
    { y: 117, rings: [[[-10, 37], [-5, 34], [8, 33], [20, 30], [31, 23], [36, 28], [42, 33], [49, 30.5], [47, 38], [42, 42], [32, 42], [29, 46], [26, 48], [18, 47], [10, 49], [5, 53], [-3, 55.3], [-5, 50], [-2, 47], [-9, 44]]] },
    { y: 390, rings: [[[-10, 37], [-5, 34], [8, 33], [20, 30], [31, 23], [36, 28], [40, 34], [41, 39], [40, 42], [32, 42], [29, 45], [18, 47], [10, 48.5], [5, 52.5], [-3, 55], [-5, 50], [-2, 47], [-9, 44]]] },
    { y: 470, rings: [[[7, 45.5], [13, 46], [18.5, 40.5], [16, 37.5], [12, 39], [8.5, 43.5]]] }],
    made: 'Law, concrete, and roads still under our roads. Its later language became French, Spanish, Italian, Portuguese and Romanian.', ended: 'In the west, worn down by civil war, plague, migration and money trouble. Scholars have proposed over two hundred causes. In the east it lasted another thousand years.' },
  { id: 'alexander', name: 'Alexander and successors', region: 'europe', start: -336, end: -146, label: [33, 39], frames: [
    { y: -335, rings: [[[20, 41.5], [27, 42.5], [26, 40], [23.5, 36.5], [21, 37.5]]] },
    { y: -323, rings: [[[20, 42], [28, 43], [36, 41.5], [46, 40], [52, 37], [60, 40], [69, 41], [74, 33], [68, 24], [57, 26], [47, 30], [37, 30.5], [33, 24], [27, 28], [25, 32], [33, 33], [28, 36.5], [22, 36.5]]] },
    { y: -200, rings: [[[21, 41.5], [28, 41], [37, 38], [45, 38], [54, 36], [58, 31], [50, 29], [42, 33], [36, 31], [33, 24], [27, 30], [33, 33], [28, 36.5], [22, 36.5]]] }],
    made: 'A Greek-speaking world from Athens to Afghanistan, the Library of Alexandria, and Euclid.', ended: 'Alexander died at 32 without a clear heir, and his generals fought over the pieces for decades.' },
  { id: 'maurya', name: 'Maurya', region: 'southasia', start: -322, end: -185, label: [78, 23], frames: [
    { y: -318, rings: [[[77, 28], [84, 27.5], [88, 25], [86, 22.5], [80, 24]]] },
    { y: -255, rings: [[[62, 27], [66, 34.5], [72, 35], [79, 31], [88, 27], [92, 25], [88, 21], [80, 14.5], [75, 13], [72.5, 20], [67, 24]]] }],
    made: 'Ashoka, who after a war that killed some hundred thousand people had his remorse carved on rocks across the empire.', ended: 'Broke up within fifty years of Ashoka’s death.' },
  { id: 'han', name: 'Qin and Han China', region: 'eastasia', start: -221, end: 220, label: [110, 33], frames: [
    { y: -210, rings: [[[103, 30], [108, 22], [118, 24], [122, 30], [122, 40.5], [112, 41.5], [104, 38]]] },
    { y: 50, rings: [[[75, 38.5], [84, 42.5], [95, 42], [106, 42], [114, 42], [126, 41.5], [127, 37], [122, 30], [117, 23], [109, 17], [103, 22], [99, 26], [102, 32], [95, 37], [80, 36]]] }],
    made: 'Paper, a civil service, the Silk Roads, and an identity: most Chinese people still call themselves Han.', ended: 'Rebellion, warlords and child emperors. China split into three kingdoms.' },
  { id: 'maya', name: 'Maya cities', region: 'americas', start: -400, end: 900, label: [-89.5, 18], frames: [
    { y: -300, rings: [[[-91.5, 18], [-88.5, 18.5], [-88, 15.5], [-91, 14.5]]] },
    { y: 700, rings: [[[-92.5, 18.5], [-90.5, 21.5], [-86.8, 21.6], [-88, 16], [-88.5, 14], [-92, 14.5]]] }],
    made: 'A full writing system, zero, and astronomical tables accurate to within hours over centuries.', ended: 'The southern cities emptied in the ninth century amid drought and war. Millions of Maya people live in the region today. They did not vanish.' },
  { id: 'aksum', name: 'Aksum', region: 'africa', start: 100, end: 940, label: [38.5, 13.5], frames: [{ y: 350, rings: [[[34.5, 16], [38, 18], [41, 15], [44, 12], [41, 11], [36, 11.5]]] }],
    made: 'Its own coinage and script, and some of the largest single stones people have ever raised. One of the first states to adopt Christianity.', ended: 'Trade moved with the rise of Islam, and the land around the capital was exhausted.' },
  { id: 'gupta', name: 'Gupta', region: 'southasia', start: 320, end: 550, label: [80, 25], frames: [{ y: 410, rings: [[[70, 22], [71, 28], [76, 31], [84, 28], [91, 26], [90, 22], [82, 20], [74, 20]]] }],
    made: 'The decimal place-value system you use every day, with zero in it. Aryabhata’s argument that the Earth turns.', ended: 'Weakened by invasions of Huna from Central Asia.' },
  { id: 'byzantium', name: 'Byzantium', region: 'europe', start: 477, end: 1453, label: [30, 39.5], frames: [
    { y: 480, rings: [[[19, 44], [28, 45], [40, 41.5], [41, 36], [36, 31], [34, 26], [31, 23.5], [23, 31], [22, 36]]] },
    { y: 555, rings: [[[7, 45], [13, 46], [20, 44.5], [28, 45], [40, 42], [41, 36], [36, 31], [34, 26], [31, 23.5], [20, 31], [8, 35], [-5, 36], [0, 38.5], [9, 39]]] },
    { y: 750, rings: [[[22, 41], [28, 43], [40, 41], [38, 37], [30, 36], [22, 37]]] },
    { y: 1025, rings: [[[15, 41], [20, 45], [28, 45], [42, 41.5], [43, 38], [36, 36], [28, 35.5], [21, 37]]] },
    { y: 1400, rings: [[[27.5, 41.8], [29.2, 41.4], [28.6, 40.8], [27.5, 41]]] }],
    made: 'Roman law, codified. The dome of Hagia Sophia. Much of the Greek literature that survives does so because someone here copied it.', ended: 'Crippled by crusaders who were supposed to be allies, then taken by the Ottomans in 1453.' },
  { id: 'tang', name: 'Tang China', region: 'eastasia', start: 618, end: 907, label: [109, 32], frames: [
    { y: 625, rings: [[[103, 30], [108, 22], [118, 24], [122, 30], [121, 40], [112, 40.5], [104, 38]]] },
    { y: 740, rings: [[[72, 40], [84, 46], [96, 44], [108, 42], [120, 42], [125, 40], [121, 30], [117, 23], [108, 18], [102, 23], [101, 32], [94, 37], [78, 37]]] },
    { y: 850, rings: [[[103, 30], [107, 19], [117, 23], [122, 30], [121, 39], [110, 40], [103, 36]]] }],
    made: 'The largest city on Earth, Chang’an, full of foreigners. Woodblock printing, gunpowder and perhaps the finest poetry in Chinese.', ended: 'Never recovered from a rebellion in 755 that may have been among the deadliest wars in history.' },
  { id: 'caliphate', name: 'The Caliphates', region: 'westasia', start: 632, end: 1258, label: [44, 28], frames: [
    { y: 634, rings: [[[35, 29], [47, 30], [56, 25], [58, 21], [52, 16], [43, 13], [38, 20]]] },
    { y: 740, rings: [[[-9, 38], [-2, 43.5], [3, 42], [2, 37], [10, 37], [20, 32.5], [32, 31.5], [36, 36.5], [44, 41.5], [52, 37.5], [60, 42], [70, 41], [73, 33], [67, 24], [58, 21], [52, 16], [43, 12.5], [35, 22], [24, 27], [8, 30], [-10, 28]]] },
    { y: 900, rings: [[[25, 31], [36, 36.5], [44, 40], [53, 37], [61, 37], [60, 27], [56, 22], [43, 14], [35, 23]]] },
    { y: 1200, rings: [[[42, 35], [46, 35], [48.5, 31], [46, 29.5], [42, 32]]] }],
    made: 'Algebra, named by al-Khwarizmi, whose own name gave us “algorithm”. Hospitals, optics, and a vast movement to translate the world’s learning into Arabic.', ended: 'Divided among rivals for centuries. The Mongols took Baghdad in 1258.' },
  { id: 'srivijaya', name: 'Srivijaya', region: 'southasia', start: 670, end: 1275, label: [102, -1], frames: [{ y: 850, rings: [[[95, 6], [99, 9], [103.5, 6], [104.5, 1], [107, -3], [110, -7], [105, -6.5], [101, -3], [97, 1.5]]] }],
    made: 'An empire of water and not land, which taxed the trade between India and China as it passed through the strait.', ended: 'Raided by the Cholas of southern India, then eclipsed by Java. It was so thoroughly forgotten that historians only identified it in 1918.' },
  { id: 'khmer', name: 'Khmer Empire', region: 'southasia', start: 802, end: 1431, label: [104, 14.5], frames: [
    { y: 820, rings: [[[102.5, 14.5], [105.5, 14.5], [106, 11.5], [103, 11.5]]] },
    { y: 1200, rings: [[[99, 18], [105, 18.5], [108.5, 14], [107, 9], [103, 10.5], [99.5, 10], [98.8, 14]]] }],
    made: 'Angkor, perhaps the most extensive city of the pre-industrial world, built around an enormous engineered water system.', ended: 'Alternating drought and flood broke the canals. The court moved south.' },
  { id: 'zimbabwe', name: 'Great Zimbabwe', region: 'africa', start: 1100, end: 1450, label: [31, -20], frames: [{ y: 1300, rings: [[[27.5, -18], [31, -17], [34, -19], [33, -22.5], [29, -22.5]]] }],
    made: 'Stone walls eleven metres high, raised without mortar, in a city that traded gold for Chinese porcelain.', ended: 'Abandoned in the fifteenth century, probably as soil and trade gave out. Colonial officials later insisted that Africans could not have built it. They had.' },
  { id: 'mongol', name: 'Mongol Empire', region: 'eastasia', start: 1206, end: 1368, label: [92, 48], frames: [
    { y: 1206, rings: [[[90, 50], [100, 52], [114, 50], [117, 47], [108, 43], [96, 44]]] },
    { y: 1227, rings: [[[50, 45], [60, 48], [75, 51], [95, 54], [115, 53], [125, 48], [121, 40], [110, 38], [100, 38], [85, 37], [68, 37], [53, 37]]] },
    { y: 1279, rings: [[[24, 48], [35, 54], [50, 57], [75, 58], [100, 57], [125, 54], [134, 48], [129, 38], [122, 30], [115, 22], [103, 22], [98, 29], [84, 31], [72, 34], [62, 27], [48, 30], [41, 36], [32, 38], [40, 45], [30, 46]]] },
    { y: 1360, rings: [[[42, 50], [55, 56], [80, 56], [105, 55], [125, 52], [122, 42], [116, 36], [105, 36], [90, 40], [72, 40], [56, 41], [46, 45]]] }],
    made: 'The largest connected land empire in history. A traveller could cross Eurasia under one protection, and so could ideas and plague.', ended: 'Split among Genghis Khan’s grandsons into four khanates, which went their own ways.' },
  { id: 'mali', name: 'Mali', region: 'africa', start: 1235, end: 1600, label: [-6, 14], frames: [
    { y: 1250, rings: [[[-12, 14], [-6, 15], [-4, 12.5], [-8, 10.5], [-11, 11.5]]] },
    { y: 1330, rings: [[[-17.5, 15], [-12, 19], [-4, 19.5], [4, 18], [4, 13.5], [-3, 11.5], [-9, 10.5], [-16.5, 12]]] },
    { y: 1500, rings: [[[-13, 14], [-7, 14], [-6, 11.5], [-10, 10.5], [-13, 11.5]]] }],
    made: 'The manuscripts of Timbuktu. On pilgrimage in 1324, Mansa Musa gave away so much gold that its price in Cairo fell for years.', ended: 'Displaced by Songhai, a former subject.' },
  { id: 'ottoman', name: 'Ottoman Empire', region: 'westasia', start: 1299, end: 1922, label: [34, 38.5], frames: [
    { y: 1300, rings: [[[29, 40.5], [31, 40.7], [31, 39.5], [29.3, 39.5]]] },
    { y: 1454, rings: [[[20, 44], [27, 44.5], [36, 41.5], [36, 37.5], [29, 36.5], [22, 38]]] },
    { y: 1683, rings: [[[16, 47.5], [22, 48.5], [30, 47.5], [41, 45], [48, 39], [48.5, 30], [41, 20], [38, 22], [33, 23], [24, 29], [10, 31], [-1, 33], [0, 36], [10, 37.5], [20, 33], [22, 37], [18, 43]]] },
    { y: 1914, rings: [[[26, 41.8], [36, 42], [44, 40], [45.5, 36], [48.5, 30], [43, 16], [36, 27], [35, 33], [27, 36.5]]] }],
    made: 'A multi-ethnic state that outlasted nearly every rival. Suleiman’s laws, Sinan’s mosques, and coffee for Europe.', ended: 'Chose the losing side in the First World War, during which it carried out the Armenian genocide. It was partitioned afterwards.' },
  { id: 'ming', name: 'Ming China', region: 'eastasia', start: 1368, end: 1644, label: [112, 31], frames: [{ y: 1420, rings: [[[98, 25], [103, 33], [97, 39.5], [107, 40], [116, 41.5], [124, 42], [121, 30], [117, 23], [108, 19.5], [101, 22]]] }],
    made: 'The Great Wall as we know it, the Forbidden City, and fleets that reached East Africa decades before Columbus sailed. Then it stopped sending them.', ended: 'Famine in a cold century, peasant revolt, and Manchu armies.' },
  { id: 'inca', name: 'Inca Empire', region: 'americas', start: 1400, end: 1533, label: [-73, -14], frames: [
    { y: 1430, rings: [[[-73, -12.8], [-71, -12.8], [-70.8, -14.5], [-73, -14.5]]] },
    { y: 1525, rings: [[[-80, 1.2], [-77, 1], [-76, -8], [-69, -14], [-64.5, -20], [-68, -33], [-72, -35.5], [-72.5, -27], [-71, -18], [-77, -14], [-82, -5]]] }],
    made: 'About 30,000 km or more of mountain roads, and administration by knotted cords, without wheels, iron or writing as we know it.', ended: 'Smallpox arrived before the Spanish did and set off a civil war. Pizarro came with 168 men.' },
  { id: 'aztec', name: 'Aztec Empire', region: 'americas', start: 1428, end: 1521, label: [-99, 19], frames: [
    { y: 1430, rings: [[[-99.8, 20], [-98.5, 20], [-98.4, 19], [-99.8, 19]]] },
    { y: 1519, rings: [[[-102, 20], [-99, 21.5], [-96.5, 20.5], [-95, 18], [-92.5, 15], [-97, 16], [-101.5, 17.5]]] }],
    made: 'Tenochtitlan, a city of perhaps 200,000 people on an island in a lake, with floating gardens, aqueducts and schooling for most children.', ended: 'Cortés, tens of thousands of Indigenous allies who hated Aztec rule, and smallpox.' },
  { id: 'spain', name: 'Spanish Empire', region: 'europe', start: 1492, end: 1898, label: [-4, 40], frames: [
    { y: 1495, rings: [[[-9, 43.5], [3, 42.5], [0, 37.5], [-6.5, 36.2], [-7, 41.5]], [[-74.5, 20], [-68.5, 19.8], [-69, 17.6], [-74.4, 17.8]]] },
    { y: 1600, rings: [[[-9, 43.5], [3, 42.5], [0, 37.5], [-9, 37], [-9.5, 41.5]], [[-112, 28], [-100, 28], [-96, 20], [-87, 21.5], [-83, 15], [-70, 12], [-62, 9], [-72, 3], [-70, -12], [-62, -20], [-60, -33], [-72, -42], [-73, -28], [-71, -18], [-81, -5], [-78, 6], [-92, 14], [-106, 21]], [[119, 18.5], [124, 14], [126.5, 7], [122, 6.5], [120, 12]]] },
    { y: 1790, rings: [[[-9, 43.5], [3, 42.5], [0, 37.5], [-7, 36.5], [-7, 41.5]], [[-124, 41], [-105, 41], [-92, 33], [-81, 29], [-80, 22], [-83, 15], [-70, 12], [-60, 8], [-68, 0], [-64, -14], [-57, -28], [-58, -39], [-73, -44], [-73, -28], [-71, -18], [-81, -5], [-78, 6], [-92, 14], [-112, 24]], [[119, 18.5], [124, 14], [126.5, 7], [122, 6.5], [120, 12]]] },
    { y: 1830, rings: [[[-9, 43.5], [3, 42.5], [0, 37.5], [-7, 36.5], [-7, 41.5]], [[-85, 22.5], [-74, 20.8], [-74.5, 19.7], [-84, 21]], [[119, 18.5], [124, 14], [126.5, 7], [122, 6.5], [120, 12]]] }],
    made: 'The first empire on which the sun never set. Silver from Potosí, mined with forced labour, became the world’s first global money.', ended: 'Most of the Americas won independence between 1810 and 1825. The last large colonies were lost in 1898.' },
  { id: 'mughal', name: 'Mughal Empire', region: 'southasia', start: 1526, end: 1857, label: [78, 24.5], frames: [
    { y: 1530, rings: [[[66, 35], [73, 35], [80, 29], [86, 26], [82, 24], [74, 26], [68, 31]]] },
    { y: 1700, rings: [[[62, 31], [68, 37], [77, 35], [88, 27], [92.5, 25], [87, 20.5], [80, 13], [76.5, 11.5], [73, 17], [68, 23]]] },
    { y: 1800, rings: [[[76.5, 29.2], [78, 29.2], [78, 28], [76.5, 28]]] }],
    made: 'The Taj Mahal, and for a time perhaps a quarter of the world’s economic output.', ended: 'Hollowed out by internal war and then by a company: the East India Company exiled the last emperor in 1858.' },
  { id: 'russia', name: 'Russian Empire', region: 'europe', start: 1547, end: 1917, label: [62, 60], frames: [
    { y: 1550, rings: [[[31, 60], [33, 68], [45, 68], [58, 65], [52, 55], [47, 48], [38, 51], [32, 55]]] },
    { y: 1700, rings: [[[31, 60], [32, 69], [60, 69], [100, 76], [140, 72], [170, 69], [160, 60], [138, 55], [118, 52], [95, 52], [70, 55], [52, 50], [46, 46], [34, 51]]] },
    { y: 1900, rings: [[[18, 51], [22, 59], [22, 66], [32, 69.5], [60, 70], [100, 77], [140, 73], [178, 69], [162, 58], [142, 47], [131, 43], [120, 50], [95, 50], [80, 43], [70, 37.5], [54, 38], [47, 39], [38, 45], [29, 46]]] }],
    made: 'An empire that grew, on average, by tens of thousands of square kilometres a year for three centuries. Tolstoy, Tchaikovsky and the periodic table.', ended: 'Hunger, war and two revolutions in 1917. Its successor kept most of the territory until 1991.' },
  { id: 'britain', name: 'British Empire', region: 'europe', start: 1600, end: 1997, label: [-2, 53.5], frames: [
    { y: 1620, rings: [[[-6, 50], [1.5, 51], [1.5, 53], [-2, 59], [-6, 58], [-10, 53], [-8, 51.5]], [[-77, 38], [-75.5, 38], [-76, 36.6], [-77.5, 36.8]]] },
    { y: 1770, rings: [[[-6, 50], [1.5, 51], [1.5, 53], [-2, 59], [-6, 58], [-10, 53], [-8, 51.5]], [[-92, 47], [-90, 57], [-78, 62], [-62, 58], [-53, 47], [-66, 43], [-75, 36], [-81, 25], [-88, 30], [-86, 40]], [[84, 26], [90, 26], [91.5, 22], [86, 21]]] },
    { y: 1921, rings: [[[-6, 50], [1.5, 51], [1.5, 53], [-2, 59], [-6, 58], [-10, 53], [-8, 51.5]], [[-124, 49], [-140, 60], [-140, 70], [-115, 74], [-80, 80], [-60, 66], [-53, 47], [-66, 43.5], [-82, 42], [-95, 49]], [[62, 26], [66, 31], [73, 37], [80, 32], [89, 28], [97, 28], [99, 18], [94, 16], [87, 21], [80, 12], [77, 7.5], [72, 20]], [[112, -22], [123, -17], [131, -11], [142, -10.5], [154, -27], [150, -38], [146, -44], [130, -32], [115, -35]], [[166, -46.5], [174, -34], [179, -37.5], [172, -44.5]], [[25, 31.7], [34, 31.5], [37, 21], [35, 12], [42, 2], [39, -6], [35, -14], [33, -26], [28, -33.5], [18, -35], [14, -20], [23, -18], [29, -10], [31, 2], [25, 10]], [[2.7, 6.3], [4, 13], [13, 13], [10, 6], [6, 4.2]]] },
    { y: 1965, rings: [[[-6, 50], [1.5, 51], [1.5, 53], [-2, 59], [-6, 58], [-8, 55], [-5, 53]]] }],
    made: 'At its height, a quarter of the world’s land and people. The language of this sentence. Railways, parliaments, partitions and famines.', ended: 'Exhausted by two world wars and opposed by the people it ruled. India became independent in 1947, most of Africa by 1968, and Hong Kong was returned in 1997.' },
  { id: 'qing', name: 'Qing China', region: 'eastasia', start: 1644, end: 1912, label: [104, 37], frames: [
    { y: 1650, rings: [[[98, 25], [103, 36], [108, 42], [118, 46], [130, 48], [130, 43], [121, 38], [121, 29], [117, 23], [108, 19.5], [101, 22]]] },
    { y: 1790, rings: [[[74, 39], [82, 48], [98, 52], [118, 51], [135, 54], [141, 52], [131, 43], [121, 38], [121, 24], [108, 19], [98, 25], [88, 28], [79, 32]]] }],
    made: 'The borders that modern China largely inherited, and a population that tripled to over 400 million.', ended: 'Opium wars, the Taiping rebellion, in which 20 million or more died, and a revolution that ended two thousand years of emperors.' },
]
