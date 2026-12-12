/**
 * Photographs and artworks, from Wikimedia Commons, kept in /public/images. All are public domain or CC0
 * except where a licence is named. Each needs <id>-960.webp and <id>-1920.webp there.
 */
export interface Img { file: string; alt: string; credit: string; licence?: string }

export const IMAGES = {
  handaxe: { file: 'Bifaz de Atapuerca (TG10).jpg', alt: 'A stone handaxe from Atapuerca, Spain, shown from several sides', credit: 'Handaxe from Galería, Atapuerca. José-Manuel Benito Álvarez' },
  darwin: { file: 'Darwin Tree 1837.png', alt: 'Darwin’s notebook sketch of a branching tree with the words “I think” above it', credit: 'Charles Darwin, Notebook B, 1837' },
  hands: { file: 'SantaCruz-CuevaManos-P2210651b.jpg', alt: 'Dozens of stencilled hands in red, black and white pigment on a rock wall', credit: 'Cueva de las Manos, Argentina. Photograph: Mariano' },
  lascaux: { file: 'Lascaux painting.jpg', alt: 'Painted aurochs, horses and deer on a cave wall at Lascaux', credit: 'Lascaux cave, France, about 17,000 years old' },
  nebamun: { file: 'Tomb of Nebamun.jpg', alt: 'Egyptian wall painting of a man hunting birds in the marshes with his family', credit: 'Tomb-chapel of Nebamun, Thebes, about 1350 BCE' },
  sennedjem: { file: 'Maler der Grabkammer des Sennudem 001.jpg', alt: 'Egyptian tomb painting of a couple ploughing and harvesting grain', credit: 'Burial chamber of Sennedjem, Deir el-Medina, 13th century BCE' },
  gobekli: { file: 'Göbekli Tepe Enclosure C Pillar 27 relief.jpg', alt: 'A carved predator climbing down the side of a limestone pillar', credit: 'Pillar 27, Göbekli Tepe, Türkiye. Photograph: Kerimove (CC0)' },
  hunefer: { file: 'The judgement of the dead in the presence of Osiris.jpg', alt: 'A papyrus scene in which a heart is weighed against a feather before the gods', credit: 'Book of the Dead of Hunefer, about 1275 BCE' },
  tablet: { file: 'Cuneiform tablet- administrative account with entries concerning malt and barley groats MET DP293245.jpg', alt: 'A clay tablet impressed with numerical signs and early cuneiform', credit: 'Account of malt and barley groats, Mesopotamia, about 3100–2900 BCE. The Metropolitan Museum of Art (CC0)' },
  catalan: { file: '1375 Atlas Catalan Abraham Cresques.jpg', alt: 'A long illuminated medieval map of the known world', credit: 'Catalan Atlas, attributed to Abraham Cresques, 1375' },
  brookes: { file: 'Slaveshipposter.jpg', alt: 'An engraved plan showing hundreds of enslaved people packed into the decks of a ship', credit: 'Plan of the slave ship Brookes, published by abolitionists in Plymouth, 1788–89' },
  galileo: { file: 'Galileo\'s sketches of the moon.png', alt: 'Ink-wash studies of the Moon in six phases, its surface rough with craters', credit: 'Galileo Galilei, wash drawings of the Moon, 1609' },
  vesalius: { file: 'Vesalius Fabrica p163.jpg', alt: 'An engraved human skeleton standing in a landscape', credit: 'Andreas Vesalius, De humani corporis fabrica, 1543' },
  coalbrookdale: { file: 'Philipp Jakob Loutherbourg d. J. 002.jpg', alt: 'Furnaces blaze orange behind dark buildings at night', credit: 'Philip James de Loutherbourg, Coalbrookdale by Night, 1801' },
  eniac: { file: 'Eniac.jpg', alt: 'Two operators at the wall-sized panels and cables of the ENIAC computer', credit: 'Glen Beck and Betty Snyder program ENIAC, 1940s. U.S. Army' },
  trinity: { file: 'Trinity shot color.jpg', alt: 'The fireball of the first nuclear explosion in colour', credit: 'Trinity test, 16 July 1945. Jack W. Aeby' },
  babel: { file: 'Pieter Bruegel the Elder - The Tower of Babel (Vienna) - Google Art Project - edited.jpg', alt: 'A vast unfinished spiral tower rising over a port city', credit: 'Pieter Bruegel the Elder, The Tower of Babel, 1563' },
  haeckel: { file: 'Haeckel Actiniae.jpg', alt: 'An ornate plate of sea anemones', credit: 'Ernst Haeckel, Kunstformen der Natur, 1904' },
  crab: { file: 'Crab Nebula.jpg', alt: 'The tangled glowing filaments of the Crab Nebula', credit: 'Crab Nebula. NASA, ESA, J. Hester and A. Loll' },
  pillars: { file: 'Pillars of creation 2014 HST WFC3-UVIS full-res denoised.jpg', alt: 'Columns of gas and dust in the Eagle Nebula', credit: 'Eagle Nebula. NASA, ESA, Hubble Heritage Team' },
  webb: { file: 'Webb\'s First Deep Field.jpg', alt: 'Thousands of galaxies, some smeared into arcs, in a tiny patch of sky', credit: 'Galaxy cluster SMACS 0723. NASA, ESA, CSA, STScI' },
  cupola: { file: 'Tracy Caldwell Dyson in Cupola ISS.jpg', alt: 'An astronaut in silhouette looks down at Earth through the windows of the space station', credit: 'Tracy Caldwell Dyson aboard the International Space Station, 2010. NASA' },
  earthrise: { file: 'NASA-Apollo8-Dec24-Earthrise.jpg', alt: 'The half-lit Earth above the grey horizon of the Moon', credit: 'Earthrise, 24 December 1968. NASA / Bill Anders' },
  bluedot: { file: 'PaleBlueDot.jpg', alt: 'Earth as a single pale pixel in a band of scattered sunlight', credit: 'Pale Blue Dot, 14 February 1990. NASA / Voyager 1' },
  aral: { file: 'AralSea1989 2014.jpg', alt: 'Two satellite views of the Aral Sea: nearly full in 1989, mostly desert in 2014', credit: 'The Aral Sea in 1989 and 2014. NASA; collage by Producercunningham' },
  aldrin: { file: 'Aldrin Apollo 11.jpg', alt: 'Buzz Aldrin standing on the Moon, the photographer reflected in the visor', credit: 'Buzz Aldrin, 20 July 1969. NASA / Neil Armstrong' },
  servers: { file: 'CERN Server 03.jpg', alt: 'Racks of servers with rows of indicator lights', credit: 'Server racks at CERN. Florian Hirzinger', licence: 'CC BY-SA 3.0' },
  citylights: { file: 'Earth\'s City Lights by DMSP, 1994-1995 (large).jpg', alt: 'A composite map of city lights across the whole Earth at night', credit: 'City lights of Earth. NASA GSFC / NOAA NGDC' },
} satisfies Record<string, Img>

export type ImageId = keyof typeof IMAGES

export function imageUrl(id: ImageId, width: 500 | 960 | 1280 | 1920 = 1280) {
  return `/images/${id}-${width > 960 ? 1920 : 960}.webp`
}
export const imagePage = (id: ImageId) => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(IMAGES[id].file.replace(/ /g, '_'))
