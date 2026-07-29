const LEVELS = ['A1','A2','B1','B2','C1','C2'];
const LEVEL_NAMES = { A1:'Principiante', A2:'Básico', B1:'Intermedio', B2:'Intermedio alto', C1:'Avanzado', C2:'Maestría' };
const LEVEL_DESC = {
  A1: 'Entiendes y usas frases muy sencillas de uso cotidiano.',
  A2: 'Puedes comunicarte en tareas simples y cotidianas.',
  B1: 'Manejas situaciones habituales y puedes describir experiencias.',
  B2: 'Te comunicas con fluidez sobre temas variados, incluso abstractos.',
  C1: 'Te expresas con precisión y fluidez en casi cualquier contexto.',
  C2: 'Te expresas con total naturalidad y matices, como un hablante nativo culto.'
};

const PLACEMENT = [
  { q: "She ___ a teacher.", options: ["is","are","am","be"], correct: 0 },
  { q: "I have two ___.", options: ["cat","cats","cates","cat's"], correct: 1 },
  { q: "What ___ your name?", options: ["is","are","do","does"], correct: 0 },
  { q: "They ___ to the park yesterday.", options: ["go","goes","went","going"], correct: 2 },
  { q: "There ___ many books on the table.", options: ["is","are","be","was"], correct: 1 },
  { q: "I ___ finished my homework yet.", options: ["haven't","didn't","don't","wasn't"], correct: 0 },
  { q: "If it rains, I ___ stay home.", options: ["will","would","am","was"], correct: 0 },
  { q: "She has been living here ___ 2015.", options: ["for","since","from","at"], correct: 1 },
  { q: "By the time we arrived, the movie ___ already started.", options: ["has","had","have","was"], correct: 1 },
  { q: "I wish I ___ more time to travel.", options: ["have","had","has","having"], correct: 1 },
  { q: "The report ___ by the manager before the meeting.", options: ["was reviewed","reviewed","is review","review"], correct: 0 },
  { q: "Hardly ___ the meeting started when the fire alarm went off.", options: ["had","has","did","was"], correct: 0 },
  { q: "Not only ___ the deadline, but she also improved the design.", options: ["she met","did she meet","she did meet","met she"], correct: 1 },
  { q: "He talked as if he ___ everything about the topic.", options: ["knew","knows","know","is knowing"], correct: 0 },
  { q: "The committee's decision, ___ controversial, was ultimately upheld.", options: ["while","despite","because","so"], correct: 0 },
  { q: "Rarely ___ such dedication been witnessed in the workplace.", options: ["has","have","had","did"], correct: 0 },
  { q: "It is imperative that she ___ present at the hearing.", options: ["is","be","was","were"], correct: 1 },
  { q: "Seldom ___ he suspect that he was being watched.", options: ["did","does","had","was"], correct: 0 }
];

const PRACTICE = {
  A1: [
    { type:'mcq', q:"My brother ___ a doctor.", options:["am","is","are"], correct:1 },
    { type:'fill', q:"I ___ (be) from Mexico.", answer:"am" },
    { type:'tf', q:"'She go to school every day' is correct.", correct:false },
    { type:'mcq', q:"This is ___ apple.", options:["a","an","the"], correct:1 },
    { type:'fill', q:"There ___ three chairs in the room.", answer:"are" },
    { type:'mcq', q:"What time ___ it?", options:["is","are","do"], correct:0 },
    { type:'mcq', q:"I ___ hungry.", options:["am","is","are"], correct:0 },
    { type:'fill', q:"We ___ (have) a dog.", answer:"have" },
    { type:'tf', q:"'He like pizza' is correct.", correct:false },
    { type:'mcq', q:"___ you a student?", options:["Are","Is","Am"], correct:0 }
  ],
  A2: [
    { type:'mcq', q:"Yesterday, we ___ a movie.", options:["watch","watched","watching"], correct:1 },
    { type:'fill', q:"She ___ (not / like) coffee.", answer:"doesn't like" },
    { type:'tf', q:"'I have been to Paris last year' is correct.", correct:false },
    { type:'mcq', q:"Can you ___ me with this bag?", options:["help","helps","helping"], correct:0 },
    { type:'fill', q:"He is taller ___ his brother.", answer:"than" },
    { type:'mcq', q:"We ___ going to the beach tomorrow.", options:["are","is","am"], correct:0 },
    { type:'mcq', q:"She ___ swim very well.", options:["can","cans","canning"], correct:0 },
    { type:'fill', q:"I ___ (go) to the gym every morning.", answer:"go" },
    { type:'tf', q:"'I didn't went to school' is correct.", correct:false },
    { type:'mcq', q:"This cake is ___ than that one.", options:["gooder","better","best"], correct:1 }
  ],
  B1: [
    { type:'mcq', q:"If I ___ you, I would apologize.", options:["am","was","were"], correct:2 },
    { type:'fill', q:"She has worked here ___ five years.", answer:"for" },
    { type:'tf', q:"'I am used to wake up early' is correct.", correct:false },
    { type:'mcq', q:"The book ___ by millions of people.", options:["read","reads","was read"], correct:2 },
    { type:'fill', q:"By next year, I ___ (finish) my degree.", answer:"will have finished" },
    { type:'mcq', q:"She said she ___ tired.", options:["is","was","be"], correct:1 },
    { type:'mcq', q:"I ___ never been to Japan.", options:["have","has","had"], correct:0 },
    { type:'fill', q:"If I ___ (have) more money, I would travel more.", answer:"had" },
    { type:'tf', q:"'I have lived here since three years' is correct.", correct:false },
    { type:'mcq', q:"You ___ study harder if you want to pass.", options:["should","would","might"], correct:0 }
  ],
  B2: [
    { type:'mcq', q:"___ I known about the traffic, I would have left earlier.", options:["Had","If","Would"], correct:0 },
    { type:'fill', q:"He denied ___ (take) the money.", answer:"taking" },
    { type:'tf', q:"'Despite of the rain, we went out' is correct.", correct:false },
    { type:'mcq', q:"The more you practice, the ___ you get.", options:["better","best","good"], correct:0 },
    { type:'fill', q:"It's high time we ___ (leave).", answer:"left" },
    { type:'mcq', q:"She's the one ___ helped me yesterday.", options:["who","which","whose"], correct:0 },
    { type:'mcq', q:"I'd rather you ___ that again.", options:["didn't do","don't do","not do"], correct:0 },
    { type:'fill', q:"She apologized ___ (be) late.", answer:"for being" },
    { type:'tf', q:"'I look forward to meet you' is correct.", correct:false },
    { type:'mcq', q:"No sooner ___ he arrived than it started raining.", options:["had","did","has"], correct:0 }
  ],
  C1: [
    { type:'mcq', q:"___ under any circumstances should you share your password.", options:["Not","Never","Under"], correct:1 },
    { type:'fill', q:"Had I known, I ___ (act) differently.", answer:"would have acted" },
    { type:'tf', q:"'She is the one who's book I borrowed' is correct.", correct:false },
    { type:'mcq', q:"Little ___ he know what awaited him.", options:["did","does","had"], correct:0 },
    { type:'fill', q:"The proposal, ___ merits are debatable, was rejected.", answer:"whose" },
    { type:'mcq', q:"Were it not for your help, I ___ have failed.", options:["would","will","had"], correct:0 },
    { type:'mcq', q:"Only after the meeting ___ the truth.", options:["he learned","did he learn","he did learn"], correct:1 },
    { type:'fill', q:"She would rather you ___ (not / tell) anyone.", answer:"didn't tell" },
    { type:'tf', q:"'It's about time you left' is correct.", correct:true },
    { type:'mcq', q:"Such ___ his enthusiasm that everyone was inspired.", options:["was","is","were"], correct:0 }
  ],
  C2: [
    { type:'mcq', q:"Rarely ___ such dedication been witnessed.", options:["has","have","had"], correct:0 },
    { type:'fill', q:"Were the situation to deteriorate further, we ___ (have) no choice but to intervene.", answer:"would have" },
    { type:'tf', q:"'I'd sooner resign than compromising my values' is correct.", correct:false },
    { type:'mcq', q:"___ she brilliant, she would have solved it instantly.", options:["Were","Was","Had"], correct:0 },
    { type:'fill', q:"The findings, far from ___ (settle) the debate, only intensified it.", answer:"settling" },
    { type:'mcq', q:"So ___ was the criticism that he resigned the next day.", options:["harsh","harshly","more harsh"], correct:0 },
    { type:'tf', q:"'Seldom I have seen such courage' is correct.", correct:false },
    { type:'fill', q:"Nothing short of a miracle ___ (save) the company at this point.", answer:"could save" },
    { type:'mcq', q:"It is imperative that she ___ present at the hearing.", options:["is","be","was"], correct:1 },
    { type:'tf', q:"'Little did he suspect that he was being watched' is correct.", correct:true }
  ]
};
