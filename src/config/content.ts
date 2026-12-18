// Every piece of copy in Piuysha's Universe lives here for easy editing.

export interface ConstellationStar {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  letter: string;
  observation: string;
}

export interface GravityNote {
  id: string;
  title: string;
  detail: string;
  xOffset: number;
  yOffset: number;
}

export interface QuietPair {
  id: string;
  symbol: string;
  label: string;
  line: string;
}

export const SITE_CONTENT = {
  herName: 'Piyusha',
  door: {
    subtitle: 'A quiet little universe built for one person, with zero rush.',
    enterLabel: 'Enter',
    passwordLabel: 'Her birthday',
    passwordHint: 'Numbers only — the same number on a certain jersey.',
    wrongPasswordMessage: 'Not quite that number. Take your time.'
  },
  terminalReveal: {
    lines: [
      'Stepping into a quiet space...',
      'A small note kept safe for Piyusha...',
      'Take your time with every page.'
    ],
    buttonLabel: 'Open Note'
  },
  multilingualHeart: {
    centerName: 'Piyusha',
    continueLabel: 'Step inside →',
    phrases: [
      'Hey Piyusha',
      'हे पियूषा',
      'नमस्कार पियूषा',
      'Hola Piyusha',
      'Salut Piyusha',
      'やあ ピユシャ',
      '안녕 피유샤',
      'أهلاً بيوشا',
      'Hallo Piyusha',
      'Ciao Piyusha',
      'Olá Piyusha',
      'Привет Пиюша',
      'Selam Piyusha',
      'হ্যালো পিয়ুষা',
      'ஹாய் பியூஷா',
      'హాయ్ పియూషా'
    ],
    lovePhrases: [
      'I love Piyusha',
      'मुझे पियूषा से प्यार है',
      'माझं पियूषावर प्रेम आहे',
      'Amo a Piyusha',
      "J'aime Piyusha",
      'ピユシャが大好きです',
      '피유샤를 사랑해요',
      'أنا أحب بيوشا',
      'Ich liebe Piyusha',
      'Amo Piyusha',
      'Eu amo a Piyusha',
      'Я люблю Пиюшу',
      "Piyusha'yı seviyorum",
      'আমি পিয়ুষাকে ভালোবাসি',
      'நான் பியூஷாவை காதலிக்கிறேன்',
      'నేను పియూషాను ప్రేమిస్తున్నాను'
    ]
  },
  constellation: {
    heading: 'The Constellation of You',
    subheading: 'Touch any star to read a quiet observation. Connect them in order to trace something familiar.',
    stars: [
      { id: 's1', x: 16, y: 34, letter: 'P', observation: 'How calm you look even when everyone around you is rushing.' },
      { id: 's2', x: 28, y: 24, letter: 'I', observation: 'The way you actually listen when someone is speaking.' },
      { id: 's3', x: 40, y: 42, letter: 'U', observation: 'That small, unhurried smile before you answer a question.' },
      { id: 's4', x: 54, y: 28, letter: 'Y', observation: 'How you make ordinary corridors feel a little less loud.' },
      { id: 's5', x: 66, y: 48, letter: 'S', observation: 'The quiet focus you carry when you have your headphones on.' },
      { id: 's6', x: 77, y: 30, letter: 'H', observation: 'How effortless your presence feels — never trying too hard.' },
      { id: 's7', x: 86, y: 52, letter: 'A', observation: 'And the way a two-second glance can steady an entire day.' }
    ] as ConstellationStar[],
    completionLine: 'Every star still spells the same quiet name.'
  },
  littleGravity: {
    heading: 'Little Gravity',
    subheading: 'Small things I have noticed — gently drifting. Drag any card slightly.',
    notes: [
      { id: 'g1', title: '01 · Unhurried', detail: 'You never seem in a race to be noticed, and somehow that is what makes you impossible to miss.', xOffset: -8, yOffset: -6 },
      { id: 'g2', title: '02 · The Pause', detail: 'There is a thoughtful half-second before you smile — like you mean it for real.', xOffset: 10, yOffset: 8 },
      { id: 'g3', title: '03 · Quiet Warmth', detail: 'People around you immediately look a little more at ease.', xOffset: -6, yOffset: 10 },
      { id: 'g4', title: '04 · Details', detail: 'You notice small things other people walk right past.', xOffset: 8, yOffset: -8 },
      { id: 'g5', title: '05 · Honesty', detail: 'Even from afar, nothing about you feels rehearsed.', xOffset: 0, yOffset: 4 }
    ] as GravityNote[]
  },
  quietGame: {
    heading: 'The Quiet Game',
    subheading: 'Match the glowing pairs. Each match reveals a line; all six unlock a hidden message.',
    pairs: [
      { id: 'q1', symbol: '✦', label: 'North Star', line: 'I built this slowly, because rushing never felt right.' },
      { id: 'q2', symbol: '☾', label: 'Crescent', line: 'You do not owe anyone a fast reply — ever.' },
      { id: 'q3', symbol: '❋', label: 'Lantern', line: 'Some people feel like noise; you feel like quiet light.' },
      { id: 'q4', symbol: '◈', label: 'Compass', line: 'Even on crowded days, my attention finds you on its own.' },
      { id: 'q5', symbol: '✧', label: 'Firefly', line: 'I wanted to say something sincere without putting pressure on you.' },
      { id: 'q6', symbol: '❀', label: 'Petal', line: 'Thank you for giving a few quiet minutes to this.' }
    ] as QuietPair[],
    hiddenMessage: 'You found it — just glad you exist in the same chapter of life.'
  },
  roseSilhouette: {
    quote: 'I Had No Words, So I Gave You A Rose.'
  },
  letter: {
    heading: 'The Letter',
    salutation: 'Dear Piyusha,',
    body: `I know we haven't had many long conversations yet, and that is exactly why I wanted this to feel calm instead of overwhelming.\n\nWriting things out like this is a little easier for me than trying to start a conversation on campus and forgetting half of what I wanted to say. I just wanted you to know that I genuinely admire the quiet grace you carry, and getting to know you properly is something I would really value — at whatever pace feels comfortable to you.\n\nThere are no expectations here, no rush, and no wrong answers. Even if you simply smile and close this tab, I'm glad I was honest.`,
    signature: '— Carefully written for you'
  },
  jerseyReveal: {
    kicker: 'V · A Small Coincidence',
    heading: 'Number 18',
    buttonLabel: 'Open the box',
    caption: 'Your birthday, and the number on my jersey. Always felt like a quiet coincidence worth keeping.'
  },
  timeCapsule: {
    heading: 'Whatever you want to say',
    subheading: 'No pressure at all — if you feel like saying anything, you can leave it here.',
    presets: ['This made me smile', 'Thank you for this'],
    placeholder: 'Whatever you want to say, you can say here...',
    sealedMessage: 'Thank you for being here. Everything is completely okay.'
  },
  hiddenLayer: {
    hint: 'A gentle secret: press and hold the glowing North Star in the constellation (or tap the signature in the letter three times).',
    message: 'Quiet truth: if you ever want to just talk about music, rain, or nothing at all — I will always make time.'
  },
  finalClosing: {
    mainLine: 'This was made quietly for you, Piyusha.',
    subLine: 'You can close this whenever you want.',
    continuedLine: 'To be continued...'
  }
};
