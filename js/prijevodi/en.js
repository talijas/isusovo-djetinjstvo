// Prijevod na jezik 'en'. Što ovdje nedostaje, prikazuje se na hrvatskom.
import { UI, DIJELOVI, PRICE, MJESTA } from './en/ui.js';
import { KRATKO } from './en/kratko.js';
import { P1 } from './en/prosireno-1.js';
import { P2 } from './en/prosireno-2.js';
import { P3 } from './en/prosireno-3.js';
import { P4 } from './en/prosireno-4.js';
import { P5 } from './en/prosireno-5.js';
import { P6 } from './en/prosireno-6.js';
import { MLADI } from './en/mladi.js';

export default {
  ui: UI, dijelovi: DIJELOVI, price: PRICE, mjesta: MJESTA, kratko: KRATKO,
  prosireno: { ...P1, ...P2, ...P3, ...P4, ...P5, ...P6 }, mladi: MLADI,
};
