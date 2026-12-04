/* =====================================================================
 *  ✨  PERSONALIZE THE WHOLE WEBSITE FROM THIS ONE FILE  ✨
 *
 *  You never need to touch the React components. Change the text
 *  between the quotes, save the file, and the website updates.
 *
 *  PHOTOS  →  put them in  public/photos/   (see public/photos/README.txt)
 *  MUSIC   →  put it in    public/music/    (see public/music/README.txt)
 * ===================================================================== */

// ---- The basics: change these three and they flow through everything ----
const NAME = 'Trupti';
const AGE = 17;
const FROM = 'Your Big Brother';

// 17 -> "17th", 21 -> "21st", 22 -> "22nd" ... (you don't need to edit this)
const ordinal = (n) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};
const AGE_TH = ordinal(AGE);
// Resolve public assets correctly on local and GitHub Pages.
const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const config = {
  name: NAME,
  age: AGE,
  ageOrdinal: AGE_TH,
  from: FROM,

  // Format: YEAR-MONTH-DAY
  birthdayDate: '2026-12-06',

  // Text shown in the browser tab
  pageTitle: `Happy ${AGE_TH} Birthday, ${NAME} ✨`,

  // ------------------------------------------------------------------
  //  BACKGROUND MUSIC
  //  Put an .mp3 file in  public/music/  and write its name below.
  //  If the file is missing, a soft original music-box melody plays
  //  instead (set fallbackMelody: false to turn that off).
  // ------------------------------------------------------------------
  music: {
    src: asset('/music/birthday-music.mp3'),
    volume: 0.5, // 0 = silent, 1 = full volume
    fallbackMelody: true,
  },

  // ------------------------------------------------------------------
  //  SCENE 1 — THE MAGICAL INTRODUCTION
  // ------------------------------------------------------------------
  intro: {
    lines: [
      'Some people make the world brighter just by being in it...',
      'Today, the universe celebrates someone special.',
    ],
    titleLine1: `Happy ${AGE_TH} Birthday,`,
    titleLine2: `${NAME}!`,
    button: 'Enter the Magical World',
  },

  // ------------------------------------------------------------------
  //  THE MAGICAL WORLD — the front page with the doors
  //  Each door opens one world. The sealed letter is the last gift.
  // ------------------------------------------------------------------
  hub: {
    kicker: 'Welcome to your little world',
    heading: `Where shall we go first, ${NAME}?`,
    subtitle: 'Every door holds a piece of our story. The sealed gift waits for last.',
    // true = the letter stays locked until enough doors have been opened
    lockLastGift: true,
    // how many doors must be opened before the last gift unlocks (1–4)
    unlockAfter: 3,
    doors: {
      memories: { title: 'Little Moments', tagline: 'Photos of you & me' },
      story: { title: 'Our Story', tagline: 'How we grew up together' },
      dreams: { title: 'Sky of Dreams', tagline: 'Catch the wish butterflies', photo: asset('/photos/dreams-door.jpg')},
      celebrate: { title: 'The Celebration', tagline: 'Cake, candles & a wish' },
    },
    lastGift: {
      title: 'The Last Gift',
      lockedHint: 'Open any three doors to unlock it',
      readyHint: 'Your last gift is ready. Open me ✦',
      shakeHint: 'Not yet... open the other doors first ✦',
    },
    backButton: 'Map',
    nextLabel: 'Next door',
    mapLabel: 'Back to the map',
    giftLabel: 'Open your last gift',
  },

  // ------------------------------------------------------------------
  //  THE LAST GIFT — A LETTER FROM YOUR BIG BROTHER
  // ------------------------------------------------------------------
  letter: {
    chapter: 'The Last Gift',
    heading: 'A Letter From Your Big Brother',
    subheading: 'Some words are easier to write than to say out loud.',
    tapHint: 'Tap the envelope to open it',
    greeting: `Dear ${NAME},`,
    paragraphs: [
      "I don't say it every day, but having you as my little sister is one of the most beautiful gifts life has given me.",
      "We've shared countless memories, silly fights, laughs, and moments that I will always treasure.",
      "No matter how much you grow up, you'll always be my little sister.",
      `I hope your ${AGE_TH} year brings you happiness, confidence, beautiful friendships, endless adventures, and everything your heart wishes for.`,
      'Never stop smiling, never stop dreaming, and never forget how special you are.',
      'And remember, no matter what happens, your big brother will always be there for you.',
      `Happy Birthday, ${NAME}! ❤️`,
    ],
    closing: 'With lots of love,',
    signature: `${FROM}.`,
  },

  // ------------------------------------------------------------------
  //  SCENE 3 — PHOTO MEMORIES
  //  • src:     the photo file inside public/photos/
  //  • caption: the handwritten text under the photo
  //  • shape:   'portrait' | 'landscape' | 'square' | 'tall'
  //  Add or remove entries freely — the gallery adapts.
  //  If a photo file is missing, a pretty illustrated placeholder shows.
  // ------------------------------------------------------------------
  gallery: {
    chapter: 'Chapter One',
    heading: 'Little Moments, Forever Memories',
    subtitle:
      'Different moments, countless memories, one bond that will always remain special.',
    // `focus` (optional) = which part of the photo stays visible when it's cropped,
    // e.g. 'center top', 'center 30%', 'left center'.
    photos: [
      { src: asset('/photos/photo-1.jpg'), caption: 'Partners in crime, always', shape: 'landscape' },
      { src: asset('/photos/photo-2.jpg'), caption: 'All grace, all heart', shape: 'tall' },
      { src: asset('/photos/photo-3.jpg'), caption: 'Just us, being us', shape: 'landscape' },
      { src: asset('/photos/photo-4.jpg'), caption: 'Sunshine in yellow', shape: 'tall' },
      { src: asset('/photos/photo-5.jpg'), caption: 'My favourite person to annoy', shape: 'landscape' },
      { src: asset('/photos/photo-6.jpg'), caption: 'Side by side, always', shape: 'tall' },
      { src: asset('/photos/photo-7.jpg'), caption: 'Growing up so fast', shape: 'portrait' },
      { src: asset('/photos/photo-8.jpg'), caption: 'Matching smiles', shape: 'landscape' },
      { src: asset('/photos/photo-9.jpg'), caption: 'Too many photos? Never.', shape: 'tall', focus: 'center' },
      { src: asset('/photos/photo-10.jpg'), caption: 'Little sister, big heart', shape: 'tall' },
    ],
  },

  // ------------------------------------------------------------------
  //  SCENE 4 — OUR CHILDHOOD STORY (timeline)
  //  Add, remove or reorder milestones. `photo` is optional.
  // ------------------------------------------------------------------
  timeline: {
    chapter: 'Chapter Two',
    heading: 'Our Childhood Story',
    subtitle: 'Every story has a beginning. Ours is my favourite one.',
    milestones: [
      {
        when: '2009',
        title: 'The beginning of our little adventure',
        text: 'The day a tiny you arrived and quietly changed my whole world. I became a big brother, and nothing has been the same since.',
        photo: asset('/photos/timeline-1.jpg'),
      },
      {
        when: 'The early years',
        title: 'Our childhood memories',
        text: 'Blanket forts, cartoons on lazy afternoons, and secrets we promised never to tell.',
        photo: asset('/photos/timeline-2.jpg'),
      },
      {
        when: 'Always',
        title: 'The silly fights and funny moments',
        text: 'Fighting over the remote, the last sweet, the window seat — and laughing about it five minutes later.',
        photo: asset('/photos/timeline-3.jpg'),
      },
      {
        when: 'Year by year',
        title: 'Growing up together',
        text: 'Watching you grow braver, kinder and more “you” every year has been one of my quiet joys.',
        photo: asset('/photos/timeline-4.jpg'),
      },
      {
        when: '6 December 2026',
        title: `Today — celebrating your ${AGE_TH} birthday`,
        text: `And here we are. ${AGE} looks beautiful on you, and the best chapters are still being written.`,
        photo: asset('/photos/timeline-5.jpg'),
      },
    ],
  },

  // ------------------------------------------------------------------
  //  SCENE 5 — SKY OF DREAMS (the butterfly wish garden)
  //  Each butterfly carries one wish. Tapping it shows a photo collage
  //  (1–3 photos: left, centre, right) and then the wish. Add/remove wishes freely.
  // ------------------------------------------------------------------
  dreams: {
    chapter: 'Chapter Three',
    heading: `${AGE} looks beautiful on you, ${NAME}.`,
    subtitle: 'Little butterflies are carrying wishes for you. Tap one to catch it.',
    hint: 'Tap a glowing butterfly ✦',
    counter: 'wishes caught',
    continueButton: 'Keep exploring the garden',
    lastButton: 'See all your wishes',
    allReleased: 'Every wish has found you. May each one come true. ✦',
    wishes: [
      {
        text: 'May you always find reasons to smile.',
        photos: [asset('/photos/photo-4.jpg'), asset('/photos/photo-6.jpg'), asset('/photos/photo-2.jpg')],
      },
      {
        text: 'May your dreams become bigger than your fears.',
        photos: [asset('/photos/photo-7.jpg'), asset('/photos/timeline-1.jpg'), asset('/photos/timeline-5.jpg')],
      },
      {
        text: 'May you meet people who appreciate your heart.',
        photos: [asset('/photos/photo-3.jpg'), asset('/photos/photo-8.jpg'), asset('/photos/photo-1.jpg')],
      },
      {
        text: 'May you discover beautiful things about yourself.',
        photos: [asset('/photos/timeline-2.jpg'), asset('/photos/photo-10.jpg'), asset('/photos/photo-9.jpg')],
      },
      {
        text: 'May you always stay happy, confident, and fearless.',
        photos: [asset('/photos/timeline-3.jpg'), asset('/photos/us-together.jpg'), asset('/photos/photo-5.jpg')],
      },
    ],
  },

  // ------------------------------------------------------------------
  //  SCENE 6 — THE GRAND BIRTHDAY SURPRISE
  // ------------------------------------------------------------------
  celebration: {
    chapter: 'Chapter Four',
    titleTop: `HAPPY ${AGE_TH.toUpperCase()} BIRTHDAY,`,
    titleName: `${NAME.toUpperCase()}!`,
    button: 'Make a Birthday Wish ✨',
    againButton: 'Make another wish ✨',
    wishPrompt: 'Close your eyes... and make a wish...',
    finalMessage:
      "Keep shining, little sister. The world is waiting for all the beautiful things you're going to become. ❤️",

    // The heart-shaped photo collage below the cake (10–16 photos look best)
    collageKicker: `${AGE} years of memories`,
    collageHeading: 'A heart full of you',
    collageCenterText: 'years of you',
    collagePhotos: [
      asset('/photos/photo-1.jpg'),
      asset('/photos/photo-4.jpg'),
      asset('/photos/timeline-1.jpg'),
      asset('/photos/photo-2.jpg'),
      asset('/photos/photo-6.jpg'),
      asset('/photos/timeline-2.jpg'),
      asset('/photos/photo-7.jpg'),
      asset('/photos/us-together.jpg'),
      asset('/photos/photo-10.jpg'),
      asset('/photos/timeline-3.jpg'),
      asset('/photos/photo-8.jpg'),
      asset('/photos/timeline-5.jpg'),
      asset('/photos/photo-5.jpg'),
      asset('/photos/photo-3.jpg'),
    ],
  },

  // ------------------------------------------------------------------
  //  SCENE 7 — A FINAL SURPRISE
  // ------------------------------------------------------------------
  finale: {
    chapter: 'Epilogue',
    photo: asset('/photos/finale-us.jpg'),
    photoShape: 'landscape', // 'landscape' or 'portrait'
    photoCaption: 'Me & you, always',
    heading: 'One last thing...',
    lines: [
      'You can grow older, chase your dreams, explore the world, and create your own beautiful story.',
      "But you'll always have a big brother cheering for you.",
    ],
    closing: `Happy Birthday, ${NAME}!`,
    replayButton: 'Relive the Magic',
    ticketKicker: 'Wait... there is one more surprise',
    footer: 'Made with all my love, by your big brother',
  },

  // ------------------------------------------------------------------
  //  THE TICKET & THE JAPAN DREAM PAGE
  //  The boarding pass appears at the very end. Tapping it opens the
  //  Japan page. Photos live in public/photos/japan/.
  // ------------------------------------------------------------------
  japan: {
    // the boarding pass
    ticketTitle: 'Boarding Pass',
    passenger: NAME.toUpperCase(),
    from: 'HOME',
    fromCity: 'With love',
    to: '???',
    toCity: 'Somewhere magical',
    flight: 'DREAM 17',
    seat: '17A',
    gate: '✦',
    ticketHint: 'Tap your ticket to see where you are going',

    // the transition card
    irisChapter: 'Now boarding',
    irisTitle: 'Destination: Japan',

    // the page
    kicker: 'Your next destination',
    heading: `May you achieve your dream of going to Japan, ${NAME}.`,
    subtitle:
      "One day you'll walk under these cherry blossoms for real. And wherever you go, I'll be cheering for you.",
    galleryKicker: 'Postcards from your future',
    photos: [
      { src: asset('/photos/japan/sakura-path.jpg'), jp: '桜', place: 'Sakura season', caption: 'Walking under the cherry blossoms', w: 675, h: 1200 },
      { src: asset('/photos/japan/torii-gates.jpg'), jp: '鳥居', place: 'Fushimi Inari, Kyoto', caption: 'A thousand red gates', w: 736, h: 981 },
      { src: asset('/photos/japan/shinjuku-night.jpg'), jp: '新宿', place: 'Shinjuku, Tokyo', caption: 'Neon nights in the rain', w: 736, h: 460 },
      { src: asset('/photos/japan/kyoto-pagoda.jpg'), jp: '京都', place: 'Kyoto in autumn', caption: 'Old temples & red leaves', w: 736, h: 1307 },
      { src: asset('/photos/japan/koi-garden.jpg'), jp: '鯉', place: 'A quiet garden', caption: 'Stone bridges & koi ponds', w: 736, h: 1318 },
      { src: asset('/photos/japan/tokyo-dusk.jpg'), jp: '東京', place: 'Tokyo at dusk', caption: 'Evening trains through the blossoms', w: 736, h: 1308 },
      { src: asset('/photos/japan/shibuya-crossing.jpg'), jp: '渋谷', place: 'Shibuya Crossing', caption: 'The busiest crossing in the world', w: 675, h: 1200 },
    ],
    closing: 'When you get there, send me a postcard. ✈️',
    closingSub: 'Until then, keep dreaming big, little sister.',
    backButton: 'Back to the letter',
  },
};

export default config;
