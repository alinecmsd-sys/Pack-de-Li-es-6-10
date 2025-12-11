import { Lesson } from '../types';

export const lesson6: Lesson = {
  id: 'l6',
  number: 6,
  title: "Opposite Adjectives",
  description: "Describing objects using opposites.",
  vocabulary: [
    { id: 'v6-1', word: "Big / Small", translation: "Grande / Pequeno", tts: "Big, Small" },
    { id: 'v6-2', word: "Deep / Shallow", translation: "Fundo / Raso", tts: "Deep, Shallow" },
    { id: 'v6-3', word: "Hard / Soft", translation: "Duro / Macio", tts: "Hard, Soft" },
    { id: 'v6-4', word: "Heavy / Light", translation: "Pesado / Leve", tts: "Heavy, Light" },
    { id: 'v6-5', word: "Wide / Narrow", translation: "Largo / Estreito", tts: "Wide, Narrow" },
    { id: 'v6-6', word: "Fast / Slow", translation: "Rápido / Lento", tts: "Fast, Slow" },
    { id: 'v6-7', word: "Hot / Cold", translation: "Quente / Frio", tts: "Hot, Cold" },
    { id: 'v6-8', word: "Clean / Dirty", translation: "Limpo / Sujo", tts: "Clean, Dirty" },
    { id: 'v6-9', word: "Tall / Short", translation: "Alto / Baixo", tts: "Tall, Short" },
    { id: 'v6-10', word: "New / Old", translation: "Novo / Velho", tts: "New, Old" }
  ],
  phrases: [
    { id: 'p6-1', text: "The box is very heavy.", translation: "A caixa é muito pesada.", type: 'affirmative', tts: "The box is very heavy." },
    { id: 'p6-2', text: "The lake is deep.", translation: "O lago é fundo.", type: 'affirmative', tts: "The lake is deep." },
    { id: 'p6-3', text: "My pillow is soft.", translation: "Meu travesseiro é macio.", type: 'affirmative', tts: "My pillow is soft." },
    { id: 'p6-4', text: "The wall is not low.", translation: "O muro não é baixo.", type: 'negative', tts: "The wall is not low." },
    { id: 'p6-5', text: "This car is not slow.", translation: "Este carro não é lento.", type: 'negative', tts: "This car is not slow." },
    { id: 'p6-6', text: "The room is not dirty.", translation: "O quarto não está sujo.", type: 'negative', tts: "The room is not dirty." },
    { id: 'p6-7', text: "Is the river shallow?", translation: "O rio é raso?", type: 'interrogative', tts: "Is the river shallow?" },
    { id: 'p6-8', text: "Is your house new?", translation: "Sua casa é nova?", type: 'interrogative', tts: "Is your house new?" },
    { id: 'p6-9', text: "Is the box big or small?", translation: "A caixa é grande ou pequena?", type: 'interrogative', tts: "Is the box big or small?" }
  ],
  exercises: [
    { id: 'e6-1', scrambled_words: ["box", "is", "the", "heavy"], answer: "the box is heavy", translation: "A caixa é pesada.", tts: "The box is heavy." },
    { id: 'e6-2', scrambled_words: ["is", "not", "river", "deep", "the"], answer: "the river is not deep", translation: "O rio não é fundo.", tts: "The river is not deep." },
    { id: 'e6-3', scrambled_words: ["pillow", "is", "your", "soft", "?"], answer: "is your pillow soft ?", translation: "Seu travesseiro é macio?", tts: "Is your pillow soft?" },
    { id: 'e6-4', scrambled_words: ["car", "is", "this", "fast", "very"], answer: "this car is very fast", translation: "Este carro é muito rápido.", tts: "This car is very fast." },
    { id: 'e6-5', scrambled_words: ["street", "narrow", "is", "the"], answer: "the street is narrow", translation: "A rua é estreita.", tts: "The street is narrow." }
  ]
};

export const lesson7: Lesson = {
  id: 'l7',
  number: 7,
  title: "Countries, Nationalities & Feelings",
  description: "Where are you from and how do you feel?",
  vocabulary: [
    { id: 'v7-1', word: "Brazil / Brazilian", translation: "Brasil / Brasileiro", tts: "Brazil, Brazilian" },
    { id: 'v7-2', word: "USA / American", translation: "EUA / Americano", tts: "USA, American" },
    { id: 'v7-3', word: "Japan / Japanese", translation: "Japão / Japonês", tts: "Japan, Japanese" },
    { id: 'v7-4', word: "Italy / Italian", translation: "Itália / Italiano", tts: "Italy, Italian" },
    { id: 'v7-5', word: "Happy", translation: "Feliz", tts: "Happy" },
    { id: 'v7-6', word: "Sad", translation: "Triste", tts: "Sad" },
    { id: 'v7-7', word: "Angry", translation: "Bravo", tts: "Angry" },
    { id: 'v7-8', word: "Tired", translation: "Cansado", tts: "Tired" },
    { id: 'v7-9', word: "Hungry", translation: "Com fome", tts: "Hungry" },
    { id: 'v7-10', word: "Thirsty", translation: "Com sede", tts: "Thirsty" }
  ],
  phrases: [
    { id: 'p7-1', text: "I am from Brazil.", translation: "Eu sou do Brasil.", type: 'affirmative', tts: "I am from Brazil." },
    { id: 'p7-2', text: "She is Japanese.", translation: "Ela é japonesa.", type: 'affirmative', tts: "She is Japanese." },
    { id: 'p7-3', text: "We are very happy today.", translation: "Nós estamos muito felizes hoje.", type: 'affirmative', tts: "We are very happy today." },
    { id: 'p7-4', text: "He is not American.", translation: "Ele não é americano.", type: 'negative', tts: "He is not American." },
    { id: 'p7-5', text: "They are not sad.", translation: "Eles não estão tristes.", type: 'negative', tts: "They are not sad." },
    { id: 'p7-6', text: "I am not hungry.", translation: "Eu não estou com fome.", type: 'negative', tts: "I am not hungry." },
    { id: 'p7-7', text: "Are you tired?", translation: "Você está cansado?", type: 'interrogative', tts: "Are you tired?" },
    { id: 'p7-8', text: "Is she from Italy?", translation: "Ela é da Itália?", type: 'interrogative', tts: "Is she from Italy?" },
    { id: 'p7-9', text: "Where are you from?", translation: "De onde você é?", type: 'interrogative', tts: "Where are you from?" }
  ],
  exercises: [
    { id: 'e7-1', scrambled_words: ["from", "is", "Japan", "he"], answer: "he is from japan", translation: "Ele é do Japão.", tts: "He is from Japan." },
    { id: 'e7-2', scrambled_words: ["are", "hungry", "you", "?"], answer: "are you hungry ?", translation: "Você está com fome?", tts: "Are you hungry?" },
    { id: 'e7-3', scrambled_words: ["is", "Brazilian", "she", "not"], answer: "she is not brazilian", translation: "Ela não é brasileira.", tts: "She is not Brazilian." },
    { id: 'e7-4', scrambled_words: ["am", "thirsty", "very", "I"], answer: "i am very thirsty", translation: "Estou com muita sede.", tts: "I am very thirsty." },
    { id: 'e7-5', scrambled_words: ["they", "Italy", "from", "are", "?"], answer: "are they from italy ?", translation: "Eles são da Itália?", tts: "Are they from Italy?" }
  ]
};

export const lesson8: Lesson = {
  id: 'l8',
  number: 8,
  title: "Prepositions of Place",
  description: "Locating objects in space.",
  vocabulary: [
    { id: 'v8-1', word: "In", translation: "Dentro", tts: "In" },
    { id: 'v8-2', word: "On", translation: "Sobre/Em cima", tts: "On" },
    { id: 'v8-3', word: "Under", translation: "Embaixo", tts: "Under" },
    { id: 'v8-4', word: "Behind", translation: "Atrás", tts: "Behind" },
    { id: 'v8-5', word: "In front of", translation: "Na frente de", tts: "In front of" },
    { id: 'v8-6', word: "Next to", translation: "Ao lado de", tts: "Next to" },
    { id: 'v8-7', word: "Between", translation: "Entre (dois)", tts: "Between" },
    { id: 'v8-8', word: "Table", translation: "Mesa", tts: "Table" },
    { id: 'v8-9', word: "Chair", translation: "Cadeira", tts: "Chair" },
    { id: 'v8-10', word: "Box", translation: "Caixa", tts: "Box" }
  ],
  phrases: [
    { id: 'p8-1', text: "The cat is on the table.", translation: "O gato está em cima da mesa.", type: 'affirmative', tts: "The cat is on the table." },
    { id: 'p8-2', text: "The shoes are under the bed.", translation: "Os sapatos estão embaixo da cama.", type: 'affirmative', tts: "The shoes are under the bed." },
    { id: 'p8-3', text: "The car is in front of the house.", translation: "O carro está na frente da casa.", type: 'affirmative', tts: "The car is in front of the house." },
    { id: 'p8-4', text: "The dog is not in the box.", translation: "O cachorro não está dentro da caixa.", type: 'negative', tts: "The dog is not in the box." },
    { id: 'p8-5', text: "The pen is not behind the book.", translation: "A caneta não está atrás do livro.", type: 'negative', tts: "The pen is not behind the book." },
    { id: 'p8-6', text: "The keys are not on the chair.", translation: "As chaves não estão sobre a cadeira.", type: 'negative', tts: "The keys are not on the chair." },
    { id: 'p8-7', text: "Where is the cat?", translation: "Onde está o gato?", type: 'interrogative', tts: "Where is the cat?" },
    { id: 'p8-8', text: "Is the ball under the table?", translation: "A bola está embaixo da mesa?", type: 'interrogative', tts: "Is the ball under the table?" },
    { id: 'p8-9', text: "What is in the box?", translation: "O que está dentro da caixa?", type: 'interrogative', tts: "What is in the box?" }
  ],
  exercises: [
    { id: 'e8-1', scrambled_words: ["cat", "the", "on", "is", "sofa", "the"], answer: "the cat is on the sofa", translation: "O gato está no sofá.", tts: "The cat is on the sofa." },
    { id: 'e8-2', scrambled_words: ["is", "where", "dog", "the", "?"], answer: "where is the dog ?", translation: "Onde está o cachorro?", tts: "Where is the dog?" },
    { id: 'e8-3', scrambled_words: ["under", "book", "the", "is", "table", "the"], answer: "the book is under the table", translation: "O livro está embaixo da mesa.", tts: "The book is under the table." },
    { id: 'e8-4', scrambled_words: ["chair", "behind", "the", "bag", "is", "the"], answer: "the bag is behind the chair", translation: "A bolsa está atrás da cadeira.", tts: "The bag is behind the chair." },
    { id: 'e8-5', scrambled_words: ["is", "not", "pen", "the", "box", "in", "the"], answer: "the pen is not in the box", translation: "A caneta não está na caixa.", tts: "The pen is not in the box." }
  ]
};

export const lesson9: Lesson = {
  id: 'l9',
  number: 9,
  title: "Clothes & Seasons",
  description: "Dressing for the weather.",
  vocabulary: [
    { id: 'v9-1', word: "Shirt", translation: "Camisa", tts: "Shirt" },
    { id: 'v9-2', word: "Pants", translation: "Calça", tts: "Pants" },
    { id: 'v9-3', word: "Dress", translation: "Vestido", tts: "Dress" },
    { id: 'v9-4', word: "Shoes", translation: "Sapatos", tts: "Shoes" },
    { id: 'v9-5', word: "Coat", translation: "Casaco", tts: "Coat" },
    { id: 'v9-6', word: "Scarf", translation: "Cachecol", tts: "Scarf" },
    { id: 'v9-7', word: "Summer", translation: "Verão", tts: "Summer" },
    { id: 'v9-8', word: "Winter", translation: "Inverno", tts: "Winter" },
    { id: 'v9-9', word: "Spring", translation: "Primavera", tts: "Spring" },
    { id: 'v9-10', word: "Fall / Autumn", translation: "Outono", tts: "Fall, Autumn" }
  ],
  phrases: [
    { id: 'p9-1', text: "I wear a coat in winter.", translation: "Eu uso casaco no inverno.", type: 'affirmative', tts: "I wear a coat in winter." },
    { id: 'p9-2', text: "She loves her red dress.", translation: "Ela ama o vestido vermelho dela.", type: 'affirmative', tts: "She loves her red dress." },
    { id: 'p9-3', text: "It is hot in the summer.", translation: "Faz calor no verão.", type: 'affirmative', tts: "It is hot in the summer." },
    { id: 'p9-4', text: "He does not wear shorts.", translation: "Ele não usa shorts.", type: 'negative', tts: "He does not wear shorts." },
    { id: 'p9-5', text: "We do not need a scarf today.", translation: "Nós não precisamos de cachecol hoje.", type: 'negative', tts: "We do not need a scarf today." },
    { id: 'p9-6', text: "The shoes are not black.", translation: "Os sapatos não são pretos.", type: 'negative', tts: "The shoes are not black." },
    { id: 'p9-7', text: "Do you like winter?", translation: "Você gosta do inverno?", type: 'interrogative', tts: "Do you like winter?" },
    { id: 'p9-8', text: "Where is my blue shirt?", translation: "Onde está minha camisa azul?", type: 'interrogative', tts: "Where is my blue shirt?" },
    { id: 'p9-9', text: "Are these your pants?", translation: "Estas são suas calças?", type: 'interrogative', tts: "Are these your pants?" }
  ],
  exercises: [
    { id: 'e9-1', scrambled_words: ["wear", "I", "shoes", "black"], answer: "i wear black shoes", translation: "Eu uso sapatos pretos.", tts: "I wear black shoes." },
    { id: 'e9-2', scrambled_words: ["is", "coat", "blue", "the"], answer: "the coat is blue", translation: "O casaco é azul.", tts: "The coat is blue." },
    { id: 'e9-3', scrambled_words: ["summer", "hot", "is", "it", "in"], answer: "it is hot in summer", translation: "É quente no verão.", tts: "It is hot in summer." },
    { id: 'e9-4', scrambled_words: ["not", "wear", "do", "scarf", "a", "I"], answer: "i do not wear a scarf", translation: "Eu não uso cachecol.", tts: "I do not wear a scarf." },
    { id: 'e9-5', scrambled_words: ["like", "you", "do", "spring", "?"], answer: "do you like spring ?", translation: "Você gosta da primavera?", tts: "Do you like spring?" }
  ]
};

export const lesson10: Lesson = {
  id: 'l10',
  number: 10,
  title: "Daily Action Verbs (Present Continuous)",
  description: "Actions happening right now.",
  vocabulary: [
    { id: 'v10-1', word: "Sleeping", translation: "Dormindo", tts: "Sleeping" },
    { id: 'v10-2', word: "Eating", translation: "Comendo", tts: "Eating" },
    { id: 'v10-3', word: "Drinking", translation: "Bebendo", tts: "Drinking" },
    { id: 'v10-4', word: "Reading", translation: "Lendo", tts: "Reading" },
    { id: 'v10-5', word: "Writing", translation: "Escrevendo", tts: "Writing" },
    { id: 'v10-6', word: "Cooking", translation: "Cozinhando", tts: "Cooking" },
    { id: 'v10-7', word: "Playing", translation: "Brincando/Jogando", tts: "Playing" },
    { id: 'v10-8', word: "Working", translation: "Trabalhando", tts: "Working" },
    { id: 'v10-9', word: "Walking", translation: "Andando", tts: "Walking" },
    { id: 'v10-10', word: "Running", translation: "Correndo", tts: "Running" }
  ],
  phrases: [
    { id: 'p10-1', text: "She is reading a book.", translation: "Ela está lendo um livro.", type: 'affirmative', tts: "She is reading a book." },
    { id: 'p10-2', text: "We are eating pizza.", translation: "Nós estamos comendo pizza.", type: 'affirmative', tts: "We are eating pizza." },
    { id: 'p10-3', text: "He is sleeping now.", translation: "Ele está dormindo agora.", type: 'affirmative', tts: "He is sleeping now." },
    { id: 'p10-4', text: "I am not working today.", translation: "Eu não estou trabalhando hoje.", type: 'negative', tts: "I am not working today." },
    { id: 'p10-5', text: "The dog is not running.", translation: "O cachorro não está correndo.", type: 'negative', tts: "The dog is not running." },
    { id: 'p10-6', text: "They are not cooking dinner.", translation: "Eles não estão cozinhando o jantar.", type: 'negative', tts: "They are not cooking dinner." },
    { id: 'p10-7', text: "Are you listening?", translation: "Você está ouvindo?", type: 'interrogative', tts: "Are you listening?" },
    { id: 'p10-8', text: "What is he doing?", translation: "O que ele está fazendo?", type: 'interrogative', tts: "What is he doing?" },
    { id: 'p10-9', text: "Is she drinking water?", translation: "Ela está bebendo água?", type: 'interrogative', tts: "Is she drinking water?" }
  ],
  exercises: [
    { id: 'e10-1', scrambled_words: ["is", "reading", "she", "book", "a"], answer: "she is reading a book", translation: "Ela está lendo um livro.", tts: "She is reading a book." },
    { id: 'e10-2', scrambled_words: ["are", "playing", "soccer", "we"], answer: "we are playing soccer", translation: "Nós estamos jogando futebol.", tts: "We are playing soccer." },
    { id: 'e10-3', scrambled_words: ["not", "is", "he", "sleeping"], answer: "he is not sleeping", translation: "Ele não está dormindo.", tts: "He is not sleeping." },
    { id: 'e10-4', scrambled_words: ["doing", "what", "are", "you", "?"], answer: "what are you doing ?", translation: "O que você está fazendo?", tts: "What are you doing?" },
    { id: 'e10-5', scrambled_words: ["am", "drinking", "I", "coffee"], answer: "i am drinking coffee", translation: "Estou bebendo café.", tts: "I am drinking coffee." }
  ]
};

export const lessons: Lesson[] = [lesson6, lesson7, lesson8, lesson9, lesson10];