const F = {
  fl: { n: 'Пламя', i: '🔥', c: '#ff815d', t: 'Урон от силы атаки. Каждый третий удар поджигает соседей на половину бонуса', v: [15, 30, 52] },
  fr: { n: 'Лёд', i: '❄️', c: '#72d9ff', t: 'Щит от максимума ОЗ. При пробитии задерживает следующую атаку врага на 0,7 с один раз', v: [19, 37, 61] },
  sh:{n:'Тень',i:'🌑',c:'#c193ff',t:'Засада. Каждый третий удар наносит дополнительный урон от силы атаки. Если у цели меньше половины здоровья, атакующий лечится на 35% от нанесённого урона',v:[38,72,112]},
  nt: { n: 'Природа', i: '🌿', c: '#73df99', t: 'Лечение от максимума ОЗ каждую секунду. При ОЗ ниже 35% лечение в полтора раза сильнее', v: [1.25, 2.4, 3.9] },
};
const DK = {
  summon: 'призывает духа на 8 секунд со здоровьем',
  chain: 'урон до трёх целей с затуханием',
  nuke: 'урон цели',
  aoe: 'урон по области 3×3',
  heal: 'лечит самого раненого союзника',
  stun: 'оглушает цель (сек)',
  drain: 'урон цели и лечение себя',
  shield: 'щит себе и союзнику',
  buff: '+АТК всей команде до конца боя',
  rain: 'урон всем врагам',
  massheal: 'лечит всех союзников',
  massstun: 'оглушает всех врагов (сек)',
  execute: 'удар по врагу с наименьшим HP',
};
// Порядок ID сохраняется между обновлениями. c — цена, a — атака, r — дальность, s — период в тиках, m — порог маны.
// anim — походка / атака. sk и ul — навык и ультимейт. k — механика, v — сила, motion — ключ постановки, fx — эффект.
const H = [
  {
    n: 'Игнис',
    f: 'fl',
    c: 1,
    hp: 620,
    a: 42,
    r: 1,
    s: 10,
    m: 48,
    sk: { n: 'Огненный удар', k: 'aoe', v: [70, 120, 210], motion: 'ember', fx: 'cleave' },
    ul: { n: 'Столп огня', k: 'rain', v: 110, motion: 'pillar', fx: 'pillar' },
    role: 'Воин',
    body: 'Крепкий',
    weapon: 'Меч и щит',
    anim: { gait: 'guard', attack: 'chop' },
  },
  {
    n: 'Кайра',
    f: 'fl',
    c: 2,
    hp: 380,
    a: 48,
    r: 4,
    s: 9,
    m: 50,
    sk: { n: 'Огненный шар', k: 'nuke', v: [110, 190, 340], motion: 'fireball', fx: 'fireball' },
    ul: { n: 'Метеоритный дождь', k: 'rain', v: 140, motion: 'meteor', fx: 'meteors' },
    role: 'Маг',
    body: 'Стройная',
    weapon: 'Огненный посох',
    anim: { gait: 'mage', attack: 'wand' },
  },
  {
    n: 'Феникс',
    f: 'fl',
    c: 4,
    hp: 560,
    a: 62,
    r: 3,
    s: 9,
    m: 55,
    sk: { n: 'Пламя жизни', k: 'heal', v: [120, 220, 400], motion: 'plume', fx: 'lifeFeather' },
    ul: { n: 'Возрождение', k: 'massheal', v: 220, motion: 'rebirth', fx: 'rebirth' },
    role: 'Поддержка',
    body: 'Крылатый',
    weapon: 'Пылающие перья',
    anim: { gait: 'fly', attack: 'feather' },
  },
  {
    n: 'Глациус',
    f: 'fr',
    c: 1,
    hp: 680,
    a: 36,
    r: 1,
    s: 11,
    m: 45,
    sk: { n: 'Ледяной щит', k: 'shield', v: [90, 170, 300], motion: 'wall', fx: 'aegis' },
    ul: { n: 'Абсолютный ноль', k: 'massstun', v: 1.5, motion: 'zero', fx: 'zero' },
    role: 'Танк',
    body: 'Тяжёлый',
    weapon: 'Ледяной клинок',
    anim: { gait: 'heavy', attack: 'sweep' },
  },
  {
    n: 'Фрея',
    f: 'fr',
    c: 2,
    hp: 390,
    a: 52,
    r: 5,
    s: 10,
    m: 50,
    sk: { n: 'Ледяная стрела', k: 'nuke', v: [100, 180, 330], motion: 'frostshot', fx: 'frostArrow' },
    ul: { n: 'Ледяной шторм', k: 'rain', v: 120, motion: 'hail', fx: 'volley' },
    role: 'Лучник',
    body: 'Стройная',
    weapon: 'Лук северного ветра',
    anim: { gait: 'ranger', attack: 'bow' },
  },
  {
    n: 'Йети',
    f: 'fr',
    c: 3,
    hp: 780,
    a: 58,
    r: 1,
    s: 11,
    m: 50,
    sk: { n: 'Мороз-удар', k: 'stun', v: [1.5, 2, 3], motion: 'smite', fx: 'coldPunch' },
    ul: { n: 'Лавина', k: 'rain', v: 100, motion: 'avalanche', fx: 'avalanche' },
    role: 'Боец',
    body: 'Исполин',
    weapon: 'Кулаки',
    anim: { gait: 'heavy', attack: 'crush' },
  },
  {
    n: 'Умбра',
    f: 'sh',
    c: 1,
    hp: 460,
    a: 55,
    r: 1,
    s: 8,
    m: 45,
    sk: { n: 'Похищение жизни', k: 'drain', v: [70, 130, 240], motion: 'siphon', fx: 'heartTheft' },
    ul: { n: 'Казнь', k: 'execute', v: 450, motion: 'deathmark', fx: 'guillotine' },
    role: 'Убийца',
    body: 'Гибкая',
    weapon: 'Парные кинжалы',
    anim: { gait: 'swift', attack: 'cross' },
  },
  {
    n: 'Призрак',
    f: 'sh',
    c: 3,
    hp: 480,
    a: 60,
    r: 2,
    s: 9,
    m: 50,
    sk: { n: 'Теневая волна', k: 'aoe', v: [90, 160, 290], motion: 'veil', fx: 'haunt' },
    ul: { n: 'Крик банши', k: 'massstun', v: 1.5, motion: 'shriek', fx: 'banshee' },
    role: 'Заклинатель',
    body: 'Бестелесный',
    weapon: 'Эктоплазма',
    anim: { gait: 'spirit', attack: 'wave' },
  },
  {
    n: 'Дриада',
    f: 'nt',
    c: 2,
    hp: 420,
    a: 40,
    r: 4,
    s: 10,
    m: 45,
    sk: { n: 'Цветение', k: 'heal', v: [100, 180, 320], motion: 'flower', fx: 'blossom' },
    ul: { n: 'Дар леса', k: 'massheal', v: 260, motion: 'grove', fx: 'vines' },
    role: 'Целитель',
    body: 'Стройная',
    weapon: 'Посох цветения',
    anim: { gait: 'mage', attack: 'vine' },
  },
  {
    n: 'Древень',
    f: 'nt',
    c: 3,
    hp: 900,
    a: 48,
    r: 1,
    s: 12,
    m: 55,
    sk: { n: 'Корни силы', k: 'buff', v: [10, 20, 40], motion: 'roots', fx: 'roots' },
    ul: { n: 'Гнев леса', k: 'massstun', v: 2, motion: 'wrath', fx: 'wrath' },
    role: 'Танк',
    body: 'Исполин',
    weapon: 'Корни',
    anim: { gait: 'heavy', attack: 'trunk' },
  },
  {
    n: 'Росток',
    f: 'nt',
    c: 1,
    hp: 560,
    a: 38,
    r: 1,
    s: 10,
    m: 45,
    sk: { n: 'Кора', k: 'shield', v: [70, 130, 230], motion: 'bark', fx: 'bark' },
    ul: { n: 'Весенний дождь', k: 'massheal', v: 180, motion: 'rainbud', fx: 'spring' },
    role: 'Поддержка',
    body: 'Миниатюрный',
    weapon: 'Побеги',
    anim: { gait: 'short', attack: 'hop' },
  },
  {
    n: 'Вулкан',
    f: 'fl',
    c: 3,
    hp: 840,
    a: 52,
    r: 1,
    s: 12,
    m: 55,
    sk: { n: 'Извержение', k: 'aoe', v: [80, 140, 250], motion: 'eruption', fx: 'eruption' },
    ul: { n: 'Лавовый поток', k: 'rain', v: 130, motion: 'lava', fx: 'lava' },
    role: 'Танк',
    body: 'Каменный',
    weapon: 'Магмовые кулаки',
    anim: { gait: 'heavy', attack: 'fists' },
  },
  {
    n: 'Метель',
    f: 'fr',
    c: 4,
    hp: 440,
    a: 50,
    r: 4,
    s: 10,
    m: 50,
    sk: { n: 'Буран', k: 'aoe', v: [90, 160, 300], motion: 'flurry', fx: 'gale' },
    ul: { n: 'Вечная зима', k: 'massstun', v: 2, motion: 'winter', fx: 'permafrost' },
    role: 'Маг',
    body: 'Высокая',
    weapon: 'Зимний жезл',
    anim: { gait: 'spirit', attack: 'storm' },
  },
  {
    n: 'Лиса',
    f: 'sh',
    c: 2,
    hp: 400,
    a: 50,
    r: 3,
    s: 9,
    m: 48,
    sk: { n: 'Теневая стрела', k: 'nuke', v: [100, 170, 310], motion: 'shade', fx: 'foxfire' },
    ul: { n: 'Теневой град', k: 'rain', v: 120, motion: 'night', fx: 'darkHail' },
    role: 'Убийца',
    body: 'Лёгкая',
    weapon: 'Лисий огонь',
    anim: { gait: 'beast', attack: 'fox' },
  },
  {
    n: 'Некромант',
    f: 'sh',
    c: 4,
    hp: 520,
    a: 56,
    r: 4,
    s: 10,
    m: 52,
    sk: { n: 'Высасывание', k: 'drain', v: [90, 160, 300], motion: 'leech', fx: 'siphon' },
    ul: { n: 'Казнь душ', k: 'execute', v: 520, motion: 'harvest', fx: 'soulTrap' },
    role: 'Заклинатель',
    body: 'Высокий',
    weapon: 'Жезл душ',
    anim: { gait: 'mage', attack: 'hex' },
  },
  {
    n: 'Волк',
    f: 'nt',
    c: 2,
    hp: 600,
    a: 54,
    r: 1,
    s: 8,
    m: 45,
    sk: { n: 'Укус хищника', k: 'drain', v: [60, 110, 200], motion: 'fang', fx: 'bite' },
    ul: { n: 'Прыжок на добычу', k: 'execute', v: 400, motion: 'pounce', fx: 'pounce' },
    role: 'Хищник',
    body: 'Поджарый',
    weapon: 'Клыки',
    anim: { gait: 'beast', attack: 'bite' },
  },
  {
    n: 'Рагнар',
    f: 'fl',
    c: 3,
    hp: 825,
    a: 63,
    r: 1,
    s: 13,
    m: 48,
    sk: { n: 'Раскол земли', k: 'aoe', v: [85, 145, 265], motion: 'fault', fx: 'fault' },
    ul: { n: 'Кузня титанов', k: 'massstun', v: 1.7, motion: 'forge', fx: 'hammerfall' },
    role: 'Воин',
    body: 'Могучий',
    weapon: 'Двуручный молот',
    anim: { gait: 'heavy', attack: 'hammer' },
  },
  {
    n: 'Искра',
    f: 'fl',
    c: 1,
    hp: 350,
    a: 41,
    r: 4,
    s: 9,
    m: 48,
    sk: { n: 'Тройной залп', k: 'nuke', v: [87, 155, 290], motion: 'volley', fx: 'salvo' },
    ul: { n: 'Звездопад', k: 'rain', v: 95, motion: 'sparks', fx: 'fireworks' },
    role: 'Стрелок',
    body: 'Невысокая',
    weapon: 'Арбалет',
    anim: { gait: 'ranger', attack: 'crossbow' },
  },
  {
    n: 'Салама',
    f: 'fl',
    c: 4,
    hp: 670,
    a: 65,
    r: 3,
    s: 11,
    m: 60,
    sk: { n: 'Дыхание пекла', k: 'aoe', v: [100, 180, 330], motion: 'flamejaw', fx: 'breath' },
    ul: { n: 'Огненный дракон', k: 'execute', v: 540, motion: 'comet', fx: 'drake' },
    role: 'Маг',
    body: 'Крылатая',
    weapon: 'Драконье пламя',
    anim: { gait: 'fly', attack: 'breath' },
  },
  {
    n: 'Шаман',
    f: 'fl',
    c: 2,
    hp: 440,
    a: 39,
    r: 3,
    s: 10,
    m: 48,
    sk: { n: 'Дух углей', k: 'summon', v: [215, 360, 630], motion: 'conjure', fx: 'fireSpirit' },
    ul: { n: 'Танец солнца', k: 'massheal', v: 190, motion: 'sun', fx: 'solstice' },
    role: 'Призыватель',
    body: 'Коренастый',
    weapon: 'Тотем углей',
    anim: { gait: 'mage', attack: 'totem' },
  },
  {
    n: 'Торв',
    f: 'fr',
    c: 2,
    hp: 560,
    a: 52,
    r: 3,
    s: 11,
    m: 48,
    sk: { n: 'Ледоруб', k: 'nuke', v: [125, 220, 380], motion: 'frostaxe', fx: 'axes' },
    ul: { n: 'Полярный вихрь', k: 'rain', v: 120, motion: 'polar', fx: 'blizzard' },
    role: 'Метатель',
    body: 'Коренастый',
    weapon: 'Парные топоры',
    anim: { gait: 'short', attack: 'axe' },
  },
  {
    n: 'Наяда',
    f: 'fr',
    c: 2,
    hp: 405,
    a: 38,
    r: 4,
    s: 10,
    m: 48,
    sk: { n: 'Живая вода', k: 'heal', v: [125, 220, 400], motion: 'bubble', fx: 'bubble' },
    ul: { n: 'Прилив', k: 'massstun', v: 1.6, motion: 'surf', fx: 'tide' },
    role: 'Целитель',
    body: 'Грациозная',
    weapon: 'Морская пена',
    anim: { gait: 'spirit', attack: 'tide' },
  },
  {
    n: 'Бивень',
    f: 'fr',
    c: 1,
    hp: 700,
    a: 36,
    r: 1,
    s: 12,
    m: 48,
    sk: { n: 'Вечная мерзлота', k: 'shield', v: [80, 145, 275], motion: 'permafrost', fx: 'iceWall' },
    ul: { n: 'Разгон', k: 'execute', v: 300, motion: 'charge', fx: 'tusks' },
    role: 'Танк',
    body: 'Массивный',
    weapon: 'Бивни',
    anim: { gait: 'heavy', attack: 'tusk' },
  },
  {
    n: 'Валькирия',
    f: 'fr',
    c: 4,
    hp: 720,
    a: 67,
    r: 1,
    s: 10,
    m: 48,
    sk: { n: 'Копьё небес', k: 'stun', v: [1.6, 2.2, 3], motion: 'lance', fx: 'skySpear' },
    ul: { n: 'Ливень копий', k: 'rain', v: 170, motion: 'spears', fx: 'lances' },
    role: 'Воин',
    body: 'Крылатая',
    weapon: 'Копьё',
    anim: { gait: 'fly', attack: 'thrust' },
  },
  {
    n: 'Ворон',
    f: 'sh',
    c: 1,
    hp: 375,
    a: 41,
    r: 3,
    s: 9,
    m: 48,
    sk: { n: 'Ядовитый туман', k: 'aoe', v: [55, 95, 170], motion: 'poison', fx: 'venom' },
    ul: { n: 'Чёрное крыло', k: 'rain', v: 85, motion: 'flock', fx: 'ravens' },
    role: 'Метатель',
    body: 'Лёгкий',
    weapon: 'Метательные кинжалы',
    anim: { gait: 'ranger', attack: 'knife' },
  },
  {
    n: 'Жнец',
    f: 'sh',
    c: 3,
    hp: 690,
    a: 59,
    r: 1,
    s: 11,
    m: 48,
    sk: { n: 'Жатва', k: 'drain', v: [100, 170, 305], motion: 'scythe', fx: 'scythe' },
    ul: { n: 'Врата бездны', k: 'execute', v: 470, motion: 'portal', fx: 'portal' },
    role: 'Убийца',
    body: 'Высокий',
    weapon: 'Коса',
    anim: { gait: 'spirit', attack: 'reap' },
  },
  {
    n: 'Мираж',
    f: 'sh',
    c: 2,
    hp: 475,
    a: 49,
    r: 1,
    s: 8,
    m: 48,
    sk: { n: 'Танец клинков', k: 'aoe', v: [66, 120, 220], motion: 'dance', fx: 'saberDance' },
    ul: { n: 'Наваждение', k: 'massstun', v: 1.6, motion: 'hypnosis', fx: 'hypnosis' },
    role: 'Дуэлянт',
    body: 'Гибкая',
    weapon: 'Изогнутые клинки',
    anim: { gait: 'swift', attack: 'spin' },
  },
  {
    n: 'Оракул',
    f: 'sh',
    c: 4,
    hp: 505,
    a: 56,
    r: 4,
    s: 10,
    m: 48,
    sk: { n: 'Двойник', k: 'summon', v: [320, 550, 920], motion: 'clone', fx: 'apparition' },
    ul: { n: 'Щупальца мрака', k: 'rain', v: 150, motion: 'void', fx: 'tentacles' },
    role: 'Призыватель',
    body: 'Циклоп',
    weapon: 'Сферы фатума',
    anim: { gait: 'spirit', attack: 'orbit' },
  },
  {
    n: 'Терн',
    f: 'nt',
    c: 1,
    hp: 620,
    a: 37,
    r: 1,
    s: 10,
    m: 48,
    sk: { n: 'Колючий панцирь', k: 'shield', v: [75, 140, 245], motion: 'spines', fx: 'bristle' },
    ul: { n: 'Иглопад', k: 'rain', v: 90, motion: 'quills', fx: 'quills' },
    role: 'Танк',
    body: 'Приземистый',
    weapon: 'Шипы',
    anim: { gait: 'short', attack: 'roll' },
  },
  {
    n: 'Пасечник',
    f: 'nt',
    c: 2,
    hp: 465,
    a: 42,
    r: 3,
    s: 10,
    m: 48,
    sk: { n: 'Рой хранителей', k: 'heal', v: [115, 215, 370], motion: 'bees', fx: 'bees' },
    ul: { n: 'Медовые соты', k: 'massheal', v: 210, motion: 'honey', fx: 'honeycomb' },
    role: 'Целитель',
    body: 'Коренастый',
    weapon: 'Улей',
    anim: { gait: 'mage', attack: 'swarm' },
  },
  {
    n: 'Богомол',
    f: 'nt',
    c: 3,
    hp: 570,
    a: 56,
    r: 1,
    s: 8,
    m: 48,
    sk: { n: 'Перекрёстный разрез', k: 'drain', v: [90, 155, 275], motion: 'split', fx: 'mantis' },
    ul: { n: 'Коготь предков', k: 'execute', v: 435, motion: 'talon', fx: 'spectralClaw' },
    role: 'Убийца',
    body: 'Жилистый',
    weapon: 'Серпы',
    anim: { gait: 'swift', attack: 'claws' },
  },
  {
    n: 'Громолист',
    f: 'nt',
    c: 4,
    hp: 635,
    a: 61,
    r: 4,
    s: 10,
    m: 48,
    sk: { n: 'Цепная молния', k: 'chain', v: [110, 200, 340], motion: 'chain', fx: 'chain' },
    ul: { n: 'Грозовая клетка', k: 'massstun', v: 2, motion: 'cage', fx: 'cages' },
    role: 'Маг',
    body: 'Благородный',
    weapon: 'Грозовые рога',
    anim: { gait: 'beast', attack: 'spark' },
  },
];
const ultText=[
'Огненный круг в 2 клетках. Ещё 60% урона за 3 с',
'Три метеора по врагам с наибольшим запасом ОЗ. Повторы слабее вдвое',
'Лечение команды. Излишек превращается в щит',
'Заморозка всех на 1,4 с и щит себе за каждого врага',
'Ледяной град. Задерживает следующую атаку на 1,2 с',
'Лавина в 2 клетках. Оглушает на 1,3 с',
'Удар по слабейшему. Ниже 35% ОЗ урон ×1,6',
'Крик оглушает на 1,2 с и сжигает до 24 маны',
'Лечение команды и ещё 60% за 4 с',
'Корни в 3 клетках оглушают на 2 с и лечат Древня за каждую цель',
'Лечит команду и даёт 12 маны',
'Поток вокруг цели в 1 клетке. Снимает до 120 щита перед ударом',
'Вьюга наносит урон и замораживает на 1,8 с',
'Тьма бьёт всех. Лиса получает 6 маны за попадание',
'Жатва слабейшего. При убийстве призывает духа с половиной силы удара в ОЗ',
'Удар по слабейшему и лечение на 55% урона',
'Молот оглушает всех на 1,5 с и снижает броню на 18 на 5 с',
'Пять искр по очереди бьют врагов, начиная с ближайшего',
'Удар по слабейшему. Соседи получают 45% урона',
'Лечит команду и усиливает атаку на 12% до конца боя',
'Снежный вихрь. Торв получает 35% урона в виде щита',
'Оглушает врагов на 1,3 с и лечит самого раненого союзника',
'Таран слабейшего. За каждую клетку пути +12% урона',
'Копья бьют всех и пробивают броню',
'Стая поглощает 12 маны у каждой цели и отдаёт её Ворону',
'Бьёт слабейшего и даёт щит на 60% урона',
'Гипноз оглушает на 1,5 с. Враги наносят себе урон в размере своей атаки',
'Щупальца в 3 клетках наносят урон и оглушают на 1,8 с',
'Шипы бьют всех и дают Терну 25 брони до конца боя',
'Лечит, снимает оглушение и защищает от него на 2 с',
'Три удара по слабейшим с повторным выбором цели',
'Клетка оглушает на 1,6 с. Через 2 с разряд наносит урон'
];
const ranks=[1,1.58,2.52],atkScale=s=>ranks[s-1],arm=(q,s)=>q.ar+5*(s-1);
H.forEach((q,i)=>{
 let front=q.r===1,support=['heal','summon','shield','buff'].includes(q.sk.k);
 q.ar=(front?23:9)+(q.hp>=620?7:0)+(q.sk.k==='shield'?6:0)+q.c;
 q.hp=Math.round((q.hp*.63+(front?560:380)*(.9+.13*q.c)*.37)/5)*5;
 let dps=(38+q.c*6)*(support?.87:1)*(front?1.06:1);
 q.a=Math.round(q.a*.58+dps*q.s/10*.42);
 let tuning=[1.07,1.10,1.09,.79,1.12,.87,1.035,1.09,1.26,.76,1.17,1.08,1.08,1.1,1,1,.84,1.13,1.06,1.04,1,1.04,1,1.04,1.23,.91,.86,.86,1.04,1.16,1.18,.81][i];
 q.hp=Math.round(q.hp*tuning);q.a=Math.round(q.a*tuning);if(i===3){q.sk.v[0]=58;q.m=60}if(i===9)q.sk.v[0]=5;if(i===27)q.sk.v[0]=265;
 q.m=Math.round(q.m/12)*12;
 let sk=q.sk;
 sk.v=sk.k==='stun'?[1.3,1.65,2]:ranks.map(k=>Math.round(sk.v[0]*k*({aoe:.91,chain:.87,summon:.86,buff:.8}[sk.k]||1)));
 q.ul.desc=ultText[i];
 q.ul.v=[112,115,168,62,107,145,265,24,112,64,114,155,84,117,344,239,18,59,320,124,112,185,196,141,86,286,1,181,92,145,110,128][i]
});
function ultPower(i,s){return Math.round(H[i].ul.v*([7,16,26].includes(i)?1:atkScale(s)))}
function ultLabel(i,s){
 let v=ultPower(i,s);
 return ultText[i]+([7,16,26].includes(i)?'':' · '+v)
}
function ultTargets(u,en,t){
 let i=u.h,list=en.slice().sort((a,b)=>dist(a,u)-dist(b,u));
 if([0,5,9,27].includes(i))return list.filter(o=>dist(o,u)<=([9,27].includes(i)?3:2));
 if(i===11)return en.filter(o=>dist(o,t)<=1);
 if(i===1)return en.slice().sort((a,b)=>b.hp-a.hp).slice(0,3);
 if(i===17)return list.slice(0,5);
 if(H[i].ul.k==='massheal')return alive(u.t);
 if(H[i].ul.k==='execute')return [t];
 return list
}
function unleashed(u,targets){
 let i=u.h,v=ultPower(i,u.s),a=targets.filter(t=>t.hp>0);
 let harm=(t,n=v)=>hit(t,n,u,'ul'),cure=(t,n=v)=>heal(u,t,Math.round(n),'ul');
 if(i===28)u.ar+=25;
 if(i===21){
  let t=alive(u.t).sort((a,b)=>a.hp/a.mx-b.hp/b.mx)[0];if(t){cure(t);flashRune(t,0x77ffd4)}
 }
 if(i===17||i===30){
  for(let j=0;j<(i===17?5:3);j++)later(1+j*2,()=>{
   let e=enemies(u).sort((a,b)=>i===17?dist(a,u)-dist(b,u):a.hp-b.hp);
   if(e.length){let o=e[j%e.length];flashRune(o,cl(u));harm(o)}
  });return
 }
 if(i===1&&a.length)for(let j=a.length;j<3;j++){
  let t=a[j%a.length];later(3*j,()=>{if(t.hp>0){pillar(pp(t).x,pp(t).z,cl(u));harm(t,v/2)}})
 }
 for(let o of a){
  switch(i){
   case 0:harm(o);for(let j=1;j<=3;j++)later(j*10,()=>{if(o.hp>0){flashRune(o,0xff6533);harm(o,v*.2)}});break;
   case 2:guard(u,o,Math.max(0,v+o.hp-o.mx));cure(o);break;
   case 3:daze(o,14);guard(u,u,v);break;
   case 4:o.cd+=12;harm(o);break;
   case 5:daze(o,13);harm(o);break;
   case 6:harm(o,v*(o.hp<o.mx*.35?1.6:1));break;
   case 7:daze(o,12);o.mp=Math.max(0,o.mp-24);break;
   case 8:cure(o);for(let j=1;j<=4;j++)later(j*10,()=>cure(o,v*.15));break;
   case 9:daze(o,20);cure(u);break;
   case 10:cure(o);manaPlus(o,12);break;
   case 11:o.sd=Math.max(0,o.sd-120);harm(o);break;
   case 12:daze(o,18);harm(o);break;
   case 13:harm(o);manaPlus(u,6);break;
   case 14:harm(o);if(o.hp<=0&&u.hp>0)summon(u,Math.round(v/2));break;
   case 15:cure(u,harm(o)*.55);break;
   case 16:daze(o,15);crackArmor(o,18,50);break;
   case 18:harm(o);enemies(u).filter(t=>t!==o&&dist(t,o)<=1).forEach(t=>{flashRune(t,cl(u));harm(t,v*.45)});break;
   case 19:cure(o);o.a+=Math.round(o.a*.12);break;
   case 20:guard(u,u,harm(o)*.35);break;
   case 21:daze(o,13);break;
   case 22:harm(o,v*(1+.12*dist(u,o)));break;
   case 24:manaPlus(u,Math.min(o.mp,12));o.mp=Math.max(0,o.mp-12);harm(o);break;
   case 25:guard(u,u,harm(o)*.6);break;
   case 26:daze(o,15);harm(o,o.a);break;
   case 27:daze(o,18);harm(o);break;
   case 29:cure(o);o.st=0;o.immune=tick+20;break;
   case 31:daze(o,16);later(20,()=>{if(o.hp>0){flashRune(o,0x88ffff);harm(o)}});break;
   default:harm(o)
  }
 }
}
// Реликвии. Индекс сохраняется в партии, 8 предметов на ранг.
// Ранги совпадают с ценой в золоте.
for(let id of [2,12,27,31]){
 let q=H[id];q.c=5;q.hp=Math.round(q.hp*1.07);q.a=Math.round(q.a*1.06);q.ar+=3
}
for(let id of [5,9,16,25])H[id].c=4;
for(let id of [4,13,15,21])H[id].c=3;
const rar=['Обычная','Необычная','Редкая','Очень редкая','Легендарная'],
inks=['#5ce397','#58b6ff','#b586ff','#ff79bb','#ffda54'],
odds=[[100,0,0,0,0],[56,38,6,0,0],[26,43,26,5,0],[12,28,38,20,2],[4,15,34,36,11],[0,6,24,44,26],[0,0,12,43,45],[0,0,0,32,68]],
labels={hp:'ОЗ',a:'атака',ar:'броня',haste:'% скорости',regen:'ОЗ/с',sd:'щит',mana:'маны в начале',leech:'% вампиризма',power:'% силы навыка'},
relics=[
['Железный лист',{hp:90}],['Осколок стали',{a:9}],['Старый бастион',{ar:12}],['Перо стрижа',{haste:16}],['Мятный настой',{regen:7}],['Лунное стекло',{sd:95}],['Свеча ученика',{mana:16}],['Клык',{leech:12}],
['Кора дуба',{hp:155,regen:5}],['Сабля корсара',{a:16,leech:8}],['Оплот дозора',{ar:21,sd:55}],['Крыло сапсана',{haste:25,a:5}],['Живая роса',{regen:13,hp:65}],['Зеркало инея',{sd:165,ar:7}],['Синее пламя',{mana:28,power:12}],['Зуб вожака',{leech:20,hp:85}],
['Ветвь хранителя',{hp:230,regen:9},'При 40% ОЗ даёт 140 щита один раз.'],
['Кромка дуэлянта',{a:25,leech:12},'Каждый третий удар наносит ещё 55 урона.'],
['Щит из шипов',{ar:29,sd:90},'Возвращает 22% урона обычных атак.'],
['Оперение бури',{haste:35,a:10},'За попадание даёт ещё 3 маны.'],
['Источник долины',{regen:18,hp:95},'Аура лечит союзников в двух клетках на 9 ОЗ/с.'],
['Призма полюса',{sd:245,ar:11},'Замораживает ближайшего врага на 1,4 с.',14],
['Фонарь провидца',{mana:36,power:23},'После навыка даёт 60 щита.'],
['Коготь пантеры',{leech:28,hp:135},'Против целей ниже 35% ОЗ атаки сильнее на 30%.'],
['Сердце баобаба',{hp:345,regen:14},'Лечит владельца на 30% ОЗ и снимает оглушение.',18],
['Громовой разрез',{a:40,leech:16},'Каждый третий удар бьёт до 3 врагов на 85.'],
['Доспех рассвета',{ar:42,sd:145},'Аура даёт 18 брони в двух клетках.'],
['Крылья кометы',{haste:48,a:18},'Каждая вторая атака повторяется с силой 55%.'],
['Чаша прилива',{regen:25,hp:155},'Лечит всех на 145 и снимает оглушение.',17],
['Кристалл эха',{sd:340,ar:18},'При потере щита оглушает врагов в двух клетках на 2 с один раз.'],
['Солнце магистра',{mana:48,power:36},'Восстанавливает всю ману.',12],
['Коса забвения',{leech:36,hp:220},'Убийство даёт 140 щита и 20 атаки.'],
['Семя бессмертия',{hp:510,regen:20},'Один раз предотвращает гибель и возвращает 45% ОЗ.'],
['Меч остановленного дня',{a:100,haste:60},'Удар оглушает на 5 с. Перезарядка 30 с.'],
['Эгида небосвода',{ar:60,sd:240},'Вся команда получает щит на 240 и защиту от оглушения на 4 с.',22],
['Серафим ветров',{haste:75,a:32},'Каждый удар посылает стрелы ещё в две цели по 55% атаки.'],
['Грааль весны',{regen:36,hp:270},'Аура лечит команду на 24 ОЗ/с и даёт 3 маны/с.'],
['Сверхновая',{sd:480,ar:28},'Взрыв по всем врагам на 210 урона и −25 брони на 6 с.',24],
['Вечный огонь',{mana:64,power:55},'Повторно заряжает уже применённый ультимейт.',30],
['Пожиратель лун',{leech:48,hp:330},'Каждый третий удар отнимает ещё 12% максимальных ОЗ цели, до 300, и лечит на нанесённый урон.']
].map(([name,stats,desc='',cd=0],id)=>({name,stats,desc,cd,id,t:id>>3}));
let bag=[],offer=[],lastDrop=0;
function drawLoot(n){
 let chances=odds[Math.min(7,Math.max(0,Math.floor(n/4)-1))],result=[];
 for(let i=0;i<3;i++){
  let r=R(100),t=chances.findIndex(x=>(r-=x)<0),pool=relics.filter(x=>x.t===t&&!result.includes(x.id));
  result.push(pool[R(pool.length)].id)
 }
 return result
}
function kit(o){
 let v={hp:0,ar:0,haste:0,a:0,mana:0,sd:0,regen:0,power:0,leech:0};
 for(let id of o.gear||[])for(let [k,n] of Object.entries(relics[id].stats))v[k]+=n;
 return v
}
function equip(u,o){
 let b=kit(o);u.gear=[...o.gear||[]];u.bonus=b;u.ready={};u.swings=0;
 u.mx+=b.hp;u.hp=u.mx;u.a+=b.a;u.baseAtk=u.a;u.ar+=b.ar;u.sd=Math.min(Math.round(u.mx*.9),u.sd+b.sd);u.mp=Math.min(H[u.h].m,b.mana);return u
}
function has(u,i){return u.gear?.includes(i)}
function armor(u){
 return Math.max(0,u.ar+(alive(u.t).some(a=>has(a,26)&&dist(a,u)<=2)?18:0)-(u.broken>tick?u.crack:0))
}
function crackArmor(o,n,d){o.crack=n;o.broken=tick+d}
function guard(u,o,n){
 if(o.hp<=0)return;
 n=Math.max(0,Math.min(Math.round(n),Math.round(o.mx*.9)-o.sd));
 o.sd+=n;record(u.S.heal,'sd',n)
}
function daze(o,n){
 if(o.immune>tick||o.hp<=0)return;
 o.st=Math.max(o.st,Math.round(n));flashRune(o,0xc799ff)
}
function flashRune(o,c=0xffc867,r=.76){
 if(!o.v)return;
 let {x,z}=pp(o);ringfx(x,z,c,r);flare(x,.67,z,c,1.3);burst(x,z,c,5,.075)
}
function itemStrike(u,o,n){
 if(!u.gear?.length)return;
 let j=++u.swings;
 heal(u,u,Math.round(n*Math.min(.65,u.bonus.leech/100)),'it');
 if(has(u,19))manaPlus(u,3);
 if(has(u,17)&&j%3===0)hit(o,55,u,'it');
 if(has(u,25)&&j%3===0)enemies(u).sort((a,b)=>dist(a,o)-dist(b,o)).slice(0,3).forEach(t=>{flashRune(t,0x68ccff);hit(t,85,u,'it')});
 if(has(u,27)&&j%2===0)hit(o,u.a*.55,u,'it');
 if(has(u,33)&&o.hp>0&&!(u.ready[33]>tick)){daze(o,50);u.ready[33]=tick+300;flashRune(o,0xffb94c,1.4)}
 if(has(u,35))enemies(u).filter(t=>t!==o).slice(0,2).forEach(t=>{flashRune(t);hit(t,u.a*.55,u,'it')});
 if(has(u,39)&&j%3===0)heal(u,u,hit(o,Math.min(300,o.mx*.12),u,'it'),'it')
}
function manaPlus(o,n){o.mp=Math.min(H[o.h].m,o.mp+n)}
function activate(u,id){
 let d=relics[id];
 if(!busy||paused||(!online&&modal())||!u||u.hp<=0||!has(u,id)||!d.cd||u.ready[id]>tick)return;
 let team=alive(u.t),en=enemies(u);if(!en.length)return;
 if(id===38&&(!u.ud||u.hold>0))return toast('Дождись завершения ультимейта');
 u.ready[id]=tick+10*d.cd;
 flashRune(u,FC(H[u.h].f),2);soundscape('relic',d.t);
 switch(id){
 case 21:daze(nearest(u,en),14);break;
 case 24:u.st=0;heal(u,u,Math.round(.3*u.mx),'it');flashRune(u,0x53ffb1);break;
 case 28:team.forEach(o=>{o.st=0;heal(u,o,145,'it');flashRune(o,0x53ffb1)});break;
 case 30:manaPlus(u,999);break;
 case 34:team.forEach(o=>{guard(u,o,240);o.immune=tick+40;flashRune(o,0x71ddff)});break;
 case 37:en.forEach(o=>{crackArmor(o,25,60);flashRune(o,0xff8436);hit(o,210,u,'it')});break;
 case 38:u.ud=0;u.recast=true;break
 }
 updateActive()
}
function passives(u){
 if(!u.gear?.length||u.hp<=0)return;
 if(has(u,16)&&!u.bark&&u.hp<=.4*u.mx){u.bark=true;guard(u,u,140);flashRune(u)}
 if(!(tick%10)){
  if(u.bonus.regen)heal(u,u,u.bonus.regen,'nt');
  for(let id of [20,26,36])if(has(u,id)){
   let c=id===26?0x65bcff:0x5dffc2;
   flashRune(u,c,id===36?3:2);
   for(let a of alive(u.t))if(id===36||dist(a,u)<=2){
    if(id!==26)heal(u,a,id===36?24:9,'it');
    if(id===36)manaPlus(a,3);
    if(a!==u)ringfx(pp(a).x,pp(a).z,c,.42)
   }
  }
  if(u.t==='e'||online)for(let id of u.gear)if(relics[id].cd&&
    (id!==24||u.hp<u.mx*.68)&&(id!==28||alive(u.t).some(a=>a.hp<a.mx*.7))&&(id!==30||u.mp<12)&&(id!==38||u.ud&&!(u.hold>0)))activate(u,id)
 }
}

const BOT = [
  { n: 'Агрессор', av: '😈', c: '#ff815d', st: 0 },
  { n: 'Эконом', av: '🧐', c: '#72d9ff', st: 1 },
  { n: 'Тактик', av: '🧠', c: '#c193ff', st: 2 },
];
const $ = (i) => document.getElementById(i),
  R = (n) => (Math.random() * n) | 0,
  K = (s) => [1,1.67,2.78][s-1],
  FC = (f) => parseInt(F[f].c.slice(1), 16);
const syn = (l) => {
  const c = {},
    o = {};
  l.forEach((u) => {
    const f = H[u.h].f;
    c[f] = (c[f] || 0) + 1;
  });
  for (const f in F) o[f] = c[f] >= 6 ? 3 : c[f] >= 4 ? 2 : c[f] >= 2 ? 1 : 0;
  o.c = c;
  return o;
};
function mk(t, h, s, x, y) {
  const q = H[h],
    k = K(s);
  return {
    t,
    h,
    s,
    x,
    y,
    mx: Math.round(q.hp * k),
    hp: Math.round(q.hp * k),
    a: Math.round(q.a * atkScale(s)),ar:arm(q,s),
    mp: 0,
    cd: 0,
    mv: 0,
    sd: 0,
    st: 0,
    ud: 0,
    S: { dmg: {}, heal: {}, tank: {}, k: 0 },
  };
}
function prepareMotion(u, name, target, wind) {
  u.v.action = { name, start: tick, duration: wind * 2, p: 0, target, ult: name === H[u.h].ul.motion };
  u.hold = wind + 1;
}
function cast(u, isUlt = false) {
  const q = H[u.h],
    m = isUlt ? q.ul : q.sk,
    v = isUlt ? ultPower(u.h,u.s) : m.k==='stun'?m.v[u.s-1]:Math.round(m.v[u.s-1]*(1+(u.bonus?.power||0)/100)),
    en = enemies(u);
  if (!en.length || u.hp <= 0) return;
  const t = m.k === 'execute' ? en.reduce((a, b) => (a.hp < b.hp ? a : b)) : nearest(u, en),
    wind = isUlt ? 5 : 4;
  prepareMotion(u, m.motion, t, wind);
  later(wind, () => {
    if (u.hp <= 0) return;
    if (u.st) {
      if (isUlt) u.ud = 0;
      else u.mp = q.m;
      u.v.action = null;
      return;
    }
    const rivals = enemies(u),
      friends = alive(u.t);
    if (!rivals.length) return;
    const center = t.hp > 0 ? t : nearest(u, rivals);
    if (u.v.action) u.v.action.target = center;
    let targets = [center];
    switch (m.k) {
      case 'buff':
      case 'massheal':
        targets = friends;
        break;
      case 'heal':
        targets = [friends.reduce((a, b) => (a.hp / a.mx < b.hp / b.mx ? a : b))];
        break;
      case 'shield':
        targets = [
          u,
          ...friends
            .filter((a) => a !== u)
            .sort((a, b) => a.hp - b.hp)
            .slice(0, 1),
        ];
        break;
      case 'aoe':
        targets = [center, ...rivals.filter((o) => o !== center && dist(o, center) <= 1)];
        break;
      case 'rain':
      case 'massstun':
        targets = rivals;
        break;
      case 'chain':
        while (targets.length < 3) {
          let other = rivals.filter((o) => !targets.includes(o));
          if (!other.length) break;
          targets.push(nearest(targets.at(-1), other));
        }
        break;
      case 'summon':
        targets = [u];
        break;
    }
    if (isUlt) {
      targets=ultTargets(u,rivals,center);shk = 0.16;
      flashRune(u,cl(u),[9,27].includes(u.h)?3:1.65);
      if(u.h===27)for(let j=0;j<8;j++){let a=j*Math.PI/4;ringfx(pp(u).x+3*Math.cos(a),pp(u).z+3*Math.sin(a),0xaa67ff,.43)}
      toast(q.n + ' · ' + m.n, 950);
    }
    spellFX(u, isUlt, targets);
    later(3, () => {
      if(isUlt){unleashed(u,targets);return}
      if(has(u,22))guard(u,u,60);
      if (m.k === 'summon') {
        if (u.hp > 0) summon(u, v);
        return;
      }
      targets.forEach((o, i) => {
        if (o.hp <= 0) return;
        switch (m.k) {
          case 'heal':
          case 'massheal':
            heal(u, o, v, isUlt ? 'ul' : 'sk');
            break;
          case 'massstun':
          case 'stun':
            daze(o,v*10);
            if (m.k === 'stun') hit(o, Math.round(44*atkScale(u.s)), u, 'sk');
            break;
          case 'shield': {
            let n = i ? Math.round(v * 0.6) : v;
            guard(u,o,n);
            break;
          }
          case 'buff':
            o.a += Math.max(0,Math.min(v,Math.round((o.baseAtk||o.a)*.55)-(o.buff||0)));o.buff=(o.buff||0)+v;
            break;
          case 'chain':
            hit(o, Math.round(v * 0.78 ** i), u, 'sk');
            break;
          case 'drain': {
            let dealt = hit(o, v, u, 'sk');
            heal(u, u, Math.round(dealt * 0.8), 'sk');
            break;
          }
          default:
            hit(o, v, u, isUlt ? 'ul' : 'sk');
        }
      });
    });
  });
}
function summon(owner, hp) {
  const old = U.find((o) => o.owner === owner && o.hp > 0);
  if (old) {
    old.hp = old.mx;
    old.expire = tick + 80;
    return;
  }
  const occupied = new Set(U.filter((o) => o.hp > 0).map((o) => o.x + o.y * 8));
  let pos = null,
    cost = Infinity;
  for (let x = 0; x < 8; x++)
    for (let y = 0; y < 8; y++) {
      if (occupied.has(x + y * 8)) continue;
      const score = dist(owner, { x, y }) * 10 + Math.abs(x - owner.x) + (owner.t == 'p' ? y : -y);
      if (score < cost) {
        cost = score;
        pos = { x, y };
      }
    }
  if (!pos) return;
  let o = mk(owner.t, owner.h === 19 ? 2 : 7, 1, pos.x, pos.y);
  Object.assign(o, {
    hp,
    mx: hp,
    a: Math.round(owner.a * 0.62),
    ud: 1,
    owner,
    spirit: true,
    expire: tick + 80,
    S: owner.S,
  });
  U.push(o);
  mkv(o, o.x - 3.5, o.y - 3.5, o.t);
  o.v.pop = 0.04;
}
function attackPeriod(u){return Math.max(4,Math.round(H[u.h].s/(1+(u.bonus||kit(u)).haste/100)))}
function strike(u, t, L, q) {soundscape('swing',q.r>1,u.x);
  const key = q.anim.attack,
    wind = ['hammer', 'bow', 'reap', 'crush', 'axe', 'trunk'].includes(key) ? 4 : 3;
  u.cd = attackPeriod(u);
  prepareMotion(u, key, t, wind);
  const crit = !!L.sh && (u.ambush=(u.ambush||0)+1)%3===0, wounded=t.hp<t.mx*.5,
    ex = L.fl ? Math.round(u.a*F.fl.v[L.fl-1]/100) : 0,
    n = u.a * (crit ? 1+F.sh.v[L.sh-1]/100 : 1)*(has(u,23)&&t.hp<t.mx*.35?1.3:1) + ex;
  function land() {
    if (t.hp > 0) {
      if (q.r === 1) meleeTrace(t, u, key);
      let dealt=hit(t,n,u,'atk',ex,crit);if(u.hp>0){
        itemStrike(u,t,dealt);
        if(crit){flashRune(t,0x9851fa,.54);if(wounded)heal(u,u,dealt*.35,'sh')}
        if(ex&&(u.fireCount=(u.fireCount||0)+1)%3===0){
          flashRune(t,0xff6532,1.1);
          enemies(u).filter(o=>o!==t&&dist(o,t)<=1).forEach(o=>hit(o,ex/2,u,'fl'))
        }
      }
    }
    if (u.hp > 0 && !u.spirit) u.mp = Math.min(q.m, u.mp + 12);
  }
  later(wind, () => {
    if (u.hp <= 0 || t.hp <= 0 || u.st) return;
    if (q.r > 1) {
      missile(u, t, key);
      later(3, land);
    } else land();
  });
}
function step() {
  tick++;if(tick%5===0)updateActive();for(let u of U)passives(u);
  let pending = queue;
  queue = [];
  for (let job of pending)
    if (job.at <= tick) job.f();
    else queue.push(job);
  if (!(tick % 10)) {
    U.forEach((u) => {
      let L = u.t == 'p' ? LP : LE;
      if (L.nt) heal(u, u, Math.round(u.mx*F.nt.v[L.nt-1]/100*(u.hp<u.mx*.35?1.5:1)), 'nt');
    });
    topbar();
    stat();
  }
  for (let u of tick % 2 ? [...U] : [...U].reverse()) {
    if (u.spirit && u.expire <= tick) u.hp = 0;
    if (u.hp <= 0) continue;
    if (u.st > 0) {
      u.st--;
      continue;
    }
    let en = enemies(u);
    if (!en.length) break;
    const q = H[u.h],
      L = u.t == 'p' ? LP : LE,
      t = nearest(u, en);
    u.v.face = t;
    if (u.cd > 0) u.cd--;
    if (u.mv > 0) u.mv--;
    if (u.hold > 0) {
      u.hold--;
      continue;
    }
    if (!u.ud && (u.recast||u.hp < u.mx * 0.5 || tick >= 150)&&(![0,5,9,27].includes(u.h)||dist(u,t)<=([0,5].includes(u.h)?2:3))) {
      u.ud = 1;
      cast(u, true);
      continue;
    }
    if (u.mp >= q.m) {
      u.mp = 0;
      cast(u);
      continue;
    }
    let reach=u.h===27&&!u.ud&&(u.recast||u.hp<u.mx*.5||tick>=150)?3:q.r;
    if (dist(u, t) > reach) {
      if (!u.mv) {
        advance(u, en, reach);
        u.mv = 4;
      }
      continue;
    }
    if (!u.cd && u.mv <= 1) strike(u, t, L, q);
  }
  let p = alive('p'),
    e = alive('e');
  if (!p.length || !e.length || tick >= 600) {
    const sum = (v) => v.reduce((n, u) => n + u.hp, 0);
    end(sum(p) - sum(e), p, e);
  }
}

const dist = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
function record(d, k, v) {
  if (v > 0) d[k] = (d[k] || 0) + v;
}
function hit(t, n, u, k, ex = 0, crit = false) {
  if (!t || t.hp <= 0) return 0;
  let mult=100/(100+(k==='ul'&&u.h===23?0:armor(t)*(k==='atk'?1:.58)))*(1+Math.max(0,tick-350)/190);
  n=Math.max(1,Math.round(n*mult));ex=Math.round(ex*mult);
  let total = Math.min(t.sd + t.hp, n),
    sd = Math.min(total, t.sd);
  t.sd -= sd;
  t.hp = Math.max(0, t.hp - (total - sd));
  const fire = Math.max(0, total - (n - ex));
  for (let a of [u.S.dmg, t.S.tank]) {
    record(a, k, total - fire);
    record(a, 'fl', fire);
  }
  if(t.hp<=0&&has(t,32)&&!t.saved){t.saved=true;t.hp=Math.ceil(t.mx*.45);flashRune(t,0x55ffb5,2);pillar(pp(t).x,pp(t).z,0x77ffce)}
  if(sd&&t.sd===0&&!t.frostUsed&&(t.t==='p'?LP:LE).fr&&u.hp>0){t.frostUsed=true;u.cd+=7;flashRune(u,0x71ddff)}
  if(sd&&t.sd===0&&has(t,29)&&!t.blast){t.blast=true;flashRune(t,0x89eaff,2);enemies(t).filter(o=>dist(o,t)<=2).forEach(o=>daze(o,20))}
  if(k==='atk'&&has(t,18)&&u.hp>0)hit(u,total*.22,t,'it');
  const dealer = u.owner || u;
  (t.contributors ??= new Set()).add(dealer);
  if (t.hp <= 0) {
    u.S.k++;if(has(u,31)){guard(u,u,140);u.a+=20;flashRune(u)}
    for (let ally of t.contributors) if (ally !== dealer) ally.S.assists = (ally.S.assists || 0) + 1;
  }
  num(t, Math.round(total) + (crit ? '!' : ''), crit ? '#ffcd55' : t.t == 'p' ? '#ff9b80' : '#fff');
  t.v.fl = 1;
  burst(pp(t).x, pp(t).z, cl(u), crit ? 8 : 4, 0.081);
  flare(pp(t).x, 0.7, pp(t).z, sd ? 0x72e2ff : cl(u), crit ? 1.89 : 1.04);
  if (performance.now() - prevHit > 85) {
    soundscape('hit',sd>0,t.x);tone(crit ? 260 : 155, 0, 0.14, 0.037, 'triangle', 53);
    prevHit = performance.now();
  }
  return total;
}
function heal(u, a, n, k) {
  if (!a || a.hp <= 0) return;
  let e = Math.min(Math.round(n*Math.max(.2,1-Math.max(0,tick-350)/300)), a.mx - a.hp);
  if (e <= 0) return;
  a.hp += e;
  record(u.S.heal, k, e);
  if (k != 'nt') {
    num(a, '+' + Math.round(e), '#68ffbf');
  }
}
const alive = (t) => U.filter((o) => o.t == t && o.hp > 0),
  enemies = (u) => alive(u.t == 'p' ? 'e' : 'p'),
  nearest = (u, en) => en.reduce((a, b) => (dist(u, a) <= dist(u, b) ? a : b)),
  later = (n, f) => queue.push({ at: tick + n, f });
function advance(u, en, r) {
  const oc = new Set(U.filter((x) => x.hp > 0).map((x) => x.x + x.y * 8)),
    todo = [u];
  for (let node of todo) {
    let next = [];
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++) {
        let x = node.x + dx,
          y = node.y + dy,
          k = x + 8 * y;
        if (x < 0 || x > 7 || y < 0 || y > 7 || oc.has(k)) continue;
        oc.add(k);
        let a = { x, y, first: node.first || { x, y } };
        a.cost = Math.min(...en.map((o) => Math.hypot(x - o.x, y - o.y)));
        next.push(a);
      }
    for (let a of next.sort((a, b) => a.cost - b.cost)) {
      if (en.some((t) => dist(a, t) <= r)) {
        Object.assign(u, a.first);
        return;
      }
      todo.push(a);
    }
  }
}
let duelSeed=0;
function battleRoll(){
 if(!online)return Math.random();
 duelSeed=(Math.imul(1664525,duelSeed)+1013904223)>>>0;
 return duelSeed/4294967296
}
function deployDuel(d){
 duelSeed=d.seed;queue=[];tick=0;busy=1;
 let sides=d.teams.map((team,i)=>team.map((o,j)=>{
 let x=[2,5,3,4][j],y=H[o.h].r===1?4:6;
 return equip(mk(i?'e':'p',o.h,o.s,i?7-x:x,i?7-y:y),o)
 }));
 LP=syn(sides[0]);LE=syn(sides[1]);U=sides.flat();UL=U.slice();
 U.forEach(u=>{let l=u.t==='p'?LP:LE;if(l.fr)guard(u,u,u.mx*F.fr.v[l.fr-1]/100);mkv(u,u.x-3.5,u.y-3.5,u.t)})
}


let tick,queue,U,UL,LP,LE,busy,shk,result,prevHit=Infinity,online=true,paused=false;
const nil=()=>{},modal=()=>false,pp=o=>o,cl=()=>0,mkv=o=>o.v={},soundscape=nil,meleeTrace=nil,missile=nil,updateActive=nil,ringfx=nil,pillar=nil,flare=nil,burst=nil,num=nil,stat=nil,topbar=nil,toast=nil,spellFX=nil;
function end(diff){busy=0;result={diff,tick}}
function simulate(d){deployDuel(d);while(busy)step();return result}
module.exports={simulate,H,drawLoot,relics,odds,deployDuel,getUnits:()=>U,unleashed,ultTargets,step,hit,passives,activate,kit,arm,atkScale,K};
