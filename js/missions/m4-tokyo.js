// Mission data. Text here is spoken by Control and shown on screen.
export default {
  "id": "tokyo",
  "number": 4,
  "title": "The Tokyo Double Agent",
  "category": "espionage",
  "tagline": "An agency safehouse in Tokyo is raided. Someone inside the agency let the thief in.",
  "recap": "The Origami Key was stolen from our Tokyo safehouse. Someone with inside access helped.",
  "artifact": "The Origami Key",
  "captured": "Hana Sato, codename Kitsune",
  "start": "tyo",
  "locations": [
    {
      "id": "tyo",
      "name": "Tokyo",
      "country": "Japan",
      "lat": 35.68,
      "lon": 139.69
    },
    {
      "id": "kyo",
      "name": "Kyoto",
      "country": "Japan",
      "lat": 35.01,
      "lon": 135.77
    }
  ],
  "cast": {
    "hana": {
      "name": "Agent Hana Sato",
      "short": "Hana",
      "role": "Agency liaison, Tokyo station",
      "voice": {
        "gender": "f",
        "accent": [
          "en-US",
          "en-AU"
        ],
        "pitch": 1.1,
        "rate": 1.05
      },
      "dossier": "Our Tokyo liaison. Six years of flawless service. Assisting you on this case."
    },
    "kestrel": {
      "name": "Agent Kestrel",
      "short": "Kestrel",
      "role": "Agency field officer, the victim",
      "voice": {
        "gender": "m",
        "accent": [
          "en-GB",
          "en-AU"
        ],
        "pitch": 0.9,
        "rate": 0.9
      },
      "dossier": "Was guarding the Origami Key. Knocked out with sleeping gas."
    },
    "marcus": {
      "name": "Marcus Webb",
      "short": "Marcus",
      "role": "British embassy attaché",
      "voice": {
        "gender": "m",
        "accent": [
          "en-GB"
        ],
        "pitch": 0.85,
        "rate": 1
      },
      "dossier": "Knew the safehouse door code. Hana says he was seen nearby."
    },
    "kenji": {
      "name": "Kenji Mori",
      "short": "Kenji",
      "role": "Robotics CEO who built the key",
      "voice": {
        "gender": "m",
        "accent": [
          "en-US",
          "en-IN"
        ],
        "pitch": 1.05,
        "rate": 1.1
      },
      "dossier": "Designed the Origami Key. Nervous about lawsuits."
    },
    "yuki": {
      "name": "Yuki Tanabe",
      "short": "Yuki",
      "role": "Sushi chef and agency informant",
      "voice": {
        "gender": "f",
        "accent": [
          "en-AU",
          "en-GB"
        ],
        "pitch": 1.2,
        "rate": 1.15
      }
    }
  },
  "suspects": [
    "marcus",
    "kenji",
    "hana",
    "yuki"
  ],
  "briefing": [
    "{team}, Control. This one is personal.",
    "Two hours ago, someone broke into one of our own safehouses in Tokyo. They knocked out Agent Kestrel with sleeping gas and took the Origami Key: a microchip, folded like a paper crane, that unlocks every secret message our agency sends.",
    "On Kestrel's chest: a small brass chameleon.",
    "Only someone with inside knowledge could find that safehouse. Our Tokyo liaison, Agent Hana Sato, will assist you. She already has a suspect: the British attaché, Marcus Webb.",
    "Trust the evidence, detectives. Not the people."
  ],
  "callbacks": {
    "first": "Your first case, and it's a spy hunt. Welcome to the deep end.",
    "diamond": "Felix Sorrel says you're the reason he's given up magic. Good.",
    "train": "Remember the Signalman, who stole a conductor's identity? This syndicate loves a disguise.",
    "pharaoh": "After Egypt, Tokyo. From the oldest secrets to the newest.",
    "leonardo": "Countess Moreau is behind bars. The Chameleon is down another lieutenant, and probably annoyed."
  },
  "chapters": [
    {
      "title": "The Crime",
      "music": "briefing",
      "intro": "Tokyo. Neon rain. A safehouse above a noodle shop."
    },
    {
      "title": "The Pursuit",
      "music": "pursuit",
      "intro": "The key's tracker just pinged. Heading west, fast."
    },
    {
      "title": "The Investigation",
      "music": "investigation",
      "intro": "Kyoto. Temples, lanterns, and people who saw nothing."
    },
    {
      "title": "The Twist",
      "music": "tension",
      "intro": "Kestrel is awake. And he remembers."
    },
    {
      "title": "The Showdown",
      "music": "showdown",
      "intro": "Bullet train back to Tokyo. Keep up."
    }
  ],
  "flow": [
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c8",
    "c9",
    "c10",
    "c11",
    "c12",
    "c13",
    "c14"
  ],
  "challenges": {
    "c1": {
      "type": "interrogation",
      "chapter": 1,
      "tier": 1,
      "title": "The Groggy Agent",
      "character": "kestrel",
      "intro": "Agent Kestrel. Ice pack on his head. Refusing hospital.",
      "opener": "I'm fine. Mostly. Ask quickly before I fall asleep again.",
      "goal": "find out who knew the safehouse door code, and what Kestrel saw before he passed out.",
      "topics": [
        {
          "id": "code",
          "key": true,
          "k": [
            "code",
            "door code",
            "password",
            "who knew",
            "knew",
            "access",
            "get in",
            "door",
            "keypad"
          ],
          "say": "The door has a keypad. Only three people knew the code: me, our liaison Hana Sato, and Marcus Webb from the British embassy. Nobody else.",
          "note": "only Kestrel, Hana Sato, and Marcus Webb knew the door code",
          "hint": "who knew the door code",
          "ask": "Who knew the door code?"
        },
        {
          "id": "saw",
          "key": true,
          "k": [
            "see",
            "saw",
            "remember",
            "notice",
            "attacker",
            "who did",
            "what happened",
            "last thing",
            "before"
          ],
          "say": "Just a shape in the gas. A bag swinging past my face. Hanging from it, a tiny charm shaped like a fox.",
          "note": "the attacker's bag had a little fox charm",
          "hint": "what Kestrel saw before he passed out",
          "ask": "What did you see?"
        },
        {
          "id": "key",
          "k": [
            "origami key",
            "chip",
            "microchip",
            "crane",
            "what was stolen",
            "key"
          ],
          "say": "The Origami Key. A chip folded like a paper crane. With it, you can read every coded message we send. In the wrong hands, every agent in Asia is exposed."
        },
        {
          "id": "gas",
          "k": [
            "gas",
            "sleeping gas",
            "smell",
            "knocked out",
            "hurt"
          ],
          "say": "Sleeping gas through the air vent. Smelled like oranges. I hate oranges now."
        },
        {
          "id": "marcus",
          "k": [
            "marcus",
            "webb",
            "british",
            "embassy",
            "attache"
          ],
          "say": "Marcus? Stiff upper lip, lovely umbrella. I wouldn't have pegged him for it. But Hana seems sure."
        },
        {
          "id": "hana",
          "k": [
            "hana",
            "sato",
            "liaison"
          ],
          "say": "Hana arrived first after the alarm. Very fast. She's always very fast."
        },
        {
          "id": "chameleon",
          "k": [
            "chameleon",
            "brass",
            "lizard",
            "calling card"
          ],
          "say": "I woke up with a brass lizard on my chest. Nobody should wake up like that."
        }
      ],
      "evasive": [
        "My head hurts. Ask me something about the break-in.",
        "No idea. Sorry.",
        "Can we focus? I'm very sleepy."
      ],
      "success": "Three people knew the code. And the attacker carried a fox charm.",
      "evidence": [
        {
          "id": "code",
          "name": "Three people knew the code",
          "note": "Kestrel, Hana Sato, and Marcus Webb."
        },
        {
          "id": "foxcharm",
          "name": "Fox charm",
          "note": "The attacker's bag had a little fox charm."
        }
      ],
      "brief": "Kestrel says only three people knew the door code: himself, Hana Sato, and Marcus Webb. And the attacker's bag had a little fox charm."
    },
    "c2": {
      "type": "who_am_i",
      "chapter": 1,
      "tier": 3,
      "title": "The Codename",
      "intro": "The Chameleon's Tokyo operative uses a codename from Japanese folklore. Name it.",
      "clues": [
        "I'm a clever trickster spirit from Japanese folklore.",
        "In the stories, I can shapeshift into a human being, often a beautiful woman.",
        "Stone statues of me guard the shrines of Inari, the god of rice.",
        "As I grow older and wiser, I grow extra tails. Up to nine.",
        "I'm a magical fox."
      ],
      "prompt": "What am I?",
      "accept": [
        "kitsune",
        "fox",
        "fox spirit",
        "nine tailed fox",
        "nine tails",
        "kitsuné"
      ],
      "answer": "A kitsune, the fox spirit",
      "hints": [
        "It's an animal.",
        "It has a bushy tail. Many of them."
      ],
      "success": "Kitsune. A fox spirit that wears a human face.",
      "evidence": {
        "id": "kitsune",
        "name": "Codename Kitsune",
        "note": "The Chameleon's Tokyo operative is codenamed Kitsune, the fox spirit."
      },
      "brief": "Intercepted chatter says The Chameleon's Tokyo operative uses the codename Kitsune, a shapeshifting fox spirit."
    },
    "c3": {
      "type": "odd_one_out",
      "chapter": 1,
      "tier": 2,
      "title": "The Safehouse Floor",
      "intro": "One item on the safehouse floor proves this was an inside job.",
      "prompt": "Which item is the odd one out?",
      "fits": [
        {
          "label": "a crumpled rice ball wrapper from a convenience store",
          "k": [
            "rice ball",
            "wrapper",
            "onigiri",
            "convenience"
          ]
        },
        {
          "label": "a subway card with two hundred yen on it",
          "k": [
            "subway",
            "card",
            "yen",
            "train card"
          ]
        },
        {
          "label": "a can of hot coffee from a vending machine",
          "k": [
            "coffee",
            "can",
            "vending",
            "machine"
          ]
        },
        {
          "label": "a clear plastic umbrella",
          "k": [
            "umbrella",
            "plastic"
          ]
        },
        {
          "label": "a receipt from the noodle shop downstairs",
          "k": [
            "receipt",
            "noodle"
          ]
        }
      ],
      "odd": [
        {
          "label": "a tiny origami fox, folded from a page of the agency's own codebook",
          "k": [
            "origami",
            "fox",
            "codebook",
            "origami fox",
            "folded"
          ],
          "why": "That fox was folded from our own codebook. Only agency staff have those pages. This was an inside job."
        },
        {
          "label": "a torn corner of the agency's secret codebook",
          "k": [
            "codebook",
            "torn",
            "corner",
            "secret",
            "agency"
          ],
          "why": "Only agency staff carry codebook pages. Someone inside the agency was here."
        }
      ],
      "hints": [
        "Which item could only come from inside the agency?"
      ],
      "success": "An inside job. Somebody in our own agency was in that room.",
      "evidence": {
        "id": "insider",
        "name": "Codebook page",
        "note": "Agency codebook paper found at the scene. An insider was involved."
      },
      "brief": "A page from our own codebook was found at the scene. Someone inside the agency was involved."
    },
    "c4": {
      "type": "where_in_world",
      "chapter": 2,
      "tier": 1,
      "title": "The Bullet Train",
      "intro": "The key is on the bullet train, heading west. Where did it stop?",
      "clues": [
        "For more than a thousand years, this city was the home of Japan's emperors.",
        "Rearrange the letters of this city's name and you get Tokyo.",
        "It's famous for the Golden Pavilion, a temple covered in real gold leaf.",
        "Thousands of bright orange torii gates climb a mountain at its Fushimi Inari shrine.",
        "In its old Gion district, you might see a geisha hurrying to an appointment."
      ],
      "prompt": "Which city is the key in?",
      "accept": [
        "kyoto",
        "kioto",
        "key auto",
        "kyo to"
      ],
      "answer": "Kyoto",
      "hints": [
        "It's an anagram of Tokyo.",
        "It starts with K."
      ],
      "success": "Kyoto. The old capital. Swap two syllables of Tokyo, and you're there.",
      "evidence": {
        "id": "kyoto",
        "name": "Key in Kyoto",
        "note": "The Origami Key's tracker stopped in Kyoto."
      },
      "brief": "The tracker stopped in Kyoto, the old imperial capital."
    },
    "c5": {
      "type": "codebreaker",
      "chapter": 2,
      "tier": 2,
      "title": "The Tracker Ping",
      "travel": "kyo",
      "travelLine": "Kyoto. One last scrambled ping from the tracker.",
      "variants": [
        {
          "prompt": [
            "The ping is three numbers. Six. Fifteen. Twenty-four.",
            "A equals one, B equals two."
          ],
          "display": "6 · 15 · 24   (A=1, B=2…)",
          "ask": "What word is it?",
          "accept": [
            "fox",
            "fox shrine",
            "the fox"
          ],
          "answer": "FOX",
          "hints": [
            "Six is F.",
            "It's an animal."
          ],
          "explain": "6 is F, 15 is O, 24 is X."
        },
        {
          "prompt": [
            "The ping reads: Find Orange eXits.",
            "The X is a capital letter."
          ],
          "display": "Find Orange eXits",
          "ask": "Take the first letter of each word.",
          "accept": [
            "fox",
            "fox shrine",
            "the fox"
          ],
          "answer": "FOX",
          "hints": [
            "F, O...",
            "It's an animal."
          ],
          "explain": "F, O, X."
        }
      ],
      "success": "Fox. The fox shrine at Fushimi Inari. Foxes again.",
      "evidence": {
        "id": "inari",
        "name": "Fox shrine",
        "note": "The key's last ping came from the fox shrine of Fushimi Inari."
      },
      "brief": "The tracker's last ping came from the fox shrine of Fushimi Inari, where stone foxes guard thousands of orange gates."
    },
    "c6": {
      "type": "choose_path",
      "chapter": 3,
      "tier": 1,
      "title": "Two Leads in Kyoto",
      "intro": "Hana insists Marcus is here. Our informant Yuki saw something at the shrine. Who first?",
      "options": [
        {
          "label": "Meet Yuki the sushi chef at the shrine",
          "k": [
            "yuki",
            "chef",
            "sushi",
            "informant",
            "shrine"
          ],
          "say": "To the shrine. Ten thousand gates. Wear comfortable shoes.",
          "then": [
            "c7a"
          ]
        },
        {
          "label": "Confront Marcus Webb at his hotel, like Hana suggests",
          "k": [
            "marcus",
            "webb",
            "hotel",
            "confront",
            "british",
            "attache"
          ],
          "say": "Marcus it is. Hana will be pleased.",
          "then": [
            "c7b"
          ]
        }
      ],
      "brief": "We went to meet Yuki."
    },
    "c7a": {
      "type": "interrogation",
      "chapter": 3,
      "tier": 1,
      "title": "The Sushi Chef",
      "character": "yuki",
      "intro": "Yuki, sushi chef and informant. Sharpening a knife. Not reassuring.",
      "opener": "Detectives! Sit, sit. No sushi today, sorry. Today I gossip.",
      "goal": "find out whether Marcus Webb has an alibi, and who Yuki saw at the shrine.",
      "topics": [
        {
          "id": "alibi",
          "key": true,
          "k": [
            "marcus",
            "webb",
            "alibi",
            "british",
            "attache",
            "embassy",
            "where was"
          ],
          "say": "Mister Marcus? He was at my counter in Tokyo last night, at the embassy dinner. Forty guests. From eight until midnight. He ate eleven pieces of eel. He could not be at that safehouse.",
          "note": "Marcus Webb was at the embassy dinner during the break-in",
          "hint": "whether Marcus has an alibi",
          "ask": "Where was Marcus last night?"
        },
        {
          "id": "woman",
          "key": true,
          "k": [
            "saw",
            "see",
            "shrine",
            "this morning",
            "who",
            "person",
            "someone",
            "anyone",
            "notice"
          ],
          "say": "At the shrine at dawn, a woman in a dark raincoat hurried down through the gates. A little fox charm on her bag. She bowed to a stone fox, and left something at its feet.",
          "note": "a woman with a fox-charm bag was at the shrine",
          "hint": "who Yuki saw at the shrine",
          "ask": "Who did you see at the shrine?"
        },
        {
          "id": "left",
          "k": [
            "left something",
            "feet",
            "what did she leave",
            "left"
          ],
          "say": "Something small. A paper crane, maybe. When I looked, it was gone. Somebody else picked it up."
        },
        {
          "id": "hana",
          "k": [
            "hana",
            "sato",
            "liaison"
          ],
          "say": "Hana-san? She came to my restaurant once. Ordered nothing. Asked many questions. Very polite. Very cold tea."
        },
        {
          "id": "knife",
          "k": [
            "knife",
            "sharp",
            "sushi",
            "fish"
          ],
          "say": "This knife is older than you. Sharper too."
        },
        {
          "id": "kenji",
          "k": [
            "kenji",
            "mori",
            "ceo",
            "robot"
          ],
          "say": "The robot man? He eats only cucumber rolls. Suspicious."
        }
      ],
      "evasive": [
        "Hmm. I don't gossip about that.",
        "Ask me better, detective.",
        "No idea. Next."
      ],
      "success": "Marcus has an alibi. And a woman with a fox charm was at the shrine. Hana was wrong.",
      "evidence": [
        {
          "id": "marcusalibi",
          "name": "Marcus's alibi",
          "note": "Marcus Webb was at an embassy dinner with forty guests during the break-in."
        },
        {
          "id": "foxwoman",
          "name": "The woman at the shrine",
          "note": "A woman with a fox-charm bag was at the shrine at dawn."
        }
      ],
      "brief": "Yuki says Marcus Webb was at an embassy dinner with forty guests during the break-in. And at the shrine at dawn, she saw a woman with a fox-charm bag."
    },
    "c7b": {
      "type": "two_truths_lie",
      "chapter": 3,
      "tier": 1,
      "title": "The Attaché",
      "speaker": "marcus",
      "intro": "Marcus Webb, holding a cup of tea. Not surprised to see you. Use what Kestrel told you.",
      "statements": [
        {
          "text": "During the break-in, I was at the embassy dinner in Tokyo. Forty guests saw me.",
          "k": [
            "embassy",
            "dinner",
            "forty guests"
          ],
          "proof": "The guest list and photos confirm it."
        },
        {
          "text": "At the fox shrine this morning, I saw a woman with a fox charm on her bag leave something at a statue's feet.",
          "k": [
            "fox charm",
            "woman",
            "shrine",
            "statue"
          ],
          "proof": "He has a photo. Blurry, but the fox charm is clear."
        },
        {
          "text": [
            "I never knew the code to that safehouse door.",
            "Nobody ever told me the safehouse door code."
          ],
          "lie": true,
          "k": [
            "never knew",
            "code",
            "door code",
            "nobody told"
          ],
          "why": "Kestrel told you only three people knew the code, and Marcus was one of them."
        }
      ],
      "hints": [
        "What did Kestrel say about the door code?",
        "Kestrel named three people who knew it."
      ],
      "success": "He knew the code. He's British intelligence, hunting the same leak. Hana was wrong.",
      "evidence": [
        {
          "id": "marcusalibi",
          "name": "Marcus's alibi",
          "note": "Marcus Webb was at an embassy dinner with forty guests during the break-in."
        },
        {
          "id": "foxwoman",
          "name": "The woman at the shrine",
          "note": "A woman with a fox-charm bag was at the shrine at dawn."
        }
      ],
      "brief": "Marcus Webb was at an embassy dinner during the break-in. He saw a woman with a fox-charm bag at the shrine this morning."
    },
    "c8": {
      "type": "twenty_questions",
      "chapter": 3,
      "tier": 2,
      "title": "The Hiding Place",
      "intro": "The woman bought one item at a gift shop. The key is inside. Twenty questions.",
      "subject": "What did she hide the Origami Key inside?",
      "accept": [
        "lucky cat",
        "maneki neko",
        "cat",
        "beckoning cat",
        "waving cat",
        "cat statue",
        "money cat",
        "cat figurine"
      ],
      "answer": "a maneki-neko, a waving lucky cat figurine",
      "facts": [
        {
          "k": [
            "animal",
            "creature",
            "shaped like"
          ],
          "a": true,
          "hint": "It's shaped like an animal.",
          "label": "Animal shape"
        },
        {
          "k": [
            "alive",
            "living",
            "real animal",
            "pet"
          ],
          "a": false,
          "label": "Alive"
        },
        {
          "k": [
            "fox"
          ],
          "a": false,
          "say": "Not a fox. Good guess, considering this case.",
          "label": "Fox"
        },
        {
          "k": [
            "dog",
            "bird",
            "crane",
            "dragon",
            "fish",
            "tiger",
            "rabbit"
          ],
          "a": false,
          "label": "Other animals"
        },
        {
          "k": [
            "ceramic",
            "porcelain",
            "pottery",
            "clay",
            "china"
          ],
          "a": true,
          "label": "Ceramic"
        },
        {
          "k": [
            "metal",
            "gold",
            "wood",
            "wooden",
            "plastic",
            "paper"
          ],
          "a": false,
          "say": "No. It's ceramic, painted with a little gold.",
          "label": "Material"
        },
        {
          "k": [
            "small",
            "big",
            "size",
            "large",
            "fit",
            "hand"
          ],
          "say": "About the size of a teapot.",
          "label": "Size",
          "a": true
        },
        {
          "k": [
            "luck",
            "lucky",
            "fortune",
            "good luck",
            "money"
          ],
          "a": true,
          "hint": "It's supposed to bring good luck and money to shops.",
          "label": "Lucky"
        },
        {
          "k": [
            "wave",
            "waving",
            "paw",
            "arm",
            "hand up",
            "raised",
            "beckon",
            "move"
          ],
          "a": true,
          "say": "Yes. It has one paw raised, waving you in.",
          "label": "Waving paw"
        },
        {
          "k": [
            "shop",
            "restaurant",
            "store",
            "window",
            "counter"
          ],
          "a": true,
          "say": "Yes. You see them in shop windows all over Japan.",
          "label": "Seen in shops"
        },
        {
          "k": [
            "white",
            "colour",
            "color",
            "red",
            "black"
          ],
          "say": "Usually white, with a red collar and a little bell.",
          "label": "Colour",
          "a": true
        },
        {
          "k": [
            "bell",
            "collar"
          ],
          "a": true,
          "label": "Bell"
        },
        {
          "k": [
            "electronic",
            "battery",
            "robot",
            "machine"
          ],
          "say": "Some versions have a battery so the paw waves. This one does.",
          "a": true,
          "label": "Battery"
        },
        {
          "k": [
            "food",
            "eat",
            "sushi"
          ],
          "a": false,
          "label": "Food"
        },
        {
          "k": [
            "hollow",
            "inside",
            "empty",
            "container"
          ],
          "a": true,
          "label": "Hollow"
        },
        {
          "k": [
            "toy",
            "doll",
            "statue",
            "figure",
            "figurine",
            "ornament"
          ],
          "a": true,
          "say": "It's a figurine. An ornament.",
          "label": "Figurine"
        },
        {
          "k": [
            "cat",
            "kitten"
          ],
          "a": true,
          "say": "Yes! It's a cat. Now what kind?",
          "label": "Cat"
        }
      ],
      "hints": [
        "Picture the welcoming ornament in a Japanese shop window."
      ],
      "success": "A lucky cat. The key is in its battery compartment.",
      "evidence": {
        "id": "cat",
        "name": "Lucky cat",
        "note": "The Origami Key is hidden inside a waving lucky cat figurine."
      },
      "brief": "The woman bought a waving lucky cat figurine, a maneki-neko. The key is hidden in its battery compartment."
    },
    "c9": {
      "type": "codebreaker",
      "chapter": 4,
      "tier": 1,
      "title": "Kestrel Remembers",
      "intro": [
        "Kestrel heard the attacker whisper a name. His brain scrambled it."
      ],
      "variants": [
        {
          "prompt": [
            "He remembers it backwards. A. N. A. H."
          ],
          "display": "A · N · A · H",
          "ask": "Read it the right way round. What name is it?",
          "accept": [
            "hana",
            "hana sato",
            "agent hana",
            "sato"
          ],
          "answer": "HANA",
          "hints": [
            "Read the letters from last to first.",
            "It's a name you've heard on this case."
          ],
          "explain": "A-N-A-H backwards is Hana."
        },
        {
          "prompt": [
            "He remembers numbers. Eight. One. Fourteen. One.",
            "A equals one, B equals two."
          ],
          "display": "8 · 1 · 14 · 1   (A=1, B=2…)",
          "ask": "What name is it?",
          "accept": [
            "hana",
            "hana sato",
            "agent hana",
            "sato"
          ],
          "answer": "HANA",
          "hints": [
            "Eight is H.",
            "It's a name you've heard on this case."
          ],
          "explain": "8 is H, 1 is A, 14 is N, 1 is A."
        },
        {
          "prompt": [
            "He remembers the attacker saying: Hidden Agent, Now Active."
          ],
          "display": "Hidden Agent, Now Active.",
          "ask": "Take the first letter of each word.",
          "accept": [
            "hana",
            "hana sato",
            "agent hana",
            "sato"
          ],
          "answer": "HANA",
          "hints": [
            "H, A...",
            "It's a name you've heard on this case."
          ],
          "explain": "H, A, N, A."
        }
      ],
      "success": "Hana. Our own liaison. The one who blamed Marcus. We have a double agent.",
      "evidence": {
        "id": "hana",
        "name": "The double agent",
        "note": "Kestrel heard the name Hana. Our own liaison is the double agent."
      },
      "brief": "Kestrel remembers the attacker's whispered name: Hana. Our own liaison, Hana Sato, is the double agent."
    },
    "c10": {
      "type": "deduction",
      "chapter": 4,
      "tier": 3,
      "title": "The Misdirection",
      "question": "Think back. Why did Hana insist from the start that Marcus Webb was the thief?",
      "accept": [
        "frame",
        "framed",
        "blame",
        "distract",
        "distraction",
        "mislead",
        "buy time",
        "suspect her",
        "look away",
        "cover",
        "escape",
        "get away",
        "wrong person",
        "throw us off",
        "trick",
        "innocent",
        "wouldnt suspect",
        "not suspect",
        "suspicion"
      ],
      "answer": "To keep us chasing Marcus, so nobody would suspect her while she got the key away.",
      "hints": [
        "If everyone is watching Marcus, who are they not watching?",
        "She needed time to escape."
      ],
      "success": "Misdirection. While we chased Marcus, Hana got a head start.",
      "evidence": {
        "id": "misdirect",
        "name": "Misdirection",
        "note": "Hana framed Marcus to buy time."
      },
      "brief": "Hana pointed us at Marcus to buy herself time."
    },
    "c11": {
      "type": "two_truths_lie",
      "chapter": 4,
      "tier": 4,
      "title": "Kestrel's Memory",
      "speaker": "kestrel",
      "intro": "Kestrel's memory is foggy. Three memories. One is false.",
      "statements": [
        {
          "text": "The attacker typed the door code without a moment's hesitation.",
          "k": [
            "typed",
            "code",
            "hesitation",
            "without"
          ],
          "proof": "The keypad log shows a perfect first try."
        },
        {
          "text": "The bag that swung past my face had a little fox charm on it.",
          "k": [
            "fox charm",
            "bag",
            "swung"
          ],
          "proof": "It matches what witnesses saw at the shrine."
        },
        {
          "text": [
            "The attacker was a tall man in a business suit.",
            "I'm sure the attacker was a big man, broad shoulders, in a suit."
          ],
          "lie": true,
          "k": [
            "tall man",
            "business suit",
            "big man",
            "suit",
            "man"
          ],
          "why": "Witnesses at the shrine saw a woman with that fox-charm bag. Kestrel's memory is foggy, and Hana told him it was a man in a suit."
        }
      ],
      "hints": [
        "Who did witnesses see carrying the fox-charm bag?"
      ],
      "success": "And who told him it was a man in a suit? Hana.",
      "evidence": {
        "id": "falsememory",
        "name": "Planted memory",
        "note": "Hana planted the idea of a man in a suit."
      },
      "brief": "Kestrel realises Hana planted the idea that the attacker was a man in a suit."
    },
    "c12": {
      "type": "where_in_world",
      "chapter": 5,
      "tier": 3,
      "title": "The Handoff",
      "travel": "tyo",
      "travelLine": "Tokyo. Hana hands off the key at nine p.m. at a famous landmark.",
      "clues": [
        "It's often called the busiest pedestrian crossing in the world.",
        "When the lights turn green, up to three thousand people cross at once, from every direction.",
        "Giant video screens tower over it from every building.",
        "Outside the station is a bronze statue of a loyal dog, Hachiko, who waited for his owner every day for nearly ten years.",
        "It's in the Shibuya district."
      ],
      "prompt": "Where is the handoff?",
      "accept": [
        "shibuya",
        "shibuya crossing",
        "scramble crossing",
        "hachiko",
        "shibuya scramble",
        "crossing"
      ],
      "answer": "Shibuya Crossing",
      "hints": [
        "It's a street crossing.",
        "Think of the loyal dog statue."
      ],
      "success": "Shibuya Crossing. A thousand people. One fox charm.",
      "evidence": {
        "id": "shibuya",
        "name": "The handoff",
        "note": "Hana hands over the key at Shibuya Crossing at nine p.m."
      },
      "brief": "Hana is handing the lucky cat to a buyer at Shibuya Crossing at nine p.m."
    },
    "c13": {
      "type": "choose_path",
      "chapter": 5,
      "tier": 4,
      "title": "Into the Crowd",
      "intro": "Eight fifty-nine. How do we play it?",
      "options": [
        {
          "label": "Watch from a café window high above the crossing",
          "k": [
            "cafe",
            "window",
            "above",
            "watch",
            "high"
          ],
          "say": "The café. Perfect view, terrible coffee."
        },
        {
          "label": "Hide inside giant mascot costumes in the crowd",
          "k": [
            "mascot",
            "costume",
            "costumes",
            "crowd",
            "hide"
          ],
          "say": "Mascots. You're a giant smiling dumpling. Dignity is overrated."
        }
      ],
      "brief": "Agency officers take positions around the crossing."
    },
    "c14": {
      "type": "deduction",
      "chapter": 5,
      "tier": 1,
      "title": "The Arrest",
      "final": true,
      "intro": "Lights turn green. In the crowd, a woman with a fox charm holds a small box. Your call.",
      "question": "Name the double agent, tell me where we are, and tell me what the key is hidden in.",
      "parts": [
        {
          "label": "double agent",
          "who": true,
          "accept": [
            "hana",
            "sato",
            "hana sato",
            "liaison",
            "kitsune",
            "agent sato",
            "agent hana"
          ]
        },
        {
          "label": "location",
          "accept": [
            "shibuya",
            "shibuya crossing",
            "crossing",
            "scramble",
            "hachiko"
          ]
        },
        {
          "label": "hiding place",
          "accept": [
            "lucky cat",
            "maneki neko",
            "cat",
            "beckoning cat",
            "waving cat",
            "battery"
          ]
        }
      ],
      "decoys": [
        [
          "marcus",
          "webb",
          "attache"
        ],
        [
          "kenji",
          "mori",
          "ceo"
        ],
        [
          "yuki",
          "chef"
        ],
        [
          "kestrel"
        ]
      ],
      "hints": [
        "Who knew the code, carried a fox charm, and blamed Marcus?",
        "What did she buy at the gift shop?",
        "Where is the handoff?"
      ],
      "answer": "Hana Sato, at Shibuya Crossing. The key is inside the lucky cat.",
      "success": "Agents close in. Inside the lucky cat: the Origami Key.",
      "evidence": {
        "id": "arrest",
        "name": "Arrest warrant",
        "note": "Hana Sato, arrested at Shibuya Crossing."
      }
    }
  },
  "finale": [
    "Hana Sato, codename Kitsune, is in custody. Six years inside our agency.",
    "In her bag, a brass chameleon. Everyone wears a mask, detectives.",
    "Case closed, {team}. Arigato."
  ],
  "finaleRevealed": [
    "Agents arrest Hana Sato at Shibuya Crossing. I connected the last dots for you. The key is safe, and so is every agent in Asia."
  ],
  "solution": [
    "The double agent was Hana Sato, our own Tokyo liaison, codename Kitsune, working for The Chameleon.",
    "She knew the safehouse door code. She gassed Kestrel through the vent, took the Origami Key, and dropped a scrap of agency codebook on the way.",
    "Then she arrived first at the scene, planted the idea that the attacker was a man in a suit, and pointed everyone at Marcus Webb. Marcus had an alibi all along.",
    "She took the bullet train to Kyoto, hid the key inside a waving lucky cat, and doubled back to Tokyo to sell it at Shibuya Crossing.",
    "Her fox charm and her own whispered name gave her away. A fox spirit wears a human face. So did Hana."
  ]
};
