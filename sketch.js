// nothing gold can stay
// ======================================
let i1, i2, i3; // green
let i4, i5, i6; // gold
let i7, i8, i9; // hold
let i10, i11, i12; // early
let i13, i14, i15; // subsides
let i16, i17, i18; // grief
let i19, i20, i21; // stay

let selectedImages = {
  green: null,
  gold: null,
  hold: null,
  early: null,
  subsides: null,
  grief: null,
  stay: null
};

let previewImages = {
  green: null,
  gold: null,
  hold: null,
  early: null,
  subsides: null,
  grief: null,
  stay: null
};

// ---------- 字体 ----------
let poemFont;

function preload() {
  poemFont = loadFont("gabriele-d.ttf");

  // green
  i1 = loadImage("i1.png");
  i2 = loadImage("i2.png");
  i3 = loadImage("i3.png");
  
  // gold
  i4 = loadImage("i4.png");
  i5 = loadImage("i5.png");
  i6 = loadImage("i6.png");
  
  // hold
  i7 = loadImage("i7.png");
  i8 = loadImage("i8.png");
  i9 = loadImage("i9.png");
  
  // early
  i10 = loadImage("i10.png");
  i11 = loadImage("i11.png");
  i12 = loadImage("i12.png");
  
  // subsides
  i13 = loadImage("i13.png");
  i14 = loadImage("i14.png");
  i15 = loadImage("i15.png");
  
  // grief
  i16 = loadImage("i16.png");
  i17 = loadImage("i17.png");
  i18 = loadImage("i18.png");
  
  // stay
  i19 = loadImage("i19.png");
  i20 = loadImage("i20.png");
  i21 = loadImage("i21.png");
  
}

// ---------- 诗歌 ----------
let poem = [
  "Nature’s first green is gold,",
  "Her hardest hue to hold.",
  "",
  "Her early leaf’s a flower;",
  "But only so an hour.",
  "",
  "Then leaf subsides to leaf.",
  "So Eden sank to grief,",
  "",
  "So dawn goes down to day.",
  "Nothing g0ld can stay.",
];

// ---------- 多义联想 ----------
let meanings = {
  "green": ["purity", "beginning", "freshness"],
  "gold": ["sunlight", "treasure", "power"],
  "hold": ["preserve", "grasp", "control"],
  "early": ["young", "tender", "first"],
  "subsides": ["fades", "returns", "collapses"],
  "grief": ["sorrow", "fall", "darkness"],
  "stay": ["remain", "survive", "resist"]
};

// ---------- 状态 ----------
let fragments = [];
let wordStates = {};
let chosenMeanings = {};   // 👈 新增：记录被选中的含义

let jitterAmount = 0.7;
let jitterTime = 0;

let fallenLines = [];

let readyToRestart = false;
let restarting = false;

// ---------- 基础 ----------
function setup() {
  createCanvas(800, 600);
  textSize(15);
  noStroke();
}

function draw() {
  function checkIfReadyToRestart() {
  let allCollapsed = true;

  for (let key in meanings) {
    if (!wordStates[key] || wordStates[key].stage < 2) {
      allCollapsed = false;
      break;
    }
  }

  readyToRestart = allCollapsed;
}

  previewImages.green = null;
  previewImages.gold = null;
  previewImages.hold = null;
  previewImages.early = null;
  previewImages.subsides = null;
  previewImages.grief = null;
  previewImages.stay = null;
  
  background(245, 255, 245);

  jitterTime += 0.3;

  drawPoem();
  drawFragments();
  drawImageZone();
  
  checkIfReadyToRestart();

}

// ======================
// 诗歌绘制（词级抖动）
// ======================
function drawPoem() {
  push();
  textFont(poemFont);
  fill(30);
  textAlign(LEFT, CENTER);

  let lineHeight = 30;
  let startY = height / 2 - (poem.length * lineHeight) / 2;

  for (let i = 0; i < poem.length; i++) {
    let y = startY + i * lineHeight;
    let pomeline = poem[i];

    let leftAreaWidth = 400;
    let totalWidth = textWidth(line);
    let x = leftAreaWidth / 2 - totalWidth / 2;

    let words = pomeline.split(" ");

    for (let w of words) {
      let clean = w.toLowerCase().replace(/[^a-z]/g, "");

      // 👇 如果这个词已经被选择，就用替换词
      let displayWord = w;

      if (chosenMeanings[clean]) {
  displayWord = chosenMeanings[clean];
}

// 👇 用 displayWord 计算宽度
let wWidth = textWidth(displayWord + " ");

      let jitterX = 0;
      let jitterY = 0;

    // —— 颜色逻辑：只要“还没被确认”，就是红色
if (
  meanings[clean] &&
  (!wordStates[clean] || wordStates[clean].stage < 2)
) {
  fill(170, 170, 170);   // 未确认意义：红色
} else {
  fill(30);            // 已确认意义：黑色
}

text(displayWord, x, y);
      
      if (
  meanings[clean] &&
  (!wordStates[clean] || wordStates[clean].stage < 2)
) {
  stroke(150);
  strokeWeight(1);

  let underlineY = y + 10; // 控制横线位置

  line(
    x,
    underlineY,
    x + textWidth(w),
    underlineY
  );

  noStroke();
}

      checkHover(w, x + wWidth / 2, y);

      x += wWidth;
    }
  }

  pop();
}

// ======================
// hover 检测（阶段控制）
// ======================
function checkHover(word, centerX, y) {
  let clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!meanings[clean]) return;

  if (!wordStates[clean]) {
    wordStates[clean] = { stage: 0, hovering: false };
  }

  let isHovering =
    mouseX > centerX - 20 &&
    mouseX < centerX + 20 &&
    mouseY > y - 15 &&
    mouseY < y + 15;

  if (isHovering && !wordStates[clean].hovering) {
    if (wordStates[clean].stage === 0) {
      wordStates[clean].stage = 1;
      spawnSemanticCluster(clean, centerX, y);
    } if (isHovering && !wordStates[clean].hovering) {
  if (wordStates[clean].stage === 0) {
    wordStates[clean].stage = 1;
    spawnSemanticCluster(clean, centerX, y);
  }
}

  }

  wordStates[clean].hovering = isHovering;
}

// ======================
// 生成意义碎片（自由漂浮）
// ======================
function spawnSemanticCluster(word, x, y) {
  for (let m of meanings[word]) {
    fragments.push({
      word,
      meaning: m,
      originX: x,
      originY: y,
      x: x + random(-120, 120),
      y: y + random(-120, 120),
      vx: random(-0.1, 0.1),
      vy: random(-0.1, 0.1),
      breaking: false
    });
  }
}

// ======================
// 意义坍缩（断裂）
// ======================
function collapseMeaning(word) {
  let chosen = meanings[word][0];

  for (let f of fragments) {
    if (f.word === word) {

      // —— 生成一根“软绳”（由多个点组成）
      let ropePoints = [];
      let segments = 8; // 越多越软（6–10 都很好）

      for (let i = 0; i <= segments; i++) {
        let t = i / segments;
        ropePoints.push({
          x: lerp(f.originX, f.x, t),
          y: lerp(f.originY, f.y, t)
        });
      }

      fallenLines.push({
        points: ropePoints,
        vx: random(-1, 1),
        vy: random(-2, -4)
      });

      // —— 联想词进入坠落状态
      f.breaking = true;
      f.vx *= 0.2;
      f.vy = random(0, 1);
    }
  }
}

// ======================
// 绘制联想词 + 悬挂线 + 正确坠落
// ======================
function drawFragments() {
  strokeWeight(0.5);
  stroke(255, 0, 0);

  // —— 画还活着的“悬挂线”
  for (let f of fragments) {
    if (!f.breaking) {
      drawHangingLine(
        f.originX,
        f.originY,
        f.x,
        f.y
      );
    }
  }

  // —— 画掉落中的线段
 for (let l of fallenLines) {
  noFill();
  beginShape();
  for (let p of l.points) {
    vertex(p.x, p.y);
  }
  endShape();
}

  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(15);

  // —— 联想词
  for (let f of fragments) {
    
  // 👇 先做 hover 检测
  let d = dist(mouseX, mouseY, f.x, f.y);

  if (d < 40 && !f.breaking) {

    if (!f.breaking) {

  if (f.word === "green") {

    if (f.meaning === "purity") previewImages.green = i1;
    if (f.meaning === "beginning") previewImages.green = i2;
    if (f.meaning === "freshness") previewImages.green = i3;
  }

  if (f.word === "gold") {

    if (f.meaning === "sunlight") previewImages.gold = i4;
    if (f.meaning === "treasure") previewImages.gold = i5;
    if (f.meaning === "power") previewImages.gold = i6;
  }
      
  if (f.word === "hold") {

    if (f.meaning === "preserve") previewImages.hold = i7;
    if (f.meaning === "grasp") previewImages.hold = i8;
    if (f.meaning === "control") previewImages.hold = i9;
  }
      
    if (f.word === "early") {

    if (f.meaning === "young") previewImages.early = i10;
    if (f.meaning === "tender") previewImages.early = i11;
    if (f.meaning === "first") previewImages.early = i12;
  }  

    if (f.word === "subsides") {

    if (f.meaning === "fades") previewImages.subsides = i13;
    if (f.meaning === "returns") previewImages.subsides = i14;
    if (f.meaning === "collapses") previewImages.subsides = i15;
  }
      
    if (f.word === "grief") {

    if (f.meaning === "sorrow") previewImages.grief = i16;
    if (f.meaning === "fall") previewImages.grief = i17;
    if (f.meaning === "darkness") previewImages.grief = i18;
  }
      
    if (f.word === "stay") {

    if (f.meaning === "remain") previewImages.stay = i19;
    if (f.meaning === "survive") previewImages.stay = i20;
    if (f.meaning === "resist") previewImages.stay = i21;
  }
}

  }

    text(f.meaning, f.x, f.y);

    if (f.breaking) {
  f.vx *= 0.95;
  f.vy += 0.6;
  f.x += f.vx;
  f.y += f.vy;
} else {

  // —— 轻微随机漂浮
  f.vx += random(-0.0001, 0.0001);
  f.vy += random(-0.0001, 0.0001);

  // —— 限制最大速度（避免失控）
  f.vx = constrain(f.vx, -0.6, 0.6);
  f.vy = constrain(f.vy, -0.6, 0.6);

  // —— 加入回拉力（像橡皮筋）
  let dx = f.originX - f.x;
  let dy = f.originY - f.y;

  f.vx += dx * 0.001;
  f.vy += dy * 0.001;

  // —— 同组之间的轻微排斥
for (let other of fragments) {
  if (other !== f && other.word === f.word && !other.breaking) {

    let dx = f.x - other.x;
    let dy = f.y - other.y;
    let d = sqrt(dx * dx + dy * dy);

    let minDist = 60;   // 👈 改这里控制间距

    if (d < minDist && d > 0) {

      let overlap = (minDist - d) / 2;

      let nx = dx / d;
      let ny = dy / d;

      // 直接推开两边
      f.x += nx * overlap;
      f.y += ny * overlap;

      other.x -= nx * overlap;
      other.y -= ny * overlap;
    }
  }
}

  // —— 更新位置
  f.x += f.vx;
  f.y += f.vy;
}

  }

  // —— 更新掉落线段的位置
  for (let l of fallenLines) {
  // 整根绳子下落
  l.vy += 0.6;

  for (let i = 0; i < l.points.length; i++) {
    let p = l.points[i];

    // 重力
    p.y += l.vy;
    p.x += l.vx;

    // 轻微横向扰动（像布料）
    p.x += random(-2, 2);

    // 调节柔软度 后面的点跟随前面的点
    if (i > 0) {
      let prev = l.points[i - 1];
      p.x = lerp(p.x, prev.x, 0.005);
      p.y = lerp(p.y, prev.y, 0.005);
    }
  }
}

  // —— 清理出画布的内容
  fragments = fragments.filter(
    f => !f.breaking || f.y < height + 50
  );

  fallenLines = fallenLines.filter(l => {
  return l.points.every(p => p.y < height + 60);
});
}

// ======================
// 画“轻绳子”的曲线（只影响视觉）
// ======================
function drawHangingLine(x1, y1, x2, y2) {
  let mx = (x1 + x2) / 2;
  let my = (y1 + y2) / 2;

  let d = dist(x1, y1, x2, y2);

  // 下垂量：非常轻
  let sag = constrain(d * 0.12, 8, 50);

  noFill();
  beginShape();
  vertex(x1, y1);
  quadraticVertex(mx, my + sag, x2, y2);
  endShape();
}

function mousePressed() {

  // 1️⃣ 先检查有没有点击到 meaning
  for (let f of fragments) {

    if (!f.breaking) {

      let d = dist(mouseX, mouseY, f.x, f.y);

      if (d < 40) {

        collapseByMeaning(f.word, f.meaning);
        return; // 点击了 meaning 就停止
      }
    }
  }

  // 2️⃣ 如果没有点到 meaning，再检查是否可以 restart
  if (readyToRestart && !restarting) {
    startRestartSequence();
  }
}


function startRestartSequence() {
  restarting = true;

  // —— 所有联想词进入坠落状态
  for (let f of fragments) {
    f.breaking = true;
    f.vx = random(-1, 1);
    f.vy = random(0, 1);
  }

  // —— 所有还“活着的线”也转为软绳坠落
  for (let f of fragments) {
    if (!f.breaking) {
      let ropePoints = [];
      let segments = 8;

      for (let i = 0; i <= segments; i++) {
        let t = i / segments;
        ropePoints.push({
          x: lerp(f.originX, f.x, t),
          y: lerp(f.originY, f.y, t)
        });
      }

      fallenLines.push({
        points: ropePoints,
        vx: random(-1, 1),
        vy: random(-2, -4)
      });
    }
  }

  // —— 延迟真正 reset（给“掉落”时间）
  setTimeout(resetSketch, 1200);
}

function resetSketch() {
  fragments = [];
  fallenLines = [];
  wordStates = {};
  chosenMeanings = {};   // 👈 重置时清空替换记录
  
    // 👇 清空图像碎片
  imageFragments = [];

  // 👇 清空所有已选图像
  selectedImages = {
    green: null,
    gold: null,
    hold: null,
    early: null,
    subsides: null,
    grief: null,
    stay: null
  };

  jitterTime = 0;

  readyToRestart = false;
  restarting = false;
}

function collapseByMeaning(word, chosenMeaning) {
  
  if (wordStates[word]) {
  wordStates[word].stage = 2;
}
  chosenMeanings[word] = chosenMeaning;   // 👈 记录被选中的含义
  
  for (let f of fragments) {

    if (f.word === word) {

      // 生成软绳
      let ropePoints = [];
      let segments = 8;

      for (let i = 0; i <= segments; i++) {
        let t = i / segments;
        ropePoints.push({
          x: lerp(f.originX, f.x, t),
          y: lerp(f.originY, f.y, t)
        });
      }

      fallenLines.push({
        points: ropePoints,
        vx: random(-1, 1),
        vy: random(-2, -4)
      });

      f.breaking = true;
      f.vx *= 0.2;
      f.vy = random(0, 1);
    }
  }

  if (wordStates[word]) {
    wordStates[word].stage = 2;
  }
  
   // 绑定图像
if (word === "green") {

  if (chosenMeaning === "purity") selectedImages.green = i1;
  if (chosenMeaning === "beginning") selectedImages.green = i2;
  if (chosenMeaning === "freshness") selectedImages.green = i3;
}

if (word === "gold") {

  if (chosenMeaning === "sunlight") selectedImages.gold = i4;
  if (chosenMeaning === "treasure") selectedImages.gold = i5;
  if (chosenMeaning === "power") selectedImages.gold = i6;
}
  
  if (word === "hold") {

  if (chosenMeaning === "preserve") selectedImages.hold = i7;
  if (chosenMeaning === "grasp") selectedImages.hold = i8;
  if (chosenMeaning === "control") selectedImages.hold = i9;
}
  
  if (word === "early") {

  if (chosenMeaning === "young") selectedImages.early = i10;
  if (chosenMeaning === "tender") selectedImages.early = i11;
  if (chosenMeaning === "first") selectedImages.early = i12;
}
  
  if (word === "subsides") {

  if (chosenMeaning === "fades") selectedImages.subsides = i13;
  if (chosenMeaning === "returns") selectedImages.subsides = i14;
  if (chosenMeaning === "collapses") selectedImages.subsides = i15;
}
  
  if (word === "grief") {

  if (chosenMeaning === "sorrow") selectedImages.grief = i16;
  if (chosenMeaning === "fall") selectedImages.grief = i17;
  if (chosenMeaning === "darkness") selectedImages.grief = i18;
}
  
    if (word === "stay") {

  if (chosenMeaning === "remain") selectedImages.stay = i19;
  if (chosenMeaning === "survive") selectedImages.stay = i20;
  if (chosenMeaning === "resist") selectedImages.stay = i21;
}
}

function drawImageZone() {     // 右侧结构

  push();

  let offsetX = 400;  // 👈 整体右移
  let offsetY = 0;

  stroke(180);
  noFill();

  // ①
  rect(offsetX + 0, offsetY + 0, 200, 100);

  // ②
  rect(offsetX + 0, offsetY + 100, 200, 300);

  // ③
  rect(offsetX + 200, offsetY + 0, 200, 400);

  // ④
  rect(offsetX + 0, offsetY + 400, 400, 67);

  // ⑤
  rect(offsetX + 0, offsetY + 467, 133, 133);

  // ⑥
  rect(offsetX + 133, offsetY + 467, 133, 133);

  // ⑦
  rect(offsetX + 266, offsetY + 467, 134, 133);

  // 区域① green
if (previewImages.green) {
  image(previewImages.green, offsetX, offsetY, 200, 100);
} 
else if (selectedImages.green) {
  image(selectedImages.green, offsetX, offsetY, 200, 100);
}

// 区域② gold
if (previewImages.gold) {
  image(previewImages.gold, offsetX, offsetY + 100, 200, 300);
} 
else if (selectedImages.gold) {
  image(selectedImages.gold, offsetX, offsetY + 100, 200, 300);
}

  // 区域3 hold
if (previewImages.hold) {
  image(previewImages.hold, offsetX + 200, offsetY + 0, 200, 400);
} 
else if (selectedImages.hold) {
  image(selectedImages.hold, offsetX + 200, offsetY + 0, 200, 400);
}

   // 区域4 early
if (previewImages.early) {
  image(previewImages.early, offsetX, offsetY + 400, 400, 67);
} 
else if (selectedImages.early) {
  image(selectedImages.early, offsetX, offsetY + 400, 400, 67);
}
  
   // 区域5 subsides
if (previewImages.subsides) {
  image(previewImages.subsides, offsetX, offsetY + 467, 133, 133);
} 
else if (selectedImages.subsides) {
  image(selectedImages.subsides, offsetX, offsetY + 467, 133, 133);
}
  
    // 区域6 grief
if (previewImages.grief) {
  image(previewImages.grief, offsetX + 133, offsetY + 467, 133, 133);
} 
else if (selectedImages.grief) {
  image(selectedImages.grief, offsetX + 133, offsetY + 467, 133, 133);
}
  
    // 区域7 stay
if (previewImages.stay) {
  image(previewImages.stay, offsetX + 266, offsetY + 467, 134, 133);
} 
else if (selectedImages.stay) {
  image(selectedImages.stay, offsetX + 266, offsetY + 467, 134, 133);
}
  
  pop();
}
