import type { CatId } from './cats';

/** The story that plays after you name your farmer and before the gate opens.
 *  One page per cat, so every name has a face attached to it. */
export type StoryArt = 'arrival' | CatId | 'well';

export interface StoryPage {
  art: StoryArt;
  kicker: string;
  title: string;
  text: string;
}

export const STORY_PAGES: StoryPage[] = [
  {
    art: 'arrival',
    kicker: 'the road in',
    title: 'The last box',
    text: 'The lane into Powshan is one strip of pale dirt, and it ends at a cottage with a red roof. You have brought everything you own, which is not much: a crate of seed packets, a dented watering can, and two cats who slept the whole way here.',
  },
  {
    art: 'sean',
    kicker: 'the first out of the crate',
    title: 'Sean',
    text: 'Orange from nose to tail, with white toes and a white muzzle he keeps immaculate. Sean is a Persian, and he knows it. He leans into your hand before you have even reached him — the softest hello in the valley.',
  },
  {
    art: 'powi',
    kicker: 'the one who stayed in the crate',
    title: 'Powi',
    text: 'Grey, small, and entirely unimpressed by the move. Powi opens one blue eye, considers the ceiling, and goes back to sleep. She and Sean are a pair — where he flops down, she eventually settles. Half of POWSHAN is named for her.',
  },
  {
    art: 'uling',
    kicker: 'somewhere past the fence',
    title: 'Uling',
    text: 'A black cat with yellow eyes, all energy and no patience. Uling is already three steps away before you say hello. He stops, checks that you are watching, and sprints off. That is his version of hello.',
  },
  {
    art: 'adidas',
    kicker: 'by the woodpile',
    title: 'Adidas',
    text: 'White and dainty, with a scatter of dark spots and a tail she carries like a flag. Adidas will accept exactly one pat. Then another. Then she remembers she is busy and trots off, entirely pleased with herself.',
  },
  {
    art: 'mingkay',
    kicker: 'on the sunniest stone',
    title: 'Mingkay',
    text: 'Cream with one ginger patch, and the calmest cat in the valley. Mingkay follows you for a while, as if making sure you are really settling in. Then she finds a sunbeam and stays there for the rest of the afternoon.',
  },
  {
    art: 'mumu',
    kicker: 'at the far gate',
    title: 'Mumu',
    text: 'White with a dark saddle and a black tail, and the most particular cat of the seven. Mumu crosses the grass to you, tail up, and stops a whisker short of your hand. She likes to be near. She does not like to be touched.',
  },
  {
    art: 'dani',
    kicker: 'by the water trough',
    title: 'Dani',
    text: 'White from the chest down, with a wash of tilapia over his head and along his back. Dani is the talkative one — he meows at you, at the trough, at nothing at all, loud and unbothered, narrating the whole slow afternoon.',
  },
  {
    art: 'well',
    kicker: 'what the last keeper left',
    title: 'The old well',
    text: 'There is a letter on the kitchen table and a well out past the field that someone has let run dry. The letter says the cats have been waiting for softer hands, and that when the moonflowers bloom you should bring three. The valley is quiet. It is yours now.',
  },
];
