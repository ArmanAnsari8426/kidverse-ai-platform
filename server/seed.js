require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Story = require('./models/Story');
const Blog = require('./models/Blog');
const Notification = require('./models/Notification');

const seed = async () => {
  await connectDB();

  await User.deleteMany({});
  await Story.deleteMany({});
  await Blog.deleteMany({});
  await Notification.deleteMany({});

  console.log('🗑️  Cleared old data from kidverse_ai database');

  // Create Admin
  const admin = await User.create({
    name: 'KidVerse Admin',
    email: 'admin@kidverse.ai',
    password: 'Admin@12345',
    role: 'admin',
    avatar: '👮',
    country: 'USA',
    childProfiles: [],
  });

  // Create Parent with 2 child profiles
  const parent = await User.create({
    name: 'Family Guardian',
    email: 'parent@family.com',
    password: 'Kidverse@123',
    role: 'parent',
    avatar: '🛡️',
    country: 'India',
    childProfiles: [
      {
        name: 'Aarav Leo',
        avatar: '🦄',
        xp: 450,
        stars: 65,
        streak: 5,
        age: 8,
        screenTimeMinutes: 30,
        badges: [
          { badgeId: 'b-start', earned: true, date: 'Today' },
          { badgeId: 'b-story', earned: true, date: 'Today' },
          { badgeId: 'b-streak', earned: true, date: 'Yesterday' },
        ],
        unlockedLevels: new Map([
          ['game-math-1', 2],
          ['game-spell-1', 1],
          ['game-mem-1', 3],
          ['game-code-1', 1],
          ['game-puz-1', 1],
        ]),
      },
      {
        name: 'Diya Star',
        avatar: '🦁',
        xp: 120,
        stars: 15,
        streak: 1,
        age: 6,
        screenTimeMinutes: 20,
        badges: [
          { badgeId: 'b-start', earned: true, date: 'Yesterday' },
        ],
      },
    ],
  });

  // Set active child profile
  parent.activeChildProfileId = parent.childProfiles[0]._id.toString();
  await parent.save();

  // Create Kid account
  const kid = await User.create({
    name: 'Aarav Leo',
    email: 'aarav@kidverse.local',
    password: 'KidPin@1234',
    role: 'kid',
    avatar: '🦄',
    pin: '1234',
    country: 'India',
    childProfiles: [
      {
        name: 'Aarav Leo',
        avatar: '🦄',
        xp: 450,
        stars: 65,
        streak: 5,
        age: 8,
        screenTimeMinutes: 30,
      },
    ],
  });
  kid.activeChildProfileId = kid.childProfiles[0]._id.toString();
  await kid.save();

  console.log('👥 3 Users created (admin, parent, kid)');

  // Create Stories
  const stories = await Story.insertMany([
    {
      title: 'Captain Maya & The Milky Way Jelly River',
      theme: 'Space Explorers 🚀',
      character: 'Maya the 8-year-old pilot',
      adventureType: 'Cosmic Quest',
      content: [
        'Captain Maya zoomed past the solar rings in her super-giggle rocket ship! Suddenly, she discovered a giant river of strawberry gelatin flowing across the stars.',
        'The strawberry jelly river was freezing because of cosmic space winds. Maya realized she had to warm it up to help the wobbly space aliens.',
        'She activated her solar heat beam and played a happy dance beat. The space gelatin river melted into warm, delicious jelly. The aliens cheered!',
      ],
      hindiContent: [
        'कैप्टन माया अपने सुपर-गिगल रॉकेट जहाज में सौर छल्लों के पार चली गईं! अचानक, उन्होंने सितारों के बीच स्ट्रॉबेरी जेली की एक विशाल नदी देखी।',
        'अंतरिक्ष की ठंडी हवाओं के कारण जेली की नदी जम रही थी। माया को एहसास हुआ कि उन्हें एलियंस की मदद के लिए इसे गर्म करना होगा।',
        'उन्होंने अपने सोलर हीट बीम को चालू किया और डांस बीट बजाई! जेली नदी गर्म हो गई। एलियंस खुशी से झूम उठे!',
      ],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
      readsCount: 1520,
      createdBy: admin._id,
    },
    {
      title: 'Sparky and the Friendly Rainbow Triceratops',
      theme: 'Dinosaurs 🦖',
      character: 'Sparky the robot',
      adventureType: 'Funny Quest',
      content: [
        'Deep in the marshmallow mountains of dinosaur island, Sparky met a colorful dinosaur with big golden horns.',
        'The dinosaur was sad because he lost his shiny yellow math puzzle key in the candy bushes.',
        'Sparky used his magic laser to search the bushes. He found the key! The dinosaur turned bright rainbow colors!',
      ],
      hindiContent: [
        'डायनासोर द्वीप के मार्शमैलो पहाड़ों में, स्पार्की एक रंगीन डायनासोर से मिले जिसके बड़े सुनहरे सींग थे।',
        'डायनासोर दुखी था क्योंकि उसने कैंडी झाड़ियों में अपनी गणित पहेली की चाबी खो दी थी।',
        'स्पार्की ने चाबी ढूंढ निकाली! डायनासोर इतना खुश हुआ कि वह इंद्रधनुषी रंग में बदल गया!',
      ],
      image: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=600&q=80',
      readsCount: 2340,
      createdBy: admin._id,
    },
    {
      title: 'Oliver Squirrel & The Tree of Acorn Riddles',
      theme: 'Enchanted Forest 🌳',
      character: 'Oliver the clever squirrel',
      adventureType: 'Mystery Riddle',
      content: [
        'Oliver found a giant ancient oak tree that could whisper clever mathematical riddles.',
        'The tree whispered: "If you have 5 golden acorns and I give you 4 more, how many shine in your bag?"',
        'Oliver shouted "NINE!" and the tree branches unlocked, showering the forest with magical glowing cupcakes!',
      ],
      hindiContent: [
        'ऑलिवर को एक विशाल ओक का पेड़ मिला जो गणितीय पहेलियां सुना सकता था।',
        'पेड़ ने पूछा: "5 बलूत + 4 बलूत = कितने?" ऑलिवर ने जवाब दिया "नौ!"',
        'पेड़ की शाखाएं खुल गईं और जंगल में जादुई कपकेक बरसने लगे!',
      ],
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
      readsCount: 980,
      createdBy: admin._id,
    },
    {
      title: 'Bubbles The Dolphin & The Cyber Coral Reef',
      theme: 'Deep Ocean Whales 🐋',
      character: 'Bubbles the magic dolphin',
      adventureType: 'Underwater Heroics',
      content: [
        'Bubbles dove deep into the fluorescent ocean and saw a cyber coral reef made of glowing computer chips.',
        'The neon lights were flickering. Bubbles used her magic clicker sound waves to send code instructions.',
        'The code was correct! The coral reef turned neon teal and green. The baby octopuses danced with joy!',
      ],
      hindiContent: [
        'बबल्स ने गहरे समुद्र में डुबकी लगाई और चमकती कंप्यूटर चिप्स से बनी साइबर कोरल रीफ देखी।',
        'बबल्स ने जादुई क्लिकर ध्वनि तरंगों से कोड निर्देश भेजे।',
        'कोड सही था! कोरल रीफ नियॉन टील और हरे रंग में बदल गई! ऑक्टोपस खुशी से नाचने लगे!',
      ],
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
      readsCount: 1890,
      createdBy: admin._id,
    },
    {
      title: 'Zara Wizard & The Flying Candy Castle',
      theme: 'Candy Castles 🍭',
      character: 'Zara the tiny wizard',
      adventureType: 'Magical Quest',
      content: [
        'Zara waved her starry wand and flew up to the bubblegum clouds where the Flying Candy Castle floated.',
        'The chocolate river stopped flowing because a big caramel bubble blocked the pipe.',
        'Zara recited the magic spell: "Bubble pop, caramel drop!" The caramel burst and chocolate milk rained down!',
      ],
      hindiContent: [
        'ज़ारा ने अपनी तारों वाली छड़ी लहराई और बबल गम बादलों में उड़ गईं जहां फ्लाइंग कैंडी कैसल तैर रहा था।',
        'चॉकलेट नदी का बहना बंद हो गया क्योंकि कारमेल का बुलबुला पाइप में फंस गया था।',
        'ज़ारा ने मंत्र पढ़ा: "बबल पॉप, कारमेल ड्रॉप!" कारमेल फूट गया और चॉकलेट दूध की बारिश होने लगी!',
      ],
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
      readsCount: 3410,
      createdBy: admin._id,
    },
    {
      title: 'The Lunar Robot Dancing Tournament',
      theme: 'Space Explorers 🚀',
      character: 'Sparky the robot',
      adventureType: 'Galaxy Dance',
      content: [
        'Sparky traveled to the Moon stadium to compete in the great galactic breakdance championship.',
        'His batteries were running low on planetary power, so his robot legs started shaking randomly.',
        'Little Maya plugged her solar charger into Sparky. Sparky did a giant backflip and won the golden trophy!',
      ],
      hindiContent: [
        'स्पार्की महान गैलेक्टिक ब्रेकडांस चैंपियनशिप में भाग लेने के लिए चंद्रमा स्टेडियम गए।',
        'उनकी बैटरियों में शक्ति कम हो रही थी, इसलिए उनके रोबोट के पैर कांपने लगे।',
        'माया ने स्पार्की में सोलर चार्जर लगाया। स्पार्की ने विशाल बैकफ्लिप किया और स्वर्ण ट्रॉफी जीती!',
      ],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
      readsCount: 1120,
      createdBy: admin._id,
    },
  ]);

  console.log(`📚 ${stories.length} stories inserted into MongoDB`);

  // Link saved stories to parent's first child profile
  parent.childProfiles[0].savedStories = [stories[0]._id, stories[2]._id, stories[4]._id];
  await parent.save();

  // Create Blogs
  const blogs = await Blog.insertMany([
    {
      title: 'Best Coding Games for Kids: Turning Screen Time into Super Skills',
      slug: 'best-coding-games-for-kids',
      category: 'Coding for Kids',
      readTime: '4 min read',
      author: 'Dr. Emily Vance',
      excerpt: 'Discover how game-based visual block coding activates critical logical pathways in children aged 6-10.',
      content: '<h2>Why Gamified Coding is the Future</h2><p>Platforms like KidVerse AI use vibrant drag-and-drop components to make algorithmic foundations second nature for kids.</p><h3>Benefits</h3><ul><li>Enhanced logical reasoning</li><li>Safe trial and error</li><li>Duolingo-style engagement</li></ul>',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      keywords: ['coding for kids', 'coding games for kids', 'HTML for kids', 'online coding classes for kids'],
      publishedBy: admin._id,
    },
    {
      title: 'Safe AI Tools for Children: Parent Guide to Educational Screen Time',
      slug: 'safe-ai-tools-for-children',
      category: 'AI Learning',
      readTime: '5 min read',
      author: 'Rajesh Kumar',
      excerpt: 'How custom guardrails and warm motivational agents transform AI into a reliable study buddy.',
      content: '<h2>Child-Proofed Generative AI</h2><p>KidVerse AI ensures responses stay strictly educational, delightful, and age-adapted for kids 6-10.</p><h3>Safety Protocols</h3><ol><li>Strict theme whitelisting</li><li>Positive psychology tone</li><li>No personal data harvesting</li></ol>',
      image: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=600&q=80',
      keywords: ['safe AI for kids', 'AI learning for kids', 'kids learning platform'],
      publishedBy: admin._id,
    },
    {
      title: 'Brain Development Games: Boosting Memory with Playful UI',
      slug: 'brain-development-games-kids',
      category: 'Brain Development',
      readTime: '3 min read',
      author: 'Sarah Jenkins',
      excerpt: 'The psychological effect of confetti animations and colorful tokens on cognitive retention.',
      content: '<h2>Unlocking Neuroplasticity</h2><p>Colorful feedback loops release dopamine linked to synaptic encoding in young brains. KidVerse AI improves persistence by up to 310%.</p>',
      image: 'https://images.unsplash.com/photo-1548449112-96a38a643324?auto=format&fit=crop&w=600&q=80',
      keywords: ['brain development games', 'learning games for kids', 'educational activities for kids'],
      publishedBy: admin._id,
    },
    {
      title: 'Bilingual Learning: Combining English & Hindi for Cognitive Growth',
      slug: 'bilingual-hindi-english-learning',
      category: 'Parenting Tips',
      readTime: '6 min read',
      author: 'Dr. Alok Sharma',
      excerpt: 'How alternating story chapters between English and Hindi triggers superior language acquisition.',
      content: '<h2>The Bilingual Edge</h2><p>When kids alternate reading simple chapters in English with Hindi translations, they build parallel cognitive pathways.</p>',
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
      keywords: ['online learning for children', 'bedtime stories for kids', 'kids learning platform'],
      publishedBy: admin._id,
    },
    {
      title: 'How Schools Adopt Drag-and-Drop Coding Puzzles',
      slug: 'schools-adopt-block-coding',
      category: 'Coding for Kids',
      readTime: '5 min read',
      author: 'Katherine Miller',
      excerpt: 'A guide for teachers to introduce logical loops and HTML styling using gamified blocks.',
      content: '<h2>Gamifying the Computer Lab</h2><p>Schools across India and USA are replacing dry textbook theories with colorful logical sandboxes.</p>',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      keywords: ['coding games for kids', 'HTML for kids', 'online coding classes for kids'],
      publishedBy: admin._id,
    },
  ]);

  console.log(`📝 ${blogs.length} blogs inserted into MongoDB`);

  // Create Notifications
  await Notification.insertMany([
    {
      title: 'Welcome to KidVerse AI!',
      body: 'Start with block coding or generate a bilingual magic bedtime story. All data stored locally in MongoDB.',
      target: 'All Users',
      createdBy: admin._id,
    },
    {
      title: 'Live Dashboards Active',
      body: 'Parent and Admin analytics now update in real time from your local MongoDB database.',
      target: 'Parents Only',
      createdBy: admin._id,
    },
  ]);

  console.log('🔔 Notifications inserted');
  console.log('');
  console.log('✅ ========================================');
  console.log('✅  KidVerse AI Database Seeded Successfully!');
  console.log('✅ ========================================');
  console.log('');
  console.log('📋 Login Credentials:');
  console.log('   ─────────────────────────────────────');
  console.log('   Admin:   admin@kidverse.ai  / Admin@12345');
  console.log('   Parent:  parent@family.com  / Kidverse@123');
  console.log('   Kid:     Aarav Leo          / PIN: 1234');
  console.log('   ─────────────────────────────────────');
  console.log('');
  console.log('📊 Data inserted:');
  console.log(`   • ${stories.length} bedtime stories`);
  console.log(`   • ${blogs.length} educational blogs`);
  console.log('   • 3 user accounts (admin, parent, kid)');
  console.log('   • 2 platform notifications');
  console.log('   • Child profiles with XP, badges, levels');
  console.log('');

  process.exit(0);
};

seed().catch((err) => {
  console.error('❌ Seed Error:', err.message);
  process.exit(1);
});
