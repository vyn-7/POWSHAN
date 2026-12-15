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
    kicker: 'The road in',
    title: 'The last box',
    text: 'The lane ends at a cottage with a red roof. You have a crate of seed packets, a dented watering can, and two cats who slept the whole way. The field beyond the fence is waist-high in grass.',
  },
  {
    art: 'sean',
    kicker: 'First out of the crate',
    title: 'Sean',
    text: 'Orange with white toes and a white muzzle. Sean is a Persian and knows it. He walks into your hand before you reach for him.',
  },
  {
    art: 'powi',
    kicker: 'Still in the crate',
    title: 'Powi',
    text: 'Grey, small, and unimpressed by the move. Powi opens one blue eye, looks at you, and goes back to sleep. She and Sean stay within a few feet of each other.',
  },
  {
    art: 'uling',
    kicker: 'Past the fence',
    title: 'Uling',
    text: 'Black with yellow eyes. Uling is already three steps away before you say hello. He stops, checks that you are watching, then runs for the far orchard.',
  },
  {
    art: 'adidas',
    kicker: 'By the woodpile',
    title: 'Adidas',
    text: 'White with dark spots and a tail she carries like a flag. Adidas allows one pat, then another, then remembers she has somewhere else to be.',
  },
  {
    art: 'mingkay',
    kicker: 'On the warmest stone',
    title: 'Mingkay',
    text: 'Cream with one ginger patch. Mingkay follows you around the yard for a while, then finds a sunbeam and stays there for the afternoon.',
  },
  {
    art: 'mumu',
    kicker: 'At the far gate',
    title: 'Mumu',
    text: 'White with a dark saddle and a black tail. Mumu comes when you call. She stops a whisker short of your hand. She wants the company, not the touch.',
  },
  {
    art: 'dani',
    kicker: 'By the water trough',
    title: 'Dani',
    text: 'White from the chest down, with a green-brown wash over his head and back. Dani talks from the moment he sees you: loud, unbothered meows about nothing in particular.',
  },
  {
    art: 'well',
    kicker: 'What Vane left',
    title: 'The old well',
    text: 'The well sits behind the field, ringed in stone, with a bucket on a dry rope. Vane\u2019s letter is clear. Grow three moonflowers, bring them here, and the water comes back. The rest of the valley can wait.',
  },
];
