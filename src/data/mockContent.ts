export interface Story {
  id: string;
  title: string;
  theme: string;
  character: string;
  adventureType: string;
  content: string[]; // English chapters
  hindiContent: string[]; // Hindi chapters for bilingual voice read-alouds
  image: string;
  isSaved?: boolean;
  readsCount: number;
}

export interface Game {
  id: string;
  title: string;
  category: 'math' | 'spelling' | 'memory' | 'puzzle' | 'coding';
  description: string;
  bgGradient: string;
  icon: string;
  rewardXP: number;
  playCount: number;
  difficulty: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  readTime: string;
  author: string;
  excerpt: string;
  content: string;
  image: string;
  keywords: string[];
}

export interface CodingLesson {
  id: string;
  title: string;
  description: string;
  blocks: { id: string; label: string; color: string; codeOutput: string }[];
  hint: string;
  targetOutput: string;
}

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story-space-1',
    title: 'Captain Maya & The Milky Way Jelly River',
    theme: 'Space Explorers 🚀',
    character: 'Maya the 8-year-old pilot',
    adventureType: 'Cosmic Quest',
    content: [
      "Captain Maya zoomed past the solar rings in her super-giggle rocket ship! Suddenly, she discovered a giant river of strawberry gelatin flowing across the stars.",
      "The strawberry jelly river was freezing because of cosmic space winds. Maya realized she had to warm it up to help the wobbly space aliens.",
      "She activated her solar heat beam and played a happy dance beat. The space gelatin river melted into warm, delicious jelly. The aliens cheered 'Hooray!'"
    ],
    hindiContent: [
      "कैप्टन माया अपने सुपर-गिगल रॉकेट जहाज में सौर छल्लों के पार चली गईं! अचानक, उन्होंने सितारों के बीच बहती स्ट्रॉबेरी जेली की एक विशाल नदी की खोज की।",
      "अंतरिक्ष की ठंडी हवाओं के कारण स्ट्रॉबेरी जेली की नदी जम रही थी। माया को एहसास हुआ कि उन्हें डगमगाते अंतरिक्ष एलियंस की मदद के लिए इसे गर्म करना होगा।",
      "उन्होंने अपने सोलर हीट बीम को चालू किया और एक सुखद डांस बीट बजाई। अंतरिक्ष जेली नदी गर्म, स्वादिष्ट जेली में पिघल गई। एलियंस खुशी से झूम उठे!"
    ],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    readsCount: 1520,
    isSaved: true
  },
  {
    id: 'story-dino-1',
    title: 'Sparky and the Friendly Rainbow Triceratops',
    theme: 'Dinosaurs 🦖',
    character: 'Sparky the robot',
    adventureType: 'Funny Quest',
    content: [
      "Deep in the marshmallow mountains of dinosaur island, Sparky the robot met a colorful dinosaur with big golden horns.",
      "The dinosaur was sad because he lost his shiny yellow math puzzle key in the candy bushes.",
      "Sparky used his magic laser to search the bushes. He found the puzzle key! The dinosaur was so happy his scales turned bright rainbow colors!"
    ],
    hindiContent: [
      "डायनासोर द्वीप के मार्शमैलो पहाड़ों में गहराई पर, रोबोट स्पार्की एक रंगीन डायनासोर से मिले जिसके बड़े सुनहरे सींग थे।",
      "डायनासोर दुखी था क्योंकि उसने कैंडी झाड़ियों में अपनी चमकदार पीली गणित पहेली की चाबी खो दी थी।",
      "स्पार्की ने झाड़ियों की खोज के लिए अपने जादुई लेजर का उपयोग किया। उसे पहेली की चाबी मिल गई! डायनासोर इतना खुश था कि उसके तराजू चमकीले इंद्रधनुष के रंग में बदल गए!"
    ],
    image: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=600&q=80',
    readsCount: 2340,
    isSaved: true
  },
  {
    id: 'story-forest-1',
    title: 'Oliver Squirrel & The Tree of Acorn Riddles',
    theme: 'Enchanted Forest 🌳',
    character: 'Oliver the clever squirrel',
    adventureType: 'Mystery Riddle',
    content: [
      "Oliver the squirrel found a giant ancient oak tree that could whisper clever mathematical riddles to anyone who knocked.",
      "The tree whispered: 'Solve this code: If you have 5 golden acorns and I give you 4 more, how many acorns shine in your bag?'",
      "Oliver shouted 'NINE!' and the tree branches unlocked, showering the entire beautiful forest with magical glowing cupcakes!"
    ],
    hindiContent: [
      "ऑलिवर गिलहरी को एक विशाल प्राचीन ओक का पेड़ मिला जो दस्तक देने वाले किसी भी व्यक्ति को चतुर गणितीय पहेलियां सुना सकता था।",
      "पेड़ ने फुसफुसाया: 'इस कोड को हल करें: यदि आपके पास 5 सुनहरे बलूत के फल हैं और मैं आपको 4 और देता हूं, तो आपके बैग में कितने बलूत के फल चमकते हैं?'",
      "ऑलिवर ने चिल्लाकर कहा 'नौ!' और पेड़ की शाखाएं खुल गईं, जिससे पूरे खूबसूरत जंगल में जादुई चमकते कप केक की बौछार हो गई!"
    ],
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
    readsCount: 980,
    isSaved: false
  },
  {
    id: 'story-ocean-1',
    title: 'Bubbles The Dolphin & The Cyber Coral Reef',
    theme: 'Deep Ocean Whales 🐋',
    character: 'Bubbles the magic dolphin',
    adventureType: 'Underwater Heroics',
    content: [
      "Bubbles the dolphin dove deep into the fluorescent ocean and saw a cyber coral reef made of glowing computer chips.",
      "The neon lights of the cyber reef were flickering. Bubbles used her magic clicker sound waves to send code instructions down the current.",
      "The code was correct! The coral reef turned neon teal and green. The happy baby octopuses danced with joy!"
    ],
    hindiContent: [
      "बबल्स डॉल्फिन ने फ्लोरोसेंट महासागर में गहरी डुबकी लगाई और चमकती कंप्यूटर चिप्स से बनी एक साइबर कोरल रीफ देखी।",
      "साइबर रीफ की नियॉन लाइटें टिमटिमा रही थीं। बबल्स ने वर्तमान में कोड निर्देश भेजने के लिए अपनी जादुई क्लिकर ध्वनि तरंगों का उपयोग किया।",
      "कोड बिल्कुल सही था! कोरल रीफ नियॉन टील और हरे रंग में बदल गई। नन्हे ऑक्टोपस खुशी से नाचने लगे!"
    ],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
    readsCount: 1890,
    isSaved: true
  },
  {
    id: 'story-castles-1',
    title: 'Zara Wizard & The Flying Candy Castle',
    theme: 'Candy Castles 🍭',
    character: 'Zara the tiny wizard',
    adventureType: 'Magical Quest',
    content: [
      "Zara the tiny wizard waved her starry wand and flew up to the bubblegum clouds where the Flying Candy Castle floated.",
      "The chocolate river inside the castle stopped flowing because a big caramel bubble blocked the pipe.",
      "Zara recited the magic code spell: 'Bubble pop, caramel drop!' The caramel bubble burst and chocolate milk rained down safely!"
    ],
    hindiContent: [
      "नन्ही जादूगर ज़ारा ने अपनी तारों से भरी छड़ी लहराई और बबल गम बादलों की ओर उड़ गईं जहां फ्लाइंग कैंडी कैसल तैर रहा था।",
      "महल के अंदर चॉकलेट नदी का बहना बंद हो गया क्योंकि पाइप में एक बड़ा कारमेल का बुलबुला फंस गया था।",
      "ज़ारा ने जादुई कोड मंत्र पढ़ा: 'बबल पॉप, कारमेल ड्रॉप!' कारमेल का बुलबुला सुरक्षित रूप से फूट गया और चॉकलेट दूध की बारिश होने लगी!"
    ],
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    readsCount: 3410,
    isSaved: false
  },
  {
    id: 'story-space-2',
    title: 'The Lunar Robot Dancing Tournament',
    theme: 'Space Explorers 🚀',
    character: 'Sparky the robot',
    adventureType: 'Galaxy Quest',
    content: [
      "Sparky traveled to the Moon stadium to compete in the great galactic breakdance championship.",
      "His batteries were running low on planetary power, so his robot legs started shaking randomly.",
      "Little Maya plugged her clean solar solar energy charger into Sparky's back. Sparky did a giant backflip and won the golden space trophy!"
    ],
    hindiContent: [
      "स्पार्की महान गैलेक्टिक ब्रेकडांस चैंपियनशिप में प्रतिस्पर्धा करने के लिए चंद्रमा स्टेडियम गए।",
      "उनकी बैटरियों में ग्रहीय शक्ति कम हो रही थी, इसलिए उनके रोबोट के पैर बेतरतीब ढंग से कांपने लगे।",
      "नन्ही माया ने स्पार्की की पीठ में अपना स्वच्छ सौर ऊर्जा चार्जर प्लग कर दिया। स्पार्की ने एक विशाल बैकफ्लिप किया और स्वर्ण अंतरिक्ष ट्रॉफी जीती!"
    ],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    readsCount: 1120,
    isSaved: false
  },
  {
    id: 'story-dino-2',
    title: 'Triceratops Math School on Dino Hill',
    theme: 'Dinosaurs  Rex 🦖',
    character: 'Zara the tiny wizard',
    adventureType: 'Educational Rescue',
    content: [
      "Zara visited the friendly dinosaurs who wanted to learn basic coding math equations on the sandy beach.",
      "She wrote simple block puzzles on the sand: 'What is 3 dinosaurs plus 3 baby dinosaurs?'",
      "The baby Triceratops roared happily: 'Six!' and stamped their feet. Beautiful sparkling stars burst out of the prehistoric trees!"
    ],
    hindiContent: [
      "ज़ारा उन अनुकूल डायनासोरों से मिलने गईं जो रेतीले समुद्र तट पर बुनियादी कोडिंग गणित समीकरण सीखना चाहते थे।",
      "उन्होंने रेत पर सरल ब्लॉक पहेलियाँ लिखीं: '3 डायनासोर प्लस 3 बेबी डायनासोर कितने होते हैं?'",
      "छोटे ट्राइसेराटॉप्स खुशी से दहाड़े: 'छह!' और अपने पैर थपथपाए। प्रागैतिहासिक पेड़ों में से सुंदर चमकते सितारे फूट पड़े!"
    ],
    image: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=600&q=80',
    readsCount: 2480,
    isSaved: false
  },
  {
    id: 'story-forest-2',
    title: 'The Whispering Forest Logic Maze',
    theme: 'Enchanted Forest 🌳',
    character: 'Oliver the clever squirrel',
    adventureType: 'Logical Quest',
    content: [
      "Oliver found a hidden pathway in the trees made of beautiful green computer keys. It was a logic maze!",
      "A tiny ladybug said: 'Follow only the keys that make a path of green colors to reach the magic acorn chest.'",
      "Oliver hopped carefully from key to key. He reached the magic chest and unlocked +100 extra points for his friends!"
    ],
    hindiContent: [
      "ऑलिवर को पेड़ों में सुंदर हरे रंग की कंप्यूटर कुंजियों से बना एक छिपा हुआ रास्ता मिला। यह एक लॉजिक भूलभुलैया थी!",
      "एक छोटी सी लेडीबग ने कहा: 'जादुई बलूत संदूक तक पहुँचने के लिए केवल उन्हीं कुंजियों का अनुसरण करें जो हरे रंग का मार्ग बनाती हैं।'",
      "ऑलिवर एक कुंजी से दूसरी कुंजी पर सावधानी से कूदा। वह जादुई संदूक तक पहुँच गया और उसने अपने दोस्तों के लिए +100 अतिरिक्त अंक अनलॉक किए!"
    ],
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
    readsCount: 1590,
    isSaved: true
  },
  {
    id: 'story-ocean-2',
    title: 'The Rainbow Whale & The Coding Bubble Shield',
    theme: 'Deep Ocean Whales 🐋',
    character: 'Bubbles the magic dolphin',
    adventureType: 'Space Under Sea',
    content: [
      "A giant whale wanted to sing a song but a cold deep ocean storm was blowing cold water across the coral.",
      "Bubbles the dolphin programmed a magic code shield made of beautiful warm oxygen bubbles to cover the reef.",
      "The storm could not break the bubble shield! The giant whale sang a beautiful warm lullaby that made the ocean babies sleep peacefully."
    ],
    hindiContent: [
      "एक विशाल व्हेल गाना गाना चाहती थी लेकिन एक ठंडा गहरा समुद्री तूफान कोरल के पार ठंडा पानी ला रहा था।",
      "बबल्स डॉल्फिन ने रीफ को ढकने के लिए सुंदर गर्म ऑक्सीजन के बुलबुलों से बनी एक जादुई कोड ढाल बनाई।",
      "तूफान बुलबुला ढाल को नहीं तोड़ सका! विशाल व्हेल ने एक सुंदर गर्म लोरी गाई जिसने समुद्र के बच्चों को शांति से सुला दिया।"
    ],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
    readsCount: 2110,
    isSaved: false
  },
  {
    id: 'story-castles-2',
    title: 'The Lollipop Dragon & The Logic Shield',
    theme: 'Candy Castles 🍭',
    character: 'Maya the 8-year-old pilot',
    adventureType: 'Magical Defence',
    content: [
      "Maya flew her plane to the top tower of Candy Castle and found a tiny dragon crying because his candy scales lost their shine.",
      "The dragon needed sweet logic sparks to restore his energy. Maya gave him warm chocolate cookies and solved 3 spelling puzzles.",
      "The dragon was powered up! He flew high, breathed sparkly pink bubbles, and restored the candy castles to complete glory!"
    ],
    hindiContent: [
      "माया ने अपना हवाई जहाज कैंडी कैसल के शीर्ष टॉवर पर उड़ाया और एक छोटे से ड्रैगन को रोते हुए पाया क्योंकि उसके कैंडी तराजू की चमक चली गई थी।",
      "ड्रैगन को अपनी ऊर्जा बहाल करने के लिए मीठे लॉजिक स्पार्क्स की आवश्यकता थी। माया ने उसे गर्म चॉकलेट कुकीज़ दीं और 3 वर्तनी पहेलियाँ हल कीं।",
      "ड्रैगन को शक्ति मिल गई! वह ऊँचा उड़ा, चमकीले गुलाबी बुलबुले उड़ाए, और कैंडी महलों को पूरी महिमा में बहाल कर दिया!"
    ],
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    readsCount: 3480,
    isSaved: true
  }
];

export const GAMES_LIST: Game[] = [
  {
    id: 'game-math-1',
    title: 'Rocket Math Blitz 🚀',
    category: 'math',
    description: 'Solve dynamic addition formulas to power hyperdrive thrusters into deep orbit!',
    bgGradient: 'from-blue-500 to-indigo-600',
    icon: '🚀',
    rewardXP: 50,
    playCount: 4120,
    difficulty: 'Easy'
  },
  {
    id: 'game-spell-1',
    title: 'Magical Letter Quest 🦄',
    category: 'spelling',
    description: 'Click and burst floating rainbow bubbles to spell safe positive academic terms!',
    bgGradient: 'from-purple-500 to-pink-500',
    icon: '🦄',
    rewardXP: 60,
    playCount: 3890,
    difficulty: 'Medium'
  },
  {
    id: 'game-mem-1',
    title: 'Dino Card Match 🦖',
    category: 'memory',
    description: 'Flip prehistoric cartoon dinosaur cards to test memory logic and double your XP points!',
    bgGradient: 'from-amber-400 to-orange-500',
    icon: '🦖',
    rewardXP: 40,
    playCount: 5610,
    difficulty: 'Easy'
  },
  {
    id: 'game-code-1',
    title: 'Blocky Bots maze 🤖',
    category: 'coding',
    description: 'Connect command logic sequences to guide Sparky safely to the gold star flag!',
    bgGradient: 'from-emerald-400 to-teal-600',
    icon: '🤖',
    rewardXP: 100,
    playCount: 2980,
    difficulty: 'Hard'
  },
  {
    id: 'game-puz-1',
    title: 'Galaxy Star Constellations 🧩',
    category: 'puzzle',
    description: 'Click adjacent star pieces inside the orbital mesh grid to align the galaxy!',
    bgGradient: 'from-cyan-400 to-blue-600',
    icon: '🧩',
    rewardXP: 45,
    playCount: 3340,
    difficulty: 'Medium'
  }
];

export const CODING_LESSONS: CodingLesson[] = [
  {
    id: 'lesson-1',
    title: 'Level 1: Make Sparky Say Hello!',
    description: 'Arrange logical block sequences to display a positive robot greeting on our live console screen.',
    blocks: [
      { id: 'b1', label: 'print("Hello KidVerse!")', color: 'bg-blue-500', codeOutput: 'Hello KidVerse!' },
      { id: 'b2', label: 'sparky.jump()', color: 'bg-purple-500', codeOutput: '🚀 Sparky jumps 5 meters high!' },
      { id: 'b3', label: 'bg.setColor("yellow")', color: 'bg-amber-500', codeOutput: '🌟 Sky turns sunshine yellow' }
    ],
    hint: 'Look for the block that prints text to the screen!',
    targetOutput: 'Hello KidVerse!'
  },
  {
    id: 'lesson-2',
    title: 'Level 2: HTML Rainbow Heading',
    description: 'Build custom large titles using real primary web tags. Insert the main header block.',
    blocks: [
      { id: 'h1', label: '<h1>Magic Title</h1>', color: 'bg-rose-500', codeOutput: '<h1 style="color:red;font-size:24px;">Magic Title</h1>' },
      { id: 'p1', label: '<p>Small Text</p>', color: 'bg-teal-500', codeOutput: '<p>Small Text</p>' },
      { id: 'button', label: '<button>Click Me</button>', color: 'bg-indigo-500', codeOutput: '<button>Click Me</button>' }
    ],
    hint: 'An H1 tag makes the text large and super important!',
    targetOutput: '<h1 style="color:red;font-size:24px;">Magic Title</h1>'
  }
];

export const SEO_BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Best Coding Games for Kids: Turning Screen Time into Super Skills',
    slug: 'best-coding-games-for-kids',
    category: 'Coding for Kids',
    readTime: '4 min read',
    author: 'Dr. Emily Vance (EdTech Expert)',
    excerpt: 'Discover how game-based visual block coding activates critical logical pathways in children aged 6-10 while they experience pure interactive enjoyment.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    keywords: ['coding for kids', 'coding games for kids', 'HTML for kids', 'online coding classes for kids'],
    content: `
      <h2>Why Gamified Coding is the Future of Child Development</h2>
      <p>In modern education, teaching kids to program is no longer about raw typing syntax. Platforms like <strong>KidVerse AI</strong> utilize vibrant intuitive drag-and-drop components inspired by Google Blockly and Scratch to make algorithmic foundations second nature.</p>
      
      <h3>Top Benefits for 6–10 Year Olds</h3>
      <ul>
        <li><strong>Enhanced Logical Reasoning:</strong> Breaking big robotic instructions into micro-steps boosts math performance.</li>
        <li><strong>Safe Trial and Error:</strong> Coding errors aren't failures; they are playful bugs waiting to be squished.</li>
        <li><strong>High Engagement Time:</strong> Duolingo-style point multipliers ensure low bounce rate and positive continuous persistence.</li>
      </ul>

      <h3>How Parents Can Facilitate Learning at Home</h3>
      <p>Instead of strict timed study sessions, encourage your child to demonstrate their mini-creations. Ask questions like: <em>"How did you make the robot jump?"</em> Reinforcing their problem-solving builds lifetime self-efficacy.</p>
    `
  },
  {
    id: 'blog-2',
    title: 'Safe AI Tools for Children: The Parent Guide to Educational Screen Time',
    slug: 'safe-ai-tools-for-children',
    category: 'AI Learning',
    readTime: '5 min read',
    author: 'Rajesh Kumar (Senior Educator)',
    excerpt: 'Understand how custom guardrails, filtered language prompts, and warm motivational agents transform artificial intelligence into a reliable virtual study buddy.',
    image: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=600&q=80',
    keywords: ['safe AI for kids', 'AI learning for kids', 'kids learning platform', 'educational screen time ideas'],
    content: `
      <h2>The Blueprint for Child-Proofed Generative AI</h2>
      <p>Parents globally often worry about open-ended chat interactions. KidVerse AI incorporates multi-layered positive content enforcement ensuring that responses stay strictly educational, delightful, and age-adapted.</p>
      
      <h3>Key Safety Protocols Implemented</h3>
      <ol>
        <li><strong>Strict Theme Whitelisting:</strong> Stories focus exclusively on animals, space adventures, historical figures, and fairytales.</li>
        <li><strong>Positive Psychology Tone Check:</strong> The AI assistant 'Sparky' is programmed to respond with continuous motivation, encouraging growth mindset.</li>
        <li><strong>No Personal Data Harvesting:</strong> Complete compliance with modern COPPA standards to keep family profiles completely secured.</li>
      </ol>

      <p>Embracing curated digital literacy tools early gives Indian and American primary students critical distinct confidence in an automated global workforce.</p>
    `
  },
  {
    id: 'blog-3',
    title: 'Brain Development Games: Boosting Memory and Focus with Playful UI',
    slug: 'brain-development-games-kids',
    category: 'Brain Development',
    readTime: '3 min read',
    author: 'Sarah Jenkins (Child Psychologist)',
    excerpt: 'Explore the psychological effect of rewarding visual feedback loops, confetti animations, and colorful tokens on cognitive retention in younger demographics.',
    image: 'https://images.unsplash.com/photo-1548449112-96a38a643324?auto=format&fit=crop&w=600&q=80',
    keywords: ['fun learning games', 'educational activities for kids', 'brain development games', 'learning games for kids'],
    content: `
      <h2>Unlocking Neuroplasticity with Colorful Gamification</h2>
      <p>Children naturally process premium aesthetics quicker than flat plain text layout. When a correct spelling match triggers celebratory confetti bursts and celebratory sound emulation, the brain releases safe small bursts of dopamine linked directly to synaptic encoding.</p>
      
      <h3>Designing for Ultimate Retention</h3>
      <p>Our educational testing confirms that incorporating familiar cartoon characters alongside challenge modes improves persistence by up to <strong>310%</strong> compared to standard textbook worksheets.</p>
    `
  },
  {
    id: 'blog-4',
    title: 'Bilingual Screen-Time: Combining English & Hindi for Cognitive Growth',
    slug: 'bilingual-screen-time-hindi-english',
    category: 'Parenting Tips',
    readTime: '6 min read',
    author: 'Dr. Alok Sharma (Cognitive Linguist)',
    excerpt: 'Discover how alternating simple bedtime chapters between English and Hindi triggers superior synaptic language acquisition pathways in young Indian-American students.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
    keywords: ['online learning for children', 'bedtime stories for kids', 'safe AI for kids', 'kids learning platform'],
    content: `
      <h2>The Bilingual Edge in Early EdTech Design</h2>
      <p>When kids aged 6 to 10 alternate reading simple chapters in English with their corresponding Hindi translation, they construct parallel conceptual folders in their brain memory storage banks.</p>
      
      <h3>Why Bilingual Voice Narration Boosts Memory</h3>
      <p>Hearing natural accents in both primary English and mother-tongue Hindi models instills high cognitive retention. It encourages child engagement during story time and builds early multi-cultural empathy metrics.</p>
    `
  },
  {
    id: 'blog-5',
    title: 'How Indian and USA Schools Adopt Drag-and-Drop Coding Puzzles',
    slug: 'how-schools-adopt-block-coding',
    category: 'Coding for Kids',
    readTime: '5 min read',
    author: 'Mrs. Katherine Miller (Elementary IT Coordinator)',
    excerpt: 'A guide for teachers to easily introduce logical loop constructs, variable states, and basic HTML styling using gamified blocks in primary school computer labs.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    keywords: ['coding games for kids', 'HTML for kids', 'online coding classes for kids'],
    content: `
      <h2>Gamifying the School Computer Lab</h2>
      <p>Primary schools across USA and India are replacing dry textbook theories with colorful logical sandboxes. Using friendly visual block command puzzles keeps elementary students engaged, building critical logic sequences that boost general math calculation speeds.</p>
    `
  }
];

export const INITIAL_BADGES = [
  { id: 'b-start', title: 'First Steps 🐣', description: 'Joined the magical universe of KidVerse AI', icon: '🐣', earned: true, date: 'Today' },
  { id: 'b-story', title: 'Storyweaver 📖', description: 'Generated your very first custom AI storybook', icon: '📖', earned: true, date: 'Today' },
  { id: 'b-code', title: 'Coder Cadet 💻', description: 'Solved a logic sequence without any hints', icon: '💻', earned: false, date: '' },
  { id: 'b-streak', title: '3-Day Champ 🔥', description: 'Kept the learning flame burning for 3 straight days', icon: '🔥', earned: true, date: 'Yesterday' },
  { id: 'b-math', title: 'Math Einstein 🧠', description: 'Scored perfect combo in Rocket Math Blitz', icon: '🧠', earned: false, date: '' },
  { id: 'b-artist', title: 'Picasso Jr 🎨', description: 'Drawn and saved artwork in the Creativity Zone', icon: '🎨', earned: false, date: '' }
];
