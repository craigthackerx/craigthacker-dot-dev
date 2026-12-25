import sizes from './meme-sizes.json';

export interface Meme {
    src: string;
    thumb: string;
    width: number;
    height: number;
    alt: string;
}

// What each meme says, for people who cannot see it. A meme without an entry here is still
// shown, described only by its number.
const descriptions: Record<string, string> = {
    'meme1.jpg':
        'Asked "Did you just migrate your website to GitHub Pages like all lazy DevOps guys?", Craig, as a stand-up comedian, replies: "You understand you just insulted my entire race of people? But yes."',
    'meme2.jpg':
        'Daily standup. The Scrum Master asks "What is your forecast for today?" Craig, not having coffee yet: "Who starts a conversation like that, I just stood up!"',
    'meme3.jpg':
        'A footballer labelled "My Boss" drags back by the collar a player labelled "Me, trying to test the latest releases of my favourite tools".',
    'meme4.jpg': 'A man in the street holds up a cardboard sign: "DevOps are not accountants".',
    'meme5.jpg':
        'An interviewer asks "So why do you want to work on-call for this project?" Craig, as Mr Krabs: "Hello, I like money."',
    'meme6.jpg':
        'A girl labelled "Me" lies on the ground staring at a spilled lunch labelled "Literally any IT problem": "I bet DNS caused this."',
    'meme7.jpg':
        '"It works on my machine." "Then we\'ll ship your machine." And that is how Docker was born.',
    'meme8.jpg':
        'Start of sprint: a neat schoolboy wizard with a wand and a book. End of sprint: a wild-eyed man in a dressing gown and monster slippers, a pistol in each hand.',
    'meme9.jpg':
        'A man clutches his head in disbelief: "When they say they\'re an expert in agile after reading only 1 blog post."',
    'meme10.jpg':
        'Craig: "I developed this script." Colleagues: "Great, so you know how we can run it?" Craig says nothing. Colleagues: "You know how we can run it, right?"',
    'meme11.jpg':
        'An interviewer asks "So tell us Craig, why do you keep investing in your development and sit certification exams?" Craig, as Mr Krabs: "Hello, I like money."',
    'meme12.jpg':
        'A cartoon dog labelled "Companies" asks "Please DevOps?", turns away from a hand offering "6 weeks dev time" with "No time!!!!", and insists "Only meeting!!!"',
    'meme13.jpg':
        'Me anytime something happens: a caped hero announces "My job here is done." "But you didn\'t do anything," say the people who actually fixed it. He sweeps away anyway.',
    'meme14.jpg':
        'Craig, as a glowing skeleton villain, asks "Who are you?" A masked hero replies "We need help with some terraform you wrote." Craig: "Do you have the slightest idea how little that narrows it down?"',
    'meme15.jpg':
        'A cartoon bear judges three ways to print a bug. Bored: print(f"here is {bug}"). Smug, in a tuxedo: logging.warning(f"here is {bug}"). Gormless, with buck teeth and drool: print("here is " + bug).',
    'meme16.jpg':
        'Everyone: "You can\'t do that! It won\'t work." Craig, as a smug cartoon lobster lifting weights: "observe."',
};

// Every image in public/memes, in the order `npm run memes` found them.
export const memes: Meme[] = Object.entries(sizes).map(([file, size], i) => ({
    src: `/memes/${file}`,
    thumb: `/memes/thumbs/${file.replace(/\.[^.]+$/, '')}.webp`,
    width: size.width,
    height: size.height,
    alt: descriptions[file] ?? `Meme ${i + 1}`,
}));
