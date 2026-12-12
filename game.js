// ===== ข้อมูลเมนูอาหาร (5 เมนู x 5 ขั้นตอน) =====
const RECIPES = [
  {
    id: 'fried-rice',
    name: 'ข้าวผัดกุ้งคุณแม่',
    emoji: '🍛',
    price: 120,
    desc: 'เมนูยอดฮิต หอมกลิ่นกระทะ พร้อมกุ้งตัวโต!',
    steps: [
      {
        type: 'fridge',
        title: 'หยิบวัตถุดิบจากตู้เย็น',
        instruction: 'ดูใบสูตรด้านซ้าย แล้วกดหยิบของในตู้เย็นให้ตรงและครบจำนวน!',
        required: [
          { id: 'rice', icon: '🍚', name: 'ข้าวสวย', qty: 1 },
          { id: 'shrimp', icon: '🍤', name: 'กุ้งสด', qty: 2 },
          { id: 'egg', icon: '🥚', name: 'ไข่ไก่', qty: 1 },
          { id: 'carrot', icon: '🥕', name: 'แครอท', qty: 1 }
        ],
        decoys: [
          { id: 'strawberry', icon: '🍓', name: 'สตรอว์เบอร์รี' },
          { id: 'cheese', icon: '🧀', name: 'ชีสแผ่น' },
          { id: 'choco', icon: '🍫', name: 'ช็อกโกแลต' },
          { id: 'mushroom', icon: '🍄', name: 'เห็ดสด' }
        ],
        timeLimit: 16
      },
      {
        type: 'chop',
        title: 'หั่นต้นหอมและแครอท',
        instruction: 'คลิกบนเขียงรัวๆ ต่อเนื่องเพื่อเก็บ COMBO! หั่นให้ครบ 8 ครั้ง',
        itemEmoji: '🥕',
        sliceEmoji: '🟠',
        targetCount: 8,
        timeLimit: 11
      },
      {
        type: 'mix',
        title: 'ตอกไข่และตีให้เข้ากัน',
        instruction: 'ลากเมาส์/นิ้ววนในชาม (หรือกดรัวๆ) จนสีไข่เข้ากันครบ 100%!',
        itemEmoji: '🥚',
        mixColor: '#ffe066',
        timeLimit: 11
      },
      {
        type: 'flip',
        title: 'ผัดข้าวและเขย่ากระทะ',
        instruction: 'รอวงแหวนสีทองพอดีกรอบเขียว แล้วกด "พลิกกระทะ!" 3 รอบ ระวังไหม้นะ!',
        itemEmoji: '🍤',
        flipsNeeded: 3,
        timeLimit: 15
      },
      {
        type: 'plate',
        title: 'จัดจานเสิร์ฟตามสไตล์คุณ',
        instruction: 'ลากเครื่องเคียงจากถาดไปวางตรงไหนก็ได้บนจาน แล้วกด "พร้อมเสิร์ฟ!"',
        mainEmoji: '🍚',
        garnishes: [
          { icon: '🍤', label: 'กุ้งย่าง' },
          { icon: '🥒', label: 'แตงกวา' },
          { icon: '🍋', label: 'มะนาว' },
          { icon: '🌿', label: 'ผักชี' },
          { icon: '🍳', label: 'ไข่ดาว' }
        ],
        timeLimit: 18
      }
    ]
  },
  {
    id: 'berry-pancake',
    name: 'แพนเค้กสตรอว์เบอร์รี',
    emoji: '🥞',
    price: 110,
    desc: 'แป้งนุ่มฟู ราดไซรัปหอมหวาน พร้อมเบอร์รีสด!',
    steps: [
      {
        type: 'fridge',
        title: 'หยิบวัตถุดิบจากตู้เย็น',
        instruction: 'ดูใบสูตรด้านซ้าย แล้วหยิบของทำแพนเค้กให้ครบตามจำนวน!',
        required: [
          { id: 'flour', icon: '🌾', name: 'แป้งสาลี', qty: 1 },
          { id: 'egg', icon: '🥚', name: 'ไข่ไก่', qty: 1 },
          { id: 'milk', icon: '🥛', name: 'นมสด', qty: 1 },
          { id: 'strawberry', icon: '🍓', name: 'สตรอว์เบอร์รี', qty: 2 }
        ],
        decoys: [
          { id: 'shrimp', icon: '🍤', name: 'กุ้งสด' },
          { id: 'meat', icon: '🥩', name: 'เนื้อบด' },
          { id: 'pepper', icon: '🫑', name: 'พริกหยวก' },
          { id: 'garlic', icon: '🧄', name: 'กระเทียม' }
        ],
        timeLimit: 16
      },
      {
        type: 'chop',
        title: 'หั่นสตรอว์เบอร์รีสด',
        instruction: 'คลิกบนเขียงรัวๆ เพื่อหั่นสตรอว์เบอร์รีให้ครบ 8 ชิ้น!',
        itemEmoji: '🍓',
        sliceEmoji: '🍓',
        targetCount: 8,
        timeLimit: 11
      },
      {
        type: 'mix',
        title: 'ผสมแป้งแพนเค้กให้นุ่มฟู',
        instruction: 'วนเมาส์หรือนิ้วในชามผสม (หรือแตะรัวๆ) ให้ครบ 100%!',
        itemEmoji: '🥣',
        mixColor: '#ffd8a8',
        timeLimit: 11
      },
      {
        type: 'flip',
        title: 'ทอดและพลิกแพนเค้กกลางอากาศ',
        instruction: 'รอจังหวะวงแหวนสีทองพอดีกรอบ แล้วกด "พลิกกระทะ!" ให้ครบ 3 ชิ้น',
        itemEmoji: '🥞',
        flipsNeeded: 3,
        timeLimit: 15
      },
      {
        type: 'plate',
        title: 'ตกแต่งแพนเค้กตามใจชอบ',
        instruction: 'ลากท็อปปิ้งไปวางบนจานตรงไหนก็ได้ แล้วกด "พร้อมเสิร์ฟ!"',
        mainEmoji: '🥞',
        garnishes: [
          { icon: '🧈', label: 'เนยสด' },
          { icon: '🍓', label: 'สตรอว์เบอร์รี' },
          { icon: '🫐', label: 'บลูเบอร์รี' },
          { icon: '🍯', label: 'น้ำผึ้ง' },
          { icon: '🍨', label: 'ไอศกรีม' }
        ],
        timeLimit: 18
      }
    ]
  },
  {
    id: 'cheese-burger',
    name: 'เบอร์เกอร์ชีสเนื้อฉ่ำ',
    emoji: '🍔',
    price: 140,
    desc: 'เนื้อย่างหอมกรุ่น ชีสเยิ้มๆ พร้อมผักสดกรอบ!',
    steps: [
      {
        type: 'fridge',
        title: 'หยิบวัตถุดิบจากตู้เย็น',
        instruction: 'ดูใบสูตรแล้วหยิบวัตถุดิบทำเบอร์เกอร์ให้ครบ!',
        required: [
          { id: 'bun', icon: '🍔', name: 'ขนมปัง', qty: 1 },
          { id: 'meat', icon: '🥩', name: 'เนื้อบด', qty: 1 },
          { id: 'cheese', icon: '🧀', name: 'ชีสแผ่น', qty: 2 },
          { id: 'tomato', icon: '🍅', name: 'มะเขือเทศ', qty: 1 }
        ],
        decoys: [
          { id: 'strawberry', icon: '🍓', name: 'สตรอว์เบอร์รี' },
          { id: 'noodle', icon: '🍜', name: 'เส้นราเมน' },
          { id: 'honey', icon: '🍯', name: 'น้ำผึ้ง' },
          { id: 'rice', icon: '🍚', name: 'ข้าวสวย' }
        ],
        timeLimit: 16
      },
      {
        type: 'chop',
        title: 'หั่นมะเขือเทศสด',
        instruction: 'คลิกบนเขียงรัวๆ เพื่อสไลซ์มะเขือเทศให้ครบ 8 แว่น!',
        itemEmoji: '🍅',
        sliceEmoji: '🔴',
        targetCount: 8,
        timeLimit: 11
      },
      {
        type: 'mix',
        title: 'นวดและปรุงรสเนื้อบด',
        instruction: 'วนเมาส์หรือนิ้วในชามเพื่อคลุกเครื่องเทศให้เข้ากัน 100%!',
        itemEmoji: '🥩',
        mixColor: '#f4a261',
        timeLimit: 11
      },
      {
        type: 'flip',
        title: 'ย่างและพลิกเนื้อบนกระทะ',
        instruction: 'รอวงแหวนสีทองพอดีกรอบ แล้วกด "พลิกกระทะ!" ให้ครบ 3 รอบ',
        itemEmoji: '🥩',
        flipsNeeded: 3,
        timeLimit: 15
      },
      {
        type: 'plate',
        title: 'จัดจานเบอร์เกอร์ตามสไตล์คุณ',
        instruction: 'ลากวัตถุดิบไปตกแต่งบนจานตรงไหนก็ได้ แล้วกด "พร้อมเสิร์ฟ!"',
        mainEmoji: '🍔',
        garnishes: [
          { icon: '🧀', label: 'ชีสแผ่น' },
          { icon: '🍅', label: 'มะเขือเทศ' },
          { icon: '🥬', label: 'ผักกาด' },
          { icon: '🥓', label: 'เบคอนกรอบ' },
          { icon: '🍟', label: 'เฟรนช์ฟรายส์' }
        ],
        timeLimit: 18
      }
    ]
  },
  {
    id: 'tonkotsu-ramen',
    name: 'ราเมนซุปกระดูกหมู',
    emoji: '🍜',
    price: 150,
    desc: 'เส้นเหนียวนุ่ม น้ำซุปเข้มข้น พร้อมไข่ยางมะตูม!',
    steps: [
      {
        type: 'fridge',
        title: 'หยิบวัตถุดิบจากตู้เย็น',
        instruction: 'ดูใบสูตรแล้วหยิบเครื่องราเมนจากตู้เย็นให้ครบ!',
        required: [
          { id: 'noodle', icon: '🍜', name: 'เส้นราเมน', qty: 1 },
          { id: 'chashu', icon: '🍖', name: 'หมูชาชู', qty: 2 },
          { id: 'egg', icon: '🥚', name: 'ไข่ต้ม', qty: 1 },
          { id: 'veggie', icon: '🥬', name: 'ต้นหอม', qty: 1 }
        ],
        decoys: [
          { id: 'cheese', icon: '🧀', name: 'ชีสแผ่น' },
          { id: 'strawberry', icon: '🍓', name: 'สตรอว์เบอร์รี' },
          { id: 'butter', icon: '🧈', name: 'เนยสด' },
          { id: 'pepper', icon: '🫑', name: 'พริกหยวก' }
        ],
        timeLimit: 16
      },
      {
        type: 'chop',
        title: 'ซอยต้นหอมญี่ปุ่น',
        instruction: 'คลิกบนเขียงรัวๆ เพื่อหั่นผักให้ละเอียดครบ 8 ครั้ง!',
        itemEmoji: '🥬',
        sliceEmoji: '🟢',
        targetCount: 8,
        timeLimit: 11
      },
      {
        type: 'mix',
        title: 'เคี่ยวและคนน้ำซุปทงคตสึ',
        instruction: 'วนเมาส์หรือนิ้วคนหม้อซุปให้หอมกลมกล่อมครบ 100%!',
        itemEmoji: '🍲',
        mixColor: '#f3d5b5',
        timeLimit: 11
      },
      {
        type: 'flip',
        title: 'ลวกเส้นราเมนและสะบัดน้ำ',
        instruction: 'รอจังหวะวงแหวนสีทองพอดีกรอบ แล้วกด "พลิกกระทะ!" 3 รอบ',
        itemEmoji: '🍜',
        flipsNeeded: 3,
        timeLimit: 15
      },
      {
        type: 'plate',
        title: 'แต่งชามราเมนตามใจชอบ',
        instruction: 'ลากเครื่องเคียงวางลงบนชามตรงไหนก็ได้ แล้วกด "พร้อมเสิร์ฟ!"',
        mainEmoji: '🍜',
        garnishes: [
          { icon: '🍖', label: 'หมูชาชู' },
          { icon: '🥚', label: 'ไข่ต้ม' },
          { icon: '🍥', label: 'นารูโตะ' },
          { icon: '🌿', label: 'ต้นหอมซอย' },
          { icon: '🌶️', label: 'พริกเผ็ด' }
        ],
        timeLimit: 18
      }
    ]
  },
  {
    id: 'homemade-pizza',
    name: 'พิซซ่าหน้าแน่นคุณแม่',
    emoji: '🍕',
    price: 160,
    desc: 'แป้งหนานุ่มอบร้อน ชีสยืด พร้อมหน้าเต็มคำ!',
    steps: [
      {
        type: 'fridge',
        title: 'หยิบวัตถุดิบจากตู้เย็น',
        instruction: 'ดูใบสูตรแล้วหยิบวัตถุดิบทำพิซซ่าให้ครบตามจำนวน!',
        required: [
          { id: 'dough', icon: '🫓', name: 'แป้งพิซซ่า', qty: 1 },
          { id: 'tomato', icon: '🍅', name: 'มะเขือเทศ', qty: 1 },
          { id: 'cheese', icon: '🧀', name: 'ชีสยืด', qty: 2 },
          { id: 'pepper', icon: '🫑', name: 'พริกหยวก', qty: 1 }
        ],
        decoys: [
          { id: 'fish', icon: '🐟', name: 'ปลาสด' },
          { id: 'milk', icon: '🥛', name: 'นมสด' },
          { id: 'banana', icon: '🍌', name: 'กล้วยหอม' },
          { id: 'rice', icon: '🍚', name: 'ข้าวสวย' }
        ],
        timeLimit: 16
      },
      {
        type: 'chop',
        title: 'หั่นพริกหยวกแต่งหน้า',
        instruction: 'คลิกบนเขียงรัวๆ เพื่อหั่นพริกหยวกให้ครบ 8 ชิ้น!',
        itemEmoji: '🫑',
        sliceEmoji: '🟢',
        targetCount: 8,
        timeLimit: 11
      },
      {
        type: 'mix',
        title: 'เคี่ยวซอสมะเขือเทศสูตรลับ',
        instruction: 'วนเมาส์หรือนิ้วคนซอสในชามให้เข้ากันครบ 100%!',
        itemEmoji: '🍅',
        mixColor: '#ff758f',
        timeLimit: 11
      },
      {
        type: 'flame',
        title: 'อบพิซซ่าคุมไฟให้กรอบกำลังดี!',
        instruction: 'กดปุ่ม "🔥 เร่งไฟ!" ค้างหรือย้ำๆ เพื่อเลี้ยงเข็มให้อยู่ในโซนสีเขียวจนสุก 100%',
        itemEmoji: '🍕',
        timeLimit: 15
      },
      {
        type: 'plate',
        title: 'แต่งหน้าพิซซ่าตามใจคุณ!',
        instruction: 'ลากท็อปปิ้งไปวางตรงไหนก็ได้บนถาดพิซซ่า แล้วกด "พร้อมเสิร์ฟ!"',
        mainEmoji: '🍕',
        garnishes: [
          { icon: '🧀', label: 'ชีสยืด' },
          { icon: '🍄', label: 'เห็ดสด' },
          { icon: '🫑', label: 'พริกหยวก' },
          { icon: '🫒', label: 'มะกอกดำ' },
          { icon: '🥓', label: 'เปปเปอโรนี' }
        ],
        timeLimit: 18
      }
    ]
  }
];

// ===== ข้อมูลลูกค้า =====
const CUSTOMERS = [
  { name: 'น้องหมีปุยฝ้าย', emoji: '🐻', quote: 'วันนี้หิวจังเลยครับ ขอแบบอร่อยๆ นะครับ!' },
  { name: 'น้องมะลิ', emoji: '👧', quote: 'หนูรอกินกับเพื่อนอยู่ค่า รบกวนทำตามนี้เลยนะคะ!' },
  { name: 'พี่โปรแกรมเมอร์', emoji: '🧑‍💻', quote: 'ปั่นโค้ดมาทั้งวัน ขออาหารเติมพลังหน่อยครับ!' },
  { name: 'คุณยายใจดี', emoji: '👵', quote: 'ยายชอบฝีมือร้านนี้ที่สุดเลยจ้ะ ทำให้ยายหน่อยนะ' },
  { name: 'เชฟนักชิม VIP', emoji: '🎩', quote: 'ขอลองชิมฝีมือหน่อยซิ ถ้าอร่อยมีทิปให้หนักเลย!' },
  { name: 'น้องแมวเหมียว', emoji: '🐱', quote: 'เมี้ยว~ ขอจานโปรดอร่อยๆ ให้หนูหน่อยนะ!' }
];

// ===== ระบบเสียงสังเคราะห์ (Web Audio API) =====
class SoundFX {
  constructor() {
    this.muted = false;
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, duration = 0.09, type = 'sine', volume = 0.15) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  chop() { this.playTone(190, 0.06, 'triangle', 0.22); }
  mix() { this.playTone(420, 0.05, 'sine', 0.08); }
  sizzle() { this.playTone(300, 0.04, 'square', 0.04); }
  pop() { this.playTone(620, 0.07, 'sine', 0.14); }
  good() {
    this.playTone(523, 0.1, 'sine', 0.15);
    setTimeout(() => this.playTone(659, 0.14, 'sine', 0.15), 80);
  }
  perfect() {
    this.playTone(587, 0.09, 'triangle', 0.18);
    setTimeout(() => this.playTone(784, 0.1, 'triangle', 0.18), 75);
    setTimeout(() => this.playTone(1046, 0.18, 'triangle', 0.18), 150);
  }
  oops() { this.playTone(170, 0.22, 'sawtooth', 0.12); }
  fanfare() {
    [523, 659, 784, 1046].forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.2, 'triangle', 0.18), idx * 110);
    });
  }
}

const sfx = new SoundFX();

// ===== สถานะเกม =====
const state = {
  mode: 'free',
  customer: null,
  orderGroups: [],
  orderQueue: [],
  queueIndex: 0,
  currentRecipe: null,
  stepIndex: 0,
  totalScore: 0,
  stepResults: [],
  timerId: null,
  animId: null,
  activeCleanup: null,
  timeLeft: 0,
  stepFinished: false
};

const $ = (id) => document.getElementById(id);

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $(screenId).classList.add('active');
}

function setMamaReaction(face, text) {
  $('mama-avatar').textContent = face;
  $('mama-speech').textContent = text;
}

function clearRunningTimers() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  if (state.animId) {
    cancelAnimationFrame(state.animId);
    state.animId = null;
  }
  if (state.activeCleanup) {
    state.activeCleanup();
    state.activeCleanup = null;
  }
}

function getShopCoins() {
  return Number(localStorage.getItem('mama_shop_coins') || 0);
}

function addShopCoins(amount) {
  const next = getShopCoins() + amount;
  localStorage.setItem('mama_shop_coins', String(next));
  $('shop-coins-home').textContent = next;
}

function getBestScore(recipeId) {
  return Number(localStorage.getItem(`mama_best_${recipeId}`) || 0);
}

function saveBestScore(recipeId, score) {
  if (score > getBestScore(recipeId)) {
    localStorage.setItem(`mama_best_${recipeId}`, String(score));
  }
}

// ===== ระบบสุ่มลูกค้า & ออเดอร์ =====
function generateCustomerOrder() {
  const cust = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
  const shuffled = [...RECIPES].sort(() => Math.random() - 0.5);

  const numMenuTypes = Math.random() < 0.7 ? 2 : 1;
  const groups = [];
  const queue = [];

  if (numMenuTypes === 1) {
    const qty = 2;
    groups.push({ recipe: shuffled[0], qty });
    for (let i = 0; i < qty; i++) queue.push(shuffled[0]);
  } else {
    const qty1 = Math.random() < 0.45 ? 2 : 1;
    const qty2 = 1;
    groups.push({ recipe: shuffled[0], qty: qty1 });
    groups.push({ recipe: shuffled[1], qty: qty2 });
    for (let i = 0; i < qty1; i++) queue.push(shuffled[0]);
    for (let i = 0; i < qty2; i++) queue.push(shuffled[1]);
  }

  state.customer = cust;
  state.orderGroups = groups;
  state.orderQueue = queue;
  state.queueIndex = 0;

  $('cust-avatar').textContent = cust.emoji;
  $('cust-name').textContent = cust.name;
  $('cust-quote').textContent = `"${cust.quote}"`;

  const listEl = $('cust-order-list');
  listEl.innerHTML = '';
  let estPrice = 0;
  groups.forEach((g) => {
    estPrice += g.recipe.price * g.qty;
    const row = document.createElement('div');
    row.className = 'ticket-row';
    row.innerHTML = `<span>${g.recipe.emoji} ${g.recipe.name}</span><span class="ticket-qty">× ${g.qty} จาน</span>`;
    listEl.appendChild(row);
  });

  $('cust-total-plates').textContent = `รวมทั้งหมด: ${queue.length} จาน (ค่าอาหาร ~${estPrice} เหรียญ + ทิปพิเศษ!)`;
  showScreen('screen-customer');
}

function updateOrderTracker() {
  const tracker = $('order-tracker');
  if (state.mode !== 'customer') {
    tracker.classList.add('hidden');
    return;
  }

  tracker.classList.remove('hidden');
  $('tracker-cust-emoji').textContent = state.customer.emoji;
  $('tracker-cust-name').textContent = state.customer.name;
  $('tracker-progress-text').textContent = `กำลังทำจานที่ ${state.queueIndex + 1} / ${state.orderQueue.length}`;

  const pills = $('tracker-pills');
  pills.innerHTML = '';
  state.orderQueue.forEach((r, idx) => {
    const pill = document.createElement('span');
    let cls = 'tracker-pill';
    let mark = '';
    if (idx < state.queueIndex) {
      cls += ' done';
      mark = ' ✅';
    } else if (idx === state.queueIndex) {
      cls += ' current';
      mark = ' 🔥';
    }
    pill.className = cls;
    pill.textContent = `${r.emoji} ${r.name}${mark}`;
    pills.appendChild(pill);
  });
}

// ===== สร้างรายการเมนู (โหมดอิสระ) =====
function renderRecipeList() {
  const container = $('recipe-list');
  container.innerHTML = '';
  RECIPES.forEach((recipe) => {
    const best = getBestScore(recipe.id);
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
      <div class="recipe-emoji">${recipe.emoji}</div>
      <h3>${recipe.name}</h3>
      <p style="font-size:0.88rem;color:#7d5a44;">${recipe.desc}</p>
      <div class="recipe-best">คะแนนสูงสุด: ${best}</div>
      <button class="primary-btn">ทำเมนูนี้!</button>
    `;
    card.querySelector('button').addEventListener('click', () => {
      state.mode = 'free';
      startSingleRecipe(recipe, true);
    });
    container.appendChild(card);
  });
}

// ===== เริ่มเล่น =====
function startCustomerOrderPlay() {
  state.mode = 'customer';
  state.queueIndex = 0;
  state.totalScore = 0;
  state.stepResults = [];
  $('hud-score').textContent = '0';
  startSingleRecipe(state.orderQueue[0], false);
}

function startSingleRecipe(recipe, resetScore) {
  sfx.init();
  state.currentRecipe = recipe;
  state.stepIndex = 0;
  if (resetScore) {
    state.totalScore = 0;
    state.stepResults = [];
    $('hud-score').textContent = '0';
  }
  $('plate-done-overlay').classList.add('hidden');
  showScreen('screen-play');
  updateOrderTracker();
  startCurrentStep();
}

function startCurrentStep() {
  clearRunningTimers();
  state.stepFinished = false;
  $('step-overlay').classList.add('hidden');

  const recipe = state.currentRecipe;
  const step = recipe.steps[state.stepIndex];

  $('hud-dish-name').textContent = recipe.name;
  $('hud-step-badge').textContent = `ขั้นตอน ${state.stepIndex + 1}/${recipe.steps.length}`;
  $('step-instruction').textContent = step.instruction;
  setMamaReaction('👩‍🍳', `ขั้นตอนนี้: ${step.title} สู้ๆ นะลูก!`);

  state.timeLeft = step.timeLimit;
  $('hud-timer').textContent = state.timeLeft;

  state.timerId = setInterval(() => {
    state.timeLeft -= 1;
    $('hud-timer').textContent = Math.max(0, state.timeLeft);
    if (state.timeLeft <= 3 && state.timeLeft > 0) {
      setMamaReaction('😮', 'เร็วเข้าลูก เวลาใกล้หมดแล้ว!');
    }
    if (state.timeLeft <= 0) {
      finishStep(false, 80, 'TIME UP!', 'ทำไม่ทันเวลานิดหน่อย แต่ไม่เป็นไรนะลูก!');
    }
  }, 1000);

  const stage = $('game-stage');
  stage.innerHTML = '';

  if (step.type === 'fridge') setupFridgeGame(stage, step);
  else if (step.type === 'chop') setupChopGame(stage, step);
  else if (step.type === 'mix') setupMixGame(stage, step);
  else if (step.type === 'flip') setupFlipGame(stage, step);
  else if (step.type === 'flame') setupFlameGame(stage, step);
  else if (step.type === 'plate') setupPlateGame(stage, step);
}

function finishStep(success, earnedPoints, badgeText, mamaComment) {
  if (state.stepFinished) return;
  state.stepFinished = true;
  clearRunningTimers();

  const timeBonus = success ? state.timeLeft * 20 : 0;
  const finalStepScore = earnedPoints + timeBonus;
  state.totalScore += finalStepScore;
  $('hud-score').textContent = state.totalScore;

  const step = state.currentRecipe.steps[state.stepIndex];
  state.stepResults.push({
    title: `${state.currentRecipe.emoji} ${step.title}`,
    grade: badgeText,
    score: finalStepScore
  });

  if (badgeText === 'PERFECT!') {
    sfx.perfect();
    setMamaReaction('😍', mamaComment);
  } else if (success) {
    sfx.good();
    setMamaReaction('😊', mamaComment);
  } else {
    sfx.oops();
    setMamaReaction('😅', mamaComment);
  }

  $('overlay-badge').textContent = badgeText;
  $('overlay-sub').textContent = `+${finalStepScore} คะแนน`;
  $('step-overlay').classList.remove('hidden');

  setTimeout(() => {
    state.stepIndex += 1;
    if (state.stepIndex < state.currentRecipe.steps.length) {
      startCurrentStep();
    } else {
      handleDishComplete();
    }
  }, 1250);
}

function handleDishComplete() {
  clearRunningTimers();
  $('step-overlay').classList.add('hidden');

  if (state.mode === 'customer' && state.queueIndex + 1 < state.orderQueue.length) {
    sfx.fanfare();
    const served = state.currentRecipe;
    const remain = state.orderQueue.length - (state.queueIndex + 1);
    $('plate-done-title').textContent = `เสิร์ฟจานที่ ${state.queueIndex + 1} สำเร็จ!`;
    $('plate-done-sub').textContent = `${served.emoji} ${served.name} เสร็จเรียบร้อย!`;
    $('plate-done-cust-msg').textContent = `${state.customer.emoji} "${state.customer.name}: น่ากินมาก! เหลืออีก ${remain} จานนะ!"`;
    $('plate-done-overlay').classList.remove('hidden');
  } else {
    showFinalResult();
  }
}

// ===== มินิเกม 0 (ใหม่!): ตู้เย็นเลือกวัตถุดิบตามใบสูตร =====
function setupFridgeGame(stage, step) {
  const pickedCounts = {};
  step.required.forEach((r) => { pickedCounts[r.id] = 0; });
  let mistakes = 0;

  // รวมวัตถุดิบในสูตร + ตัวหลอก แล้วสลับตำแหน่งในตู้เย็น
  const allItems = [
    ...step.required.map((r) => ({ id: r.id, icon: r.icon, name: r.name })),
    ...step.decoys.map((d) => ({ id: d.id, icon: d.icon, name: d.name }))
  ].sort(() => Math.random() - 0.5);

  stage.innerHTML = `
    <div class="fridge-layout">
      <div class="recipe-note">
        <div class="note-title">📜 ใบสูตรคุณแม่</div>
        <div id="recipe-checklist" style="display:flex;flex-direction:column;gap:6px;"></div>
      </div>
      <div class="fridge-cabinet">
        <div class="fridge-header">🧊 ตู้เย็นคุณแม่ (กดหยิบให้ตรงสูตร!)</div>
        <div class="fridge-grid" id="fridge-grid"></div>
      </div>
    </div>
  `;

  const checklistEl = $('recipe-checklist');
  const fridgeGrid = $('fridge-grid');

  function renderChecklist() {
    checklistEl.innerHTML = '';
    step.required.forEach((r) => {
      const cur = pickedCounts[r.id];
      const isDone = cur >= r.qty;
      const row = document.createElement('div');
      row.className = `note-item ${isDone ? 'done' : ''}`;
      row.innerHTML = `<span>${r.icon} ${r.name}</span><span>${cur}/${r.qty} ${isDone ? '✅' : ''}</span>`;
      checklistEl.appendChild(row);
    });
  }

  renderChecklist();

  allItems.forEach((item) => {
    const btn = document.createElement('button');
    btn.className = 'fridge-btn';
    btn.innerHTML = `<span class="f-icon">${item.icon}</span><span class="f-name">${item.name}</span>`;

    btn.addEventListener('click', () => {
      if (state.stepFinished) return;
      const req = step.required.find((r) => r.id === item.id);

      if (!req) {
        // หยิบผิดวัตถุดิบ!
        mistakes += 1;
        sfx.oops();
        btn.classList.remove('wrong-shake');
        void btn.offsetWidth;
        btn.classList.add('wrong-shake');
        setMamaReaction('😅', `อุ๊ย! "${item.name}" ไม่ได้ใช้ในสูตรนี้จ้าลูก ดูใบสูตรดีๆ นะ!`);
        return;
      }

      if (pickedCounts[req.id] >= req.qty) {
        sfx.oops();
        setMamaReaction('😮', `"${req.name}" หยิบครบจำนวนแล้วจ้าลูก หยิบอย่างอื่นต่อเลย!`);
        return;
      }

      pickedCounts[req.id] += 1;
      sfx.pop();
      btn.classList.add('picked-pop');
      setTimeout(() => btn.classList.remove('picked-pop'), 220);
      renderChecklist();

      // เช็กว่าครบทุกอย่างตามสูตรหรือยัง
      const allComplete = step.required.every((r) => pickedCounts[r.id] >= r.qty);
      if (allComplete) {
        const baseScore = Math.max(150, 270 - mistakes * 30);
        const grade = mistakes === 0 && state.timeLeft >= 5 ? 'PERFECT!' : 'GOOD!';
        finishStep(true, baseScore, grade, 'เลือกวัตถุดิบได้แม่นเป๊ะตามสูตรเลยลูก!');
      } else {
        setMamaReaction('😊', `เยี่ยมมาก! หยิบ ${req.name} ถูกต้องจ้า!`);
      }
    });

    fridgeGrid.appendChild(btn);
  });
}

// ===== มินิเกม 1: หั่นวัตถุดิบ + Combo =====
function setupChopGame(stage, step) {
  let count = 0;
  let combo = 0;
  let lastChopTime = 0;

  stage.innerHTML = `
    <div class="chop-hud-row">
      <div>หั่นแล้ว: <strong id="chop-count">0</strong> / ${step.targetCount}</div>
      <div class="combo-badge" id="combo-badge">COMBO ×0 🔥</div>
    </div>
    <div class="cutting-board" id="board">
      <div class="knife-icon" id="knife">🔪</div>
      <div class="chop-item" id="chop-item">${step.itemEmoji}</div>
      <div class="cut-line"></div>
      <div class="sliced-pile" id="sliced-pile"></div>
    </div>
    <div class="progress-track"><div class="progress-fill" id="chop-bar"></div></div>
  `;

  const board = $('board');
  const knife = $('knife');
  const item = $('chop-item');
  const pile = $('sliced-pile');
  const comboEl = $('combo-badge');

  board.addEventListener('pointerdown', (e) => {
    if (state.stepFinished) return;
    const now = performance.now();
    combo = now - lastChopTime <= 450 ? combo + 1 : 1;
    lastChopTime = now;

    count += 1;
    sfx.chop();

    knife.classList.add('chopping');
    board.classList.add('shake');
    item.style.transform = 'scale(1.14, 0.85)';
    setTimeout(() => {
      knife.classList.remove('chopping');
      board.classList.remove('shake');
      item.style.transform = 'scale(1)';
    }, 75);

    if (combo >= 2) {
      comboEl.textContent = `COMBO ×${combo} 🔥`;
      comboEl.classList.add('active');
    } else {
      comboEl.classList.remove('active');
    }

    const slice = document.createElement('span');
    slice.textContent = step.sliceEmoji || step.itemEmoji;
    pile.appendChild(slice);

    const pop = document.createElement('div');
    pop.className = 'floating-pop';
    pop.textContent = combo >= 3 ? `ฉับ! ×${combo}` : 'ฉับ!';
    const rect = board.getBoundingClientRect();
    pop.style.left = `${e.clientX - rect.left}px`;
    pop.style.top = `${e.clientY - rect.top - 10}px`;
    board.appendChild(pop);
    setTimeout(() => pop.remove(), 550);

    $('chop-count').textContent = count;
    $('chop-bar').style.width = `${(count / step.targetCount) * 100}%`;

    if (count >= step.targetCount) {
      const bonus = combo >= 4 ? 60 : 0;
      const grade = state.timeLeft >= 4 ? 'PERFECT!' : 'GOOD!';
      finishStep(true, 240 + bonus, grade, 'หั่นรัวเป็นเชฟกระทะเหล็กเลยลูก!');
    }
  });
}

// ===== มินิเกม 2: ตี/คนส่วนผสม =====
function setupMixGame(stage, step) {
  let progress = 0;
  let angle = 0;
  let lastX = null;
  let lastY = null;

  stage.innerHTML = `
    <div class="mix-bowl" id="mix-bowl">
      <div class="mix-contents" id="mix-contents">${step.itemEmoji} 🥄</div>
      <div class="whisk-hint">วนเป็นวงกลมหรือแตะรัวๆ!</div>
    </div>
    <div class="progress-track"><div class="progress-fill" id="mix-bar"></div></div>
    <div>ความเข้ากัน: <strong id="mix-pct">0%</strong></div>
  `;

  const bowl = $('mix-bowl');
  const contents = $('mix-contents');

  function addMix(amount) {
    if (state.stepFinished) return;
    progress = Math.min(100, progress + amount);
    angle += 28;
    contents.style.transform = `rotate(${angle}deg)`;
    $('mix-bar').style.width = `${progress}%`;
    $('mix-pct').textContent = `${Math.floor(progress)}%`;

    const tint = step.mixColor || '#ffd166';
    bowl.style.background = `radial-gradient(circle, ${tint} ${Math.floor(progress * 0.65)}%, #fff8e7 100%)`;

    if (Math.random() < 0.35) {
      const sp = document.createElement('div');
      sp.className = 'floating-pop';
      sp.textContent = Math.random() < 0.5 ? '✨' : '🫧';
      sp.style.left = `${40 + Math.random() * 140}px`;
      sp.style.top = `${40 + Math.random() * 120}px`;
      bowl.appendChild(sp);
      setTimeout(() => sp.remove(), 550);
    }

    if (Math.floor(progress) % 15 === 0) sfx.mix();
    if (progress >= 50 && progress < 56) {
      setMamaReaction('😊', 'สีสวยน่ากินขึ้นแล้ว! คนต่ออีกนิดลูก!');
    }

    if (progress >= 100) {
      const grade = state.timeLeft >= 4 ? 'PERFECT!' : 'GOOD!';
      finishStep(true, 260, grade, 'เนื้อเนียนสีสวยเข้ากันสุดยอดเลย!');
    }
  }

  bowl.addEventListener('pointermove', (e) => {
    if (lastX !== null && lastY !== null) {
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist > 4) addMix(Math.min(3.8, dist * 0.15));
    }
    lastX = e.clientX;
    lastY = e.clientY;
  });

  bowl.addEventListener('pointerdown', () => addMix(8));
}

// ===== มินิเกม 3: ผัดและพลิกกระทะ =====
function setupFlipGame(stage, step) {
  let flipsDone = 0;
  let ringSize = 115;
  let scoreAcc = 0;
  let heatTimer = 0;

  stage.innerHTML = `
    <div class="stove-area">
      <div class="pan-box">
        <div class="pan-smoke" id="pan-smoke">💨 ระวังไหม้!</div>
        <div class="pan-food" id="pan-food">${step.itemEmoji}</div>
        <div class="pan-base" id="pan-base"></div>
        <div class="pan-flame">🔥🔥🔥</div>
      </div>
      <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:center;">
        <div class="timing-ring-wrap">
          <div class="timing-target">จังหวะ!</div>
          <div class="timing-shrink" id="timing-ring"></div>
        </div>
        <button id="btn-flip" class="primary-btn">พลิกกระทะ! (${flipsDone}/${step.flipsNeeded})</button>
      </div>
    </div>
  `;

  const ring = $('timing-ring');
  const food = $('pan-food');
  const panBase = $('pan-base');
  const smoke = $('pan-smoke');
  const btnFlip = $('btn-flip');

  function animateRing() {
    if (state.stepFinished) return;
    ringSize -= 1.3;
    if (ringSize < 35) ringSize = 115;
    ring.style.width = `${ringSize}px`;
    ring.style.height = `${ringSize}px`;

    heatTimer += 1;
    if (heatTimer > 190) {
      smoke.classList.add('smoking');
      if (heatTimer === 195) setMamaReaction('😱', 'ควันขึ้นแล้วลูก รีบพลิกกระทะเร็ว!');
    } else {
      smoke.classList.remove('smoking');
    }

    state.animId = requestAnimationFrame(animateRing);
  }
  state.animId = requestAnimationFrame(animateRing);

  btnFlip.addEventListener('click', () => {
    if (state.stepFinished) return;
    const diff = Math.abs(ringSize - 66);
    heatTimer = 0;
    smoke.classList.remove('smoking');

    food.classList.add('tossed');
    panBase.classList.add('tilted');
    setTimeout(() => {
      food.classList.remove('tossed');
      panBase.classList.remove('tilted');
    }, 300);

    if (diff <= 14) {
      sfx.perfect();
      scoreAcc += 120;
      setMamaReaction('🤩', 'พลิกได้สวยมากลูก! เป๊ะสุดๆ!');
    } else if (diff <= 25) {
      sfx.good();
      scoreAcc += 85;
      setMamaReaction('😊', 'เยี่ยมเลยลูก อีกนิดเดียวนะ!');
    } else {
      sfx.oops();
      scoreAcc += 45;
      setMamaReaction('😅', 'จังหวะเพี้ยนไปนิด แต่ยังไหวอยู่!');
    }

    flipsDone += 1;
    btnFlip.textContent = `พลิกกระทะ! (${flipsDone}/${step.flipsNeeded})`;
    ringSize = 115;

    if (flipsDone >= step.flipsNeeded) {
      const grade = scoreAcc >= 300 ? 'PERFECT!' : 'GOOD!';
      finishStep(true, scoreAcc, grade, 'กลิ่นหอมฟุ้งไปทั้งร้านแล้ว!');
    }
  });
}

// ===== มินิเกม 4: คุมไฟเตาอบ =====
function setupFlameGame(stage, step) {
  let heat = 35;
  let cookProgress = 0;
  let boosting = false;

  stage.innerHTML = `
    <div class="oven-box">
      <div class="oven-preview" id="oven-preview">${step.itemEmoji}</div>
      <div class="heat-labels">
        <span>❄️ ไฟอ่อนไป</span>
        <span style="color:#167a70;">✅ กำลังอร่อย!</span>
        <span style="color:#d90429;">🔥 ร้อนเกิน!</span>
      </div>
      <div class="heat-gauge-track">
        <div class="heat-needle" id="heat-needle" style="left:35%;"></div>
      </div>
      <div class="progress-track"><div class="progress-fill" id="cook-bar"></div></div>
      <div>ความสุกกรอบ: <strong id="cook-pct">0%</strong></div>
      <button id="btn-boost" class="primary-btn">🔥 เร่งไฟ! (กดค้าง/รัว)</button>
    </div>
  `;

  const needle = $('heat-needle');
  const preview = $('oven-preview');
  const btnBoost = $('btn-boost');

  const stopBoost = () => { boosting = false; };
  btnBoost.addEventListener('pointerdown', () => {
    boosting = true;
    heat = Math.min(100, heat + 6);
    sfx.sizzle();
  });
  window.addEventListener('pointerup', stopBoost);
  btnBoost.addEventListener('pointerleave', stopBoost);
  state.activeCleanup = () => window.removeEventListener('pointerup', stopBoost);

  function loopFlame() {
    if (state.stepFinished) return;
    heat = boosting ? Math.min(100, heat + 0.75) : Math.max(0, heat - 0.36);
    needle.style.left = `${heat}%`;

    if (heat >= 42 && heat <= 74) {
      cookProgress = Math.min(100, cookProgress + 0.38);
      preview.style.borderColor = '#2ec4b6';
    } else if (heat > 74) {
      cookProgress = Math.min(100, cookProgress + 0.12);
      preview.style.borderColor = '#ff2a5f';
    } else {
      preview.style.borderColor = '#90e0ef';
    }

    $('cook-bar').style.width = `${cookProgress}%`;
    $('cook-pct').textContent = `${Math.floor(cookProgress)}%`;

    if (cookProgress >= 100) {
      boosting = false;
      const grade = state.timeLeft >= 4 ? 'PERFECT!' : 'GOOD!';
      finishStep(true, 280, grade, 'อบกรอบหอมชีสเยิ้มกำลังดีเลยลูก!');
      return;
    }
    state.animId = requestAnimationFrame(loopFlame);
  }
  state.animId = requestAnimationFrame(loopFlame);
}

// ===== มินิเกม 5 (อัปเกรด!): ลากจัดจานอิสระวางตรงไหนก็ได้ตามใจชอบ =====
function setupPlateGame(stage, step) {
  let placedCount = 0;
  let activeGhost = null;
  let moveHandler = null;
  let upHandler = null;

  stage.innerHTML = `
    <div class="plate-circle" id="plate-circle">
      <div class="plate-main-dish">${step.mainEmoji}</div>
    </div>
    <div class="garnish-tray" id="garnish-tray"></div>
    <button id="btn-serve-dish" class="primary-btn serve-btn" disabled>🍽️ ลากของวางบนจานก่อนนะ (0/${step.garnishes.length})</button>
  `;

  const plate = $('plate-circle');
  const tray = $('garnish-tray');
  const btnServe = $('btn-serve-dish');

  function cleanupDrag() {
    if (activeGhost) {
      activeGhost.remove();
      activeGhost = null;
    }
    if (moveHandler) window.removeEventListener('pointermove', moveHandler);
    if (upHandler) window.removeEventListener('pointerup', upHandler);
    moveHandler = null;
    upHandler = null;
    plate.classList.remove('drag-over');
  }
  state.activeCleanup = cleanupDrag;

  function isPointInsidePlate(clientX, clientY) {
    const rect = plate.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(clientX - cx, clientY - cy);
    return {
      inside: dist <= rect.width / 2 - 10,
      relX: clientX - rect.left,
      relY: clientY - rect.top
    };
  }

  function updateServeButton() {
    btnServe.disabled = placedCount === 0;
    if (placedCount === 0) {
      btnServe.textContent = `🍽️ ลากของวางบนจานก่อนนะ (0/${step.garnishes.length})`;
    } else if (placedCount < step.garnishes.length) {
      btnServe.textContent = `🍽️ พร้อมเสิร์ฟแล้ว! (วางแล้ว ${placedCount}/${step.garnishes.length} ชิ้น)`;
    } else {
      btnServe.textContent = `✨ ครบทุกชิ้นแล้ว! กดเสิร์ฟเลย!`;
    }
  }

  function startDrag(icon, startX, startY, onDropInside) {
    if (state.stepFinished) return;
    cleanupDrag();

    activeGhost = document.createElement('div');
    activeGhost.className = 'drag-ghost';
    activeGhost.textContent = icon;
    activeGhost.style.left = `${startX}px`;
    activeGhost.style.top = `${startY}px`;
    document.body.appendChild(activeGhost);

    moveHandler = (e) => {
      if (!activeGhost) return;
      activeGhost.style.left = `${e.clientX}px`;
      activeGhost.style.top = `${e.clientY}px`;
      const hit = isPointInsidePlate(e.clientX, e.clientY);
      plate.classList.toggle('drag-over', hit.inside);
    };

    upHandler = (e) => {
      const hit = isPointInsidePlate(e.clientX, e.clientY);
      cleanupDrag();
      if (hit.inside) {
        onDropInside(hit.relX, hit.relY);
      }
    };

    window.addEventListener('pointermove', moveHandler);
    window.addEventListener('pointerup', upHandler);
  }

  function createPlatedItem(icon, x, y) {
    const itemEl = document.createElement('div');
    itemEl.className = 'plated-item';
    itemEl.textContent = icon;
    itemEl.style.left = `${x}px`;
    itemEl.style.top = `${y}px`;

    // ลากย้ายตำแหน่งบนจานใหม่ได้ตามใจชอบ!
    itemEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      itemEl.style.opacity = '0.3';
      startDrag(icon, e.clientX, e.clientY, (newX, newY) => {
        sfx.pop();
        itemEl.style.left = `${newX}px`;
        itemEl.style.top = `${newY}px`;
        itemEl.style.opacity = '1';
      });
      // ถ้าปล่อยนอกจานให้กลับมาทึบเหมือนเดิม
      const restore = () => {
        itemEl.style.opacity = '1';
        window.removeEventListener('pointerup', restore);
      };
      window.addEventListener('pointerup', restore);
    });

    plate.appendChild(itemEl);
  }

  step.garnishes.forEach((g) => {
    const chip = document.createElement('div');
    chip.className = 'garnish-chip';
    chip.innerHTML = `${g.icon} <span>${g.label}</span>`;

    chip.addEventListener('pointerdown', (e) => {
      if (chip.classList.contains('used') || state.stepFinished) return;
      e.preventDefault();
      startDrag(g.icon, e.clientX, e.clientY, (x, y) => {
        sfx.good();
        chip.classList.add('used');
        createPlatedItem(g.icon, x, y);
        placedCount += 1;
        updateServeButton();
        if (placedCount === step.garnishes.length) {
          setMamaReaction('😍', 'จัดจานสวยสุดๆ เลยลูก! ขยับแต่งอีกนิดหรือกดเสิร์ฟได้เลย!');
        }
      });
    });

    tray.appendChild(chip);
  });

  btnServe.addEventListener('click', () => {
    if (state.stepFinished || placedCount === 0) return;
    const score = 100 + placedCount * 40;
    const grade = placedCount >= step.garnishes.length ? 'PERFECT!' : 'GOOD!';
    finishStep(true, score, grade, 'จัดจานได้สวยสร้างสรรค์มากลูก!');
  });
}

// ===== หน้าสรุปผล =====
function showFinalResult() {
  clearRunningTimers();
  sfx.fanfare();
  showScreen('screen-result');

  const tipBox = $('result-tip-box');

  if (state.mode === 'customer') {
    const totalPlates = state.orderQueue.length;
    const avgScore = state.totalScore / totalPlates;
    const basePay = state.orderQueue.reduce((sum, r) => sum + r.price, 0);
    const tip = avgScore >= 1600 ? 120 : avgScore >= 1150 ? 70 : 30;
    const earned = basePay + tip;
    addShopCoins(earned);

    $('result-dish-emoji').textContent = state.customer.emoji;
    $('result-dish-name').textContent = `ส่งออเดอร์ของ ${state.customer.name} ครบ ${totalPlates} จาน!`;
    $('result-score').textContent = state.totalScore;
    tipBox.textContent = `💰 ค่าอาหาร ${basePay} + ทิป ${tip} = +${earned} เหรียญ!`;
    tipBox.classList.remove('hidden');

    if (avgScore >= 1600) {
      $('result-medal').textContent = '🥇';
      $('result-stars').textContent = '⭐⭐⭐⭐⭐';
      $('result-mama-comment').textContent = `"${state.customer.name}: อร่อยน้ำตาไหล! ให้ 5 ดาวเลยครับ!"`;
    } else if (avgScore >= 1150) {
      $('result-medal').textContent = '🥈';
      $('result-stars').textContent = '⭐⭐⭐⭐';
      $('result-mama-comment').textContent = `"${state.customer.name}: อร่อยมากเลย เดี๋ยวมาอุดหนุนใหม่นะ!"`;
    } else {
      $('result-medal').textContent = '🥉';
      $('result-stars').textContent = '⭐⭐⭐';
      $('result-mama-comment').textContent = `"${state.customer.name}: ขอบคุณสำหรับอาหารครับ!"`;
    }

    $('btn-play-again').textContent = '🛎️ รับลูกค้าคนถัดไป!';
    $('btn-choose-other').textContent = '🏠 กลับหน้าแรก';
  } else {
    const recipe = state.currentRecipe;
    saveBestScore(recipe.id, state.totalScore);
    tipBox.classList.add('hidden');

    $('result-dish-emoji').textContent = recipe.emoji;
    $('result-dish-name').textContent = recipe.name;
    $('result-score').textContent = state.totalScore;

    if (state.totalScore >= 1650) {
      $('result-medal').textContent = '🥇';
      $('result-stars').textContent = '⭐⭐⭐';
      $('result-mama-comment').textContent = 'สุดยอดเลยลูก! อร่อยจนแม่ต้องขอกินอีกจาน!';
    } else if (state.totalScore >= 1200) {
      $('result-medal').textContent = '🥈';
      $('result-stars').textContent = '⭐⭐';
      $('result-mama-comment').textContent = 'เก่งมากลูก อีกนิดเดียวก็ได้เหรียญทองแล้ว!';
    } else {
      $('result-medal').textContent = '🥉';
      $('result-stars').textContent = '⭐';
      $('result-mama-comment').textContent = 'พยายามดีมากลูก ลองทำอีกรอบให้ได้เหรียญทองนะ!';
    }

    $('btn-play-again').textContent = 'ทำเมนูนี้อีกครั้ง';
    $('btn-choose-other').textContent = 'เลือกเมนูอื่น';
  }

  const breakdown = $('result-step-breakdown');
  breakdown.innerHTML = '';
  state.stepResults.forEach((r) => {
    const row = document.createElement('div');
    row.className = 'breakdown-row';
    row.innerHTML = `<span>${r.title}</span><strong>${r.grade} (+${r.score})</strong>`;
    breakdown.appendChild(row);
  });
}

// ===== Event Listeners หลัก =====
$('shop-coins-home').textContent = getShopCoins();

$('btn-mode-customer').addEventListener('click', () => {
  sfx.init();
  sfx.good();
  state.mode = 'customer';
  generateCustomerOrder();
});

$('btn-mode-free').addEventListener('click', () => {
  sfx.init();
  sfx.good();
  state.mode = 'free';
  renderRecipeList();
  showScreen('screen-select');
});

$('btn-accept-order').addEventListener('click', startCustomerOrderPlay);
$('btn-cust-back').addEventListener('click', () => showScreen('screen-home'));
$('btn-home-back').addEventListener('click', () => showScreen('screen-home'));

$('btn-next-plate').addEventListener('click', () => {
  state.queueIndex += 1;
  startSingleRecipe(state.orderQueue[state.queueIndex], false);
});

$('btn-back-select').addEventListener('click', () => {
  clearRunningTimers();
  if (state.mode === 'customer') {
    showScreen('screen-home');
  } else {
    renderRecipeList();
    showScreen('screen-select');
  }
});

$('btn-play-again').addEventListener('click', () => {
  if (state.mode === 'customer') {
    generateCustomerOrder();
  } else {
    startSingleRecipe(state.currentRecipe, true);
  }
});

$('btn-choose-other').addEventListener('click', () => {
  if (state.mode === 'customer') {
    showScreen('screen-home');
  } else {
    renderRecipeList();
    showScreen('screen-select');
  }
});

$('btn-howto').addEventListener('click', () => $('modal-howto').classList.remove('hidden'));
$('btn-close-howto').addEventListener('click', () => $('modal-howto').classList.add('hidden'));

$('btn-sound').addEventListener('click', () => {
  sfx.muted = !sfx.muted;
  $('btn-sound').textContent = sfx.muted ? '🔇' : '🔊';
});