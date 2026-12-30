import { ARTS } from '../art.js';
import cats from './cats.js';
import animals from './animals.js';
import people from './people.js';
import heroes from './heroes.js';
import india from './india.js';
import food from './food.js';
import patterns from './patterns.js';

export const CATS = [['cats', 'Cats'], ['animals', 'Animals'], ['people', 'People'], ['heroes', 'Heroes'], ['india', 'India'], ['food', 'Food'], ['patterns', 'Patterns']];
// Drawn but not used: two did not make the cut, one was too close to another site's picture.
const CUT = new Set(['cat-chai', 'pattern-terrazzo', 'pattern-sunrise']);
export const DESIGNS = [...cats.map(c => ({ ...c, tags: [...new Set([...c.tags, 'cat', 'billi', 'funny', 'face'])] })), ...animals, ...people, ...heroes, ...ARTS, ...india, ...food, ...patterns].filter(d => !CUT.has(d.id));
// The seven shown first in the builder.
export const START = ['patang', 'cat-calico', 'hero-mango', 'animal-frog', 'people-shades-aunty', 'food-samosa', 'pattern-rangoli'];
// The first tiles on the Explore wall, chosen so neighbours differ in colour and mood.
export const OPENING = ['cat-drama', 'hero-disco', 'animal-frog', 'people-shades-aunty', 'food-mango', 'pattern-flowerpower', 'animal-lion', 'cat-disco', 'food-egg', 'people-split', 'india-truck', 'hero-kite', 'cat-glass', 'animal-flamingo', 'food-samosa', 'mor', 'people-turtleneck', 'cat-calico'];
