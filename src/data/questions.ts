import type { Question } from '../types';

/**
 * The 10 "this or that" questions. Each option pushes the recipient profile
 * towards one or more categories (see `effects`). Weights are relative.
 */
export const questions: Question[] = [
  {
    id: 'q-free-time',
    prompt: 'What would {name} rather do on a free afternoon?',
    options: [
      { id: 'outside', label: 'Playing outside', emoji: '🌳', info: 'Running around, cycling, climbing: anything outdoors.', effects: { active: 3 } },
      { id: 'indoors', label: 'A cozy day indoors', emoji: '🛋️', info: 'Blankets, snacks and taking it easy at home.', effects: { cozy: 3 } },
    ],
  },
  {
    id: 'q-make-or-play',
    prompt: 'What does {name} enjoy more?',
    options: [
      { id: 'making', label: 'Making something', emoji: '✂️', info: 'Drawing, crafting, building or decorating something themselves.', effects: { creative: 3 } },
      { id: 'gaming', label: 'Playing a game', emoji: '🎮', info: 'Video games, apps or other screen games.', effects: { tech: 3 } },
    ],
  },
  {
    id: 'q-evening',
    prompt: 'How would {name} rather spend the evening?',
    options: [
      { id: 'book', label: 'Reading a book', emoji: '📚', info: 'Getting lost in a story or comic.', effects: { reading: 3 } },
      { id: 'music', label: 'Listening to music', emoji: '🎧', info: 'Playing favourite songs, singing along.', effects: { music: 3 } },
    ],
  },
  {
    id: 'q-holiday',
    prompt: 'Which holiday suits {name} best?',
    options: [
      { id: 'adventure', label: 'An adventure trip', emoji: '🏕️', info: 'Hiking, camping and discovering new places.', effects: { active: 2, reading: 1 } },
      { id: 'beach', label: 'Relaxing on the beach', emoji: '🏖️', info: 'Sun, sand and doing nothing at all.', effects: { cozy: 2, music: 1 } },
    ],
  },
  {
    id: 'q-school',
    prompt: 'Which class would {name} pick?',
    options: [
      { id: 'science', label: 'Science experiments', emoji: '🧪', info: 'Finding out how things work.', effects: { tech: 2, reading: 1 } },
      { id: 'art', label: 'Art & crafts', emoji: '🎨', info: 'Painting, clay, collages…', effects: { creative: 3 } },
    ],
  },
  {
    id: 'q-games',
    prompt: 'Which kind of game does {name} like more?',
    options: [
      { id: 'video', label: 'Video games', emoji: '🕹️', info: 'Games on a console, computer or tablet.', effects: { tech: 3 } },
      { id: 'board', label: 'Board games & puzzles', emoji: '🧩', info: 'Games at the table, puzzles, cards.', effects: { cozy: 2, reading: 1 } },
    ],
  },
  {
    id: 'q-party',
    prompt: 'At a party, {name} is most likely…',
    options: [
      { id: 'dancing', label: 'Dancing', emoji: '💃', info: 'On the dance floor all night long.', effects: { music: 2, active: 1 } },
      { id: 'movie', label: 'Watching a movie', emoji: '🍿', info: 'On the couch with popcorn.', effects: { cozy: 2, tech: 1 } },
    ],
  },
  {
    id: 'q-curious',
    prompt: 'What makes {name} happiest?',
    options: [
      { id: 'facts', label: 'Learning new facts', emoji: '🦕', info: 'Knowing everything about animals, space, history…', effects: { reading: 3 } },
      { id: 'building', label: 'Building things', emoji: '🧱', info: 'Constructing with blocks, kits or tools.', effects: { creative: 2, tech: 1 } },
    ],
  },
  {
    id: 'q-hobby',
    prompt: 'Which hobby fits {name} better?',
    options: [
      { id: 'team-sport', label: 'A team sport', emoji: '⚽', info: 'Football, hockey, basketball…', effects: { active: 3 } },
      { id: 'instrument', label: 'Playing an instrument', emoji: '🎸', info: 'Guitar, piano, drums…', effects: { music: 3 } },
    ],
  },
  {
    id: 'q-gift-style',
    prompt: 'What kind of gift would {name} prefer?',
    options: [
      { id: 'useful', label: 'Something useful', emoji: '🧰', info: 'A gift they will use often.', effects: { reading: 1, tech: 1 } },
      { id: 'fun', label: 'Something fun', emoji: '🎉', info: 'A gift that is mainly about having fun.', effects: { creative: 1, music: 1, active: 1 } },
    ],
  },
];
