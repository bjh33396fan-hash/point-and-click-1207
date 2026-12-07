// ROLE: the talking — dialogue trees for all twelve characters: Bramble, the magpie, Mrs Beetle, Hoot the owl,
// Sheldon the lantern snail, Grandad Newt (asleep in the mill loft), Newt the
// miller, Queen Clover the bee, Hazel the squirrel, Tumble the mole, Inkwell
// the hedgehog, keeper of the Book of the Wood, who knew Pip's mum, and Mum
// herself, Moss, by her cold hearth. Bramble remembers what Pip did:
// ask about the music box and he tells Pip where the oil and the key are;
// try the oak door first and he teases Pip for it later.
export const DIALOGUE = {
  bramble: {
    speaker: 'Bramble the toad',
    // Opening line depends on memory: first meeting, tried door, asked, done.
    open(state) {
      const m = state.memory.bramble;
      if (!state.flags.metBramble) {
        return {
          text: '“Pip! Your first winter round — your mum carried that satchel thirty snows. First snow at midnight, and the Old Oak’s music box is silent. If it doesn’t play, no burrow will close its door.”',
          choices: [
            { label: '“How do I wake the box?”', next: 'oil' },
            { label: '“How do I get into the oak?”', next: 'door' },
            { label: '“Later, Bramble.”', next: 'bye' },
          ],
        };
      }
      if (m.includes('tried the door first') && !state.flags.askedBox) {
        return {
          text: '“Back from the door already? Locked, like I said it would be. Ask me about the box, little one — I keep its secrets.”',
          choices: [
            { label: '“Tell me about the box.”', next: 'oil' },
            { label: '“I’ll manage.”', next: 'bye' },
          ],
        };
      }
      if (state.flags.boxPlaying) {
        return {
          text: '“Hear that? Every burrow in the wood is shutting its door. You did it, Pip.”',
          choices: [{ label: '“We did it together.”', next: 'bye' }],
        };
      }
      if (state.flags.askedBox && !state.flags.hasOil && !state.flags.boxOiled) {
        return {
          text: '“The oil is in my cart drawer, like I said. Take it — the box matters more than my takings.”',
          choices: [{ label: '“Thank you.”', next: 'bye' }],
        };
      }
      return {
        text: state.flags.ciderGiven
          ? '“Newt’s cider has me warm to the toes. Now — the snow won’t wait, Pip. What do you need?”'
          : '“The snow won’t wait, Pip. What do you need?”',
        choices: [
          { label: '“How do I wake the box?”', next: 'oil' },
          { label: '“How do I get into the oak?”', next: 'door' },
          { label: '“Later, Bramble.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      oil: {
        text: '“Its cogs are dry — take the hazel oil from my cart drawer. The magpie has the lost tooth, and Mrs Beetle the crank. Lucky you carry their post.”',
        set: { askedBox: true },
        remember: 'asked about the music box',
        choices: [
          { label: '“And the door key?”', next: 'door' },
          { label: '“Thank you!”', next: 'bye' },
        ],
      },
      door: {
        text: '“The key’s under the third toadstool step. I hid it there when my knees got too old for the stairs.”',
        set: { askedBox: true },
        remember: 'asked about the music box',
        choices: [{ label: '“Thank you!”', next: 'bye' }],
      },
      bye: {
        text: '“Go on, then. Midnight is coming.”',
        choices: [],
      },
    },
  },
  magpie: {
    speaker: 'Magpie',
    open(state) {
      if (state.flags.magpieLetter) {
        return {
          text: '“Chak! Best letter all winter. The pin? Keep it — it belongs to the box anyway.”',
          choices: [{ label: '“Thanks, magpie.”', next: 'bye' }],
        };
      }
      return {
        text: '“Chak-chak!” The magpie eyes your satchel. “Post? Is there post for me? I pay in shiny things.”',
        choices: [
          { label: '“What shiny things?”', next: 'pool' },
          { label: 'Leave her be.', next: 'bye' },
        ],
      };
    },
    nodes: {
      pool: {
        text: '“Chak!” She flashes a silver pin she fished from the puddle. Give her the letter addressed to her, and it is yours.',
        choices: [{ label: '“Deal.”', next: 'bye' }],
      },
      bye: { text: 'The magpie goes back to polishing a bottle cap.', choices: [] },
    },
  },
  newt: {
    speaker: 'Newt the miller',
    open(state) {
      if (state.flags.newtLetter) {
        return {
          text: '“Did Bramble get his cider? Go on, little courier — the wheel and I will wait out the snow.”',
          choices: [{ label: '“Stay warm, Newt.”', next: 'bye' }],
        };
      }
      return {
        text: '“Post, at this hour? Come in out of the cold. I’m milling the last flour before the stream freezes.”',
        choices: [
          { label: '“Is the stream freezing?”', next: 'ice' },
          { label: '“Who needs the flour?”', next: 'flour' },
          { label: '“Goodnight, Newt.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      ice: {
        text: '“Bank to bank by midnight. The snowdrops always come up the night before — Mrs Beetle loves the first one.”',
        choices: [
          { label: '“Who needs the flour?”', next: 'flour' },
          { label: '“Thanks!”', next: 'bye' },
        ],
      },
      flour: {
        text: '“Every burrow in the wood. But no one shuts their door till the Old Oak’s song plays — so you’d better hurry.”',
        choices: [{ label: '“I’m on my way.”', next: 'bye' }],
      },
      bye: { text: 'Newt goes back to his wheel, humming.', choices: [] },
    },
  },
  beetle: {
    speaker: 'Mrs Beetle',
    open(state) {
      const f = state.flags;
      if (f.snowdropGiven) {
        return {
          text: '“The first snowdrop, in my own thimble. Now I can sleep the whole winter happy. Goodnight, Pip.”',
          choices: [{ label: '“Goodnight, Mrs Beetle.”', next: 'bye' }],
        };
      }
      if (f.beetleLetter) {
        return {
          text: '“My sister’s coming in spring! Did you see the snowdrops by the stream, dear? I do love the first one.”',
          choices: [
            { label: '“What was the crank for?”', next: 'crank' },
            { label: '“I’ll look for one.”', next: 'bye' },
          ],
        };
      }
      return {
        text: '“Is that the post? I’ve been waiting all week on a letter from my sister.”',
        choices: [
          { label: '“Do you know the music box?”', next: 'box' },
          { label: '“Let me check my satchel.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      box: {
        text: '“Know it? My husband wound it every winter. His old crank is still on my mantel — no use to me now.”',
        choices: [{ label: '“Your letter’s here somewhere…”', next: 'bye' }],
      },
      crank: {
        text: '“Three turns, never four, he always said. Four and the song plays too fast and the snow won’t listen.”',
        choices: [{ label: '“Three turns. Got it.”', next: 'bye' }],
      },
      bye: { text: 'Mrs Beetle pulls her shawl tight and waves.', choices: [] },
    },
  },
  owl: {
    speaker: 'Hoot the owl',
    open(state) {
      if (state.flags.scarfGiven) {
        return {
          text: '“Warm as a nest. Hoo. The clouds are past the hills now — go and wind that box, little courier.”',
          choices: [{ label: '“On my way!”', next: 'bye' }],
        };
      }
      return {
        text: '“Hoo. Post, all the way up here? I’m watching the snow clouds. At midnight they touch the crown.”',
        choices: [
          { label: '“How do you know?”', next: 'watch' },
          { label: '“Aren’t you cold?”', next: 'cold' },
          { label: '“Goodnight, Hoot.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      watch: {
        text: '“Forty winters I’ve watched. The song must play before the clouds arrive, or every burrow sleeps in the cold.”',
        choices: [
          { label: '“Aren’t you cold?”', next: 'cold' },
          { label: '“I’ll hurry.”', next: 'bye' },
        ],
      },
      cold: {
        text: '“Freezing. I lent my red scarf to someone in spring and never saw it again. Hoo, hoo.”',
        choices: [{ label: '“I’ll keep an eye out.”', next: 'bye' }],
      },
      bye: { text: 'Hoot turns her great eyes back to the hills.', choices: [] },
    },
  },
  grandad: {
    speaker: 'Grandad Newt',
    open(state) {
      if (state.flags.grandadAwake && state.flags.bottleLetter) {
        return {
          text: '“A letter from my first mate, and the winter song tonight! Best first snow in ninety years, courier.”',
          choices: [{ label: '“See you at the Oak!”', next: 'bye' }],
        };
      }
      if (state.flags.grandadAwake) {
        return {
          text: '“Ninety winters I slept through the song. Not this one! Off you go, courier — I’ll be on the stairs.”',
          choices: [{ label: '“See you at the Oak!”', next: 'bye' }],
        };
      }
      return {
        text: '“Zzz… hard a-port… zzz… more flour, lads… zzz…” He is talking in his sleep.',
        choices: [
          { label: 'Shake him gently', next: 'shake' },
          { label: 'Let him sleep', next: 'bye' },
        ],
      };
    },
    nodes: {
      shake: {
        text: '“Mmf. Wake me when the kettle’s on.” He rolls over. Something strong to drink might do it — the tea room brews nettle.',
        choices: [{ label: '“I’ll be back.”', next: 'bye' }],
      },
      bye: { text: 'Grandad snores on, his nightcap bobble twitching.', choices: [] },
    },
  },
  bee: {
    speaker: 'Queen Clover',
    open(state) {
      const f = state.flags;
      if (f.beeWarm && f.beeLetter) {
        return {
          text: '“Warm paws and news from my sister. Buzz along, courier — the whole hive will hum the winter song with the Oak.”',
          choices: [{ label: '“Stay warm, Your Majesty!”', next: 'bye' }],
        };
      }
      if (f.beeWarm) {
        return {
          text: '“Toasty! Now, did the post bring anything for the Bee Tree? My sister always writes before the snow.”',
          choices: [{ label: '“Let me look in my satchel.”', next: 'bye' }],
        };
      }
      if (state.flags.hasMittens) {
        return {
          text: '“Bzz… brr… A courier, out on the first-snow night? I lost my mittens in spring and my feet are frozen to the step.”',
          choices: [
            { label: '“Are these yours, Your Majesty?”', next: 'found' },
            { label: '“What’s behind the hive door?”', next: 'hive' },
            { label: '“Hold on, Clover.”', next: 'bye' },
          ],
        };
      }
      return {
        text: '“Bzz… brr… A courier, out on the first-snow night? I lost my mittens in spring and my feet are frozen to the step.”',
        choices: [
          { label: '“Where did you lose them?”', next: 'lost' },
          { label: '“What’s behind the hive door?”', next: 'hive' },
          { label: '“I’ll find something.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      found: {
        text: '“My mittens! Six of them, and not one missing. Slip them on my feet, Pip — quick, before I freeze to the step.”',
        choices: [{ label: '“Right away.”', next: 'bye' }],
      },
      lost: {
        text: '“At the market, I think, buying seed cake. Somebody honest would have taken them to the post office.”',
        choices: [{ label: '“The lost-property crate!”', next: 'bye' }],
      },
      hive: {
        text: '“Ten thousand sleepy bees and a winter of honey. We close the door when the Oak’s song plays — not a moment before.”',
        choices: [{ label: '“Then I’d better hurry.”', next: 'bye' }],
      },
      bye: { text: 'Queen Clover tucks her feet under her wings and hums.', choices: [] },
    },
  },
  hazel: {
    speaker: 'Hazel the squirrel',
    open(state) {
      const f = state.flags;
      if (f.hazelLetter) {
        return {
          text: '“Filbert is safe for the winter — I can sleep now! Give Mr Beetle my love with that walnut.”',
          choices: [{ label: '“I will!”', next: 'bye' }],
        };
      }
      if (!f.storeLit) {
        return {
          text: '“Who’s there? Pip? Mind the sacks — my lamp went out and I can’t see my own tail. Three hundred and… oh, I’ve lost count again.”',
          choices: [
            { label: '“Your lamp needs a glowcap?”', next: 'lamp' },
            { label: '“Is that the winter list?”', next: 'list' },
            { label: '“I’ll be back.”', next: 'bye' },
          ],
        };
      }
      return {
        text: '“Light! Bless you, Pip. Now I can see you’ve got that look — the one couriers get when there’s a letter for me.”',
        choices: [
          { label: '“Is that the winter list?”', next: 'list' },
          { label: '“Let me find it.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      lamp: {
        text: '“A glowcap, yes — the ones on the Lily Pond bank burn all night. Mine burned out counting walnuts.”',
        choices: [{ label: '“I’ll bring one.”', next: 'bye' }],
      },
      list: {
        text: '“All ticked but two: twelve walnuts, and a letter from my brother Filbert. He went south for the winter.”',
        choices: [{ label: '“Maybe the post can help.”', next: 'bye' }],
      },
      bye: { text: 'Hazel goes back to counting, tail curled round her paws.', choices: [] },
    },
  },
  mole: {
    speaker: 'Tumble the mole',
    open(state) {
      if (state.flags.fallsSing) {
        return {
          text: '“Hear them? Glass bells, all the way down. The falls haven’t rung like that since I was a pup.”',
          choices: [
            { label: '“They’re beautiful, Tumble.”', next: 'bye' },
            { label: '“Come and hear the Oak sing tonight.”', next: 'bye' },
          ],
        };
      }
      if (state.flags.moleSees) {
        return {
          text: '“Hang the chime on the lip of the falls, courier. The wind does the rest.”',
          choices: [{ label: '“On my way.”', next: 'bye' }],
        };
      }
      return {
        text: '“Who’s there? A badger? A very small badger? I dropped my spectacles somewhere by the falls and now the whole world is fog.”',
        choices: [
          { label: '“What are you cutting?”', next: 'ice' },
          { label: '“I’ll look for them.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      ice: {
        text: '“Ice for the cold-stores, and a chime for the falls. They used to ring on the night of the winter song. Not since they froze so hard.”',
        choices: [{ label: '“I’ll find your spectacles.”', next: 'bye' }],
      },
      bye: { text: 'Tumble goes back to tapping the ice, by feel.', choices: [] },
    },
  },
  inkwell: {
    speaker: 'Inkwell the hedgehog',
    open(state) {
      if (state.flags.bookOpen) {
        return {
          text: '“Your page is open beside your mum’s, Pip. Go on — every kindness you do tonight, I’ll write down. That’s how a wood remembers.”',
          choices: [
            { label: '“Will you come and hear the song?”', next: 'song' },
            { label: '“I’d better run.”', next: 'bye' },
          ],
        };
      }
      if (state.flags.inkwellQuill) {
        return {
          text: '“Put your mum’s page back in the Book, dear, and we’ll start yours beside it.”',
          choices: [{ label: '“Right away.”', next: 'bye' }],
        };
      }
      return {
        text: '“Pip! Moss’s little one, with her satchel. Tonight’s your first first-snow round — and I’ve lost my quill. If nothing is written down, the wood forgets.”',
        choices: [
          { label: '“What is this place?”', next: 'book' },
          { label: '“I’ll find your quill.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      book: {
        text: '“The Book of the Wood. Every first snow, every courier’s round. Your mum’s thirty winters are in here. Her last page is waiting for you.”',
        choices: [{ label: '“I’ll find your quill.”', next: 'bye' }],
      },
      song: {
        text: '“Wouldn’t miss it. Someone has to write down how it sounded.”',
        choices: [{ label: '“See you in the hollow.”', next: 'bye' }],
      },
      bye: { text: 'Inkwell goes back to patting his pockets, muttering about feathers.', choices: [] },
    },
  },
  mum: {
    speaker: 'Mum',
    open(state) {
      if (state.flags.mumSeal) {
        return {
          text: '“My seal, under your name, in the Book. I knew you’d carry it further than I ever did. Go on, love — the Oak is waiting.”',
          choices: [
            { label: '“Will you come and hear it?”', next: 'come' },
            { label: '“Back soon, Mum.”', next: 'bye' },
          ],
        };
      }
      if (state.flags.hearthLit) {
        return {
          text: '“Warm as a nest again. Keep my seal safe, Pip — Inkwell keeps the Book under the Oak’s roots. Your page goes beside mine.”',
          choices: [
            { label: '“Will you come and hear the song?”', next: 'come' },
            { label: '“I’ll press it in the Book.”', next: 'bye' },
          ],
        };
      }
      return {
        text: '“Pip! In my old satchel — let me look at you. Mind the cold, love, the fire’s gone out. My paws are too stiff to carry wood home this year.”',
        choices: [
          { label: '“Mum, is it scary, the first snow round?”', next: 'first' },
          { label: '“Why did you stop carrying the post?”', next: 'paws' },
          { label: '“I’ll warm the house, Mum.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      first: {
        text: '“My first, I cried at every door. Then old Bramble gave me cider, and the magpie gave me cheek, and by midnight the whole wood knew my name. They’ll know yours.”',
        choices: [{ label: '“I won’t let them down.”', next: 'bye' }],
      },
      paws: {
        text: '“Thirty first snows, love. The satchel was always going to be yours — I only hoped for one more winter. Now I get to hear about it instead.”',
        choices: [{ label: '“I’ll tell you every stop.”', next: 'bye' }],
      },
      come: {
        text: '“Up all those Oak stairs? For my Pip’s first song — just try and stop me. Save me a place at the front.”',
        choices: [{ label: '“Right beside me.”', next: 'bye' }],
      },
      bye: { text: 'Mum tucks Pip’s scarf in tighter, the way she always has.', choices: [] },
    },
  },
  snail: {
    speaker: 'Sheldon the lantern snail',
    open(state) {
      if (state.flags.snailFed) {
        return {
          text: '“Mmm, honey. I’ve sent my cousins up the hollow stairs — no mouse will trip tonight.”',
          choices: [{ label: '“Thank you, Sheldon!”', next: 'bye' }],
        };
      }
      return {
        text: '“Evening, courier. I’ve been crossing this cap since Tuesday. Hungry work. Is that honey I smell from the bakery?”',
        choices: [
          { label: '“Where are you going?”', next: 'where' },
          { label: '“I’ll see what I can do.”', next: 'bye' },
        ],
      };
    },
    nodes: {
      where: {
        text: '“To the music box, of course. Everyone goes. I set off early — last year I arrived for the spring song.”',
        choices: [{ label: '“See you there.”', next: 'bye' }],
      },
      bye: { text: 'Sheldon slides on, one inch at a time.', choices: [] },
    },
  },
};

// Walk a dialogue: returns {text, choices} for the current node.
// `node` is 'open' or a node id; applying a node sets flags and memory.
export function dialogueStep(tree, node, state) {
  if (node === 'open') return tree.open(state);
  const n = tree.nodes[node];
  if (!n) return { text: '', choices: [] };
  if (n.set) Object.assign(state.flags, n.set);
  if (n.remember && !state.memory.bramble.includes(n.remember)) state.memory.bramble.push(n.remember);
  return { text: n.text, choices: n.choices || [] };
}
