// All slide illustrations, one module per story in scenes/.
import { svg, T } from './svg.js';
import stri_imena from './scenes/tri-imena.js';
import saja_sofija from './scenes/aja-sofija.js';
import shipodrom_nika from './scenes/hipodrom-nika.js';
import spad_1453 from './scenes/pad-1453.js';
import ssinan from './scenes/sinan.js';
import stopkapi from './scenes/topkapi.js';
import scarsija from './scenes/carsija.js';
import siznik from './scenes/iznik.js';
import sbosfor from './scenes/bosfor.js';
import slegende from './scenes/legende.js';
import srepublika from './scenes/republika.js';
import smacke from './scenes/macke.js';
import ssrbija from './scenes/srbija.js';
import shrana from './scenes/hrana.js';
import sjanicari from './scenes/janicari.js';
import szene from './scenes/zene.js';
import sorijent from './scenes/orijent.js';
import shamam from './scenes/hamam.js';
import svoda from './scenes/voda.js';
import suz_slike from './scenes/uz-slike.js';

export const SCENES = { ...stri_imena, ...saja_sofija, ...shipodrom_nika, ...spad_1453, ...ssinan, ...stopkapi, ...scarsija, ...siznik, ...sbosfor, ...slegende, ...srepublika, ...smacke, ...shrana, ...sjanicari, ...szene, ...sorijent, ...shamam, ...svoda, ...ssrbija, ...suz_slike };
export const scene = (id) => svg((SCENES[id] || (() => T(200, 200, '?', 90)))(), 400, 400, 'scene');
