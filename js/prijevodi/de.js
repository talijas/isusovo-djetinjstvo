// Prijevod na jezik 'de'. Što ovdje nedostaje, prikazuje se na hrvatskom.
import { UI, DIJELOVI, PRICE, MJESTA } from './de/ui.js';
import { KRATKO } from './de/kratko.js';
import { P1 } from './de/prosireno-1.js';
import { P2 } from './de/prosireno-2.js';
import { P3 } from './de/prosireno-3.js';
import { P4 } from './de/prosireno-4.js';
import { P5 } from './de/prosireno-5.js';
import { P6 } from './de/prosireno-6.js';
import { MLADI } from './de/mladi.js';

export default {
  ui: UI, dijelovi: DIJELOVI, price: PRICE, mjesta: MJESTA, kratko: KRATKO,
  prosireno: { ...P1, ...P2, ...P3, ...P4, ...P5, ...P6 }, mladi: MLADI,
};
