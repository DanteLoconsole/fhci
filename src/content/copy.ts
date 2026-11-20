/**
 * All user-facing text lives here, so wording can be tuned (or translated)
 * without touching components.
 */
export const copy = {
  appName: 'Gift Finder',

  home: {
    title: 'Gift Finder: study versions',
    intro: 'Pick the version of the app you want to open.',
    live: 'Live version: the recommendations update after every answer',
    static: 'Static version: the recommendations only appear at the end',
  },

  intro: {
    title: 'Find the perfect gift for someone else',
    lead: 'Answer 10 quick questions about the person you are buying a gift for. We suggest gifts that suit them.',
    steps: [
      'Tell us who the gift is for.',
      'For each question, pick the option that fits that person best. It is about them, not about you!',
      'Get your top 3 gifts, with the reasons we picked them.',
    ],
    modeHint: {
      live: 'Your top 3 is shown next to the questions and updates after every answer.',
      static: 'You will see your top 3 after the last question.',
    },
    nameLabel: 'Who is the gift for?',
    namePlaceholder: 'e.g. Emma',
    start: 'Start',
    fallbackName: 'this person',
  },

  quiz: {
    progress: (current: number, total: number) => `QUESTION ${current}/${total}`,
    forWhom: (name: string) => `Choosing for ${name}`,
    previous: 'Previous',
    info: 'More info',
    flipBack: 'Back',
    choose: 'Choose this',
  },

  live: {
    title: 'Your top 3 so far',
    subtitle: 'Updates after every answer',
    empty: 'Answer the first question to see your first suggestions here.',
    changesAfter: (label: string) => `After “${label}”:`,
    noChanges: 'Your top 3 stayed the same.',
    movedUp: (name: string, places: number) => `${name} moved up ${places} ${places === 1 ? 'place' : 'places'}`,
    movedDown: (name: string, places: number) => `${name} moved down ${places} ${places === 1 ? 'place' : 'places'}`,
    entered: (name: string) => `${name} is new in your top 3`,
    giftInfo: (name: string) => `Why ${name}?`,
  },

  gift: {
    match: (percent: number) => `${percent}% match`,
    matchHint: 'How well this gift fits the person',
    compositionLabel: 'What this gift is about',
    because: (label: string) => `Because you chose “${label}”`,
    becauseShort: 'You chose:',
    price: (price: number) =>
      new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR' }).format(price),
    movement: {
      up: 'Moved up',
      down: 'Moved down',
      new: 'New',
      same: 'Same place',
    },
  },

  results: {
    title: (name: string) => `Top 3 gifts for ${name}`,
    profileTitle: (name: string) => `What ${name} is into`,
    profileHint: 'Based on your answers: the bigger the slice, the stronger the interest.',
    profileInfo: 'What does this chart mean?',
    profileCenter: 'Interests',
    giftInfo: (name: string) => `What is ${name} about?`,
    restart: 'Start over',
    back: 'Previous',
    downloadLog: 'Download session log (research)',
  },

  status: {
    loading: 'Loading gifts…',
    error: 'The gifts could not be loaded.',
    noGifts: 'There are no gifts in the database yet.',
  },

  notFound: 'This page does not exist.',
} as const;
