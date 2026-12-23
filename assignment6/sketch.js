// 시간 여행으로 교수님의 과거에 개입하여 미래를 바꾸자.
// 과거의 교수님
let pcLine = "학생들에게 for 반복문을 꼭 가르치고 싶은데..";
let lawLine = "그래도 법조인이 멋있으려나..";
let phoneLine = "삼성전자가 얼마나 더 성장하려나..";


// 미래의 교수님
let professorLine = "for로 묶으면 이렇게 코드가 경제적이게 됩니다.\n이건 퀴즈에 나오겠죠~";
let judgeLine = "피고인 징역 20년!";
let researcherLine = "회사는 성장하는데 내 주식은..";


// 모닥불 장면 해설 (클릭할 때마다 한 줄씩 나옴)
let story1 = "이곳은 스무 살의 교수님이 꿈꿨던 미래입니다..";
let story2 = "교수님께서 생각하셨던 이곳의 모습은 어떤 모습인가요?";
let story3 = "과제는 남겠지만 저는 지금의 교수님 모습이 제일 좋습니다..ㅎ";


// 0: 시작, 1: 시간 여행, 2: 과거, 3: 교수님, 4: 판사, 5: 연구원
// 6: 낯선 미래로 가는 시간 여행 (? 카드), 7: 모닥불 (교수님이 원했던 미래)
let scene = 0;
let travelStart = 0;
let showResult = false;   


// ? 카드
let mysteryStart = 0;     
let storyStep = 0;        // 모닥불 장면에서 보여주는 대사
let starX = [];           // 모닥불 장면 별 위치 
let starY = [];


// 미래 장면에 넣을 이미지
let iscImg;
let courtImg;
let samsungImg;


function preload() {
  iscImg = loadImage("assets/isc.png");
  courtImg = loadImage("assets/court.png");
  samsungImg = loadImage("assets/samsung.png");
}


function setup() {
  createCanvas(800, 600);
  for (let i = 0; i < 40; i++) {
    starX.push(random(0, 800));
    starY.push(random(0, 300));
  }
}


function draw() {
  if (scene == 0) {
    drawStart();
  } else if (scene == 1) {
    drawTravel();
  } else if (scene == 2) {
    drawPast();
  } else if (scene == 3) {
    drawClassroom();
  } else if (scene == 4) {
    drawCourt();
  } else if (scene == 5) {
    drawLab();
  } else if (scene == 6) {
    drawMysteryTravel();
  } else {
    drawCampfire();
  }
}


function mousePressed() {
  if (scene == 0) {
    scene = 1;
    travelStart = frameCount;
  } else if (scene == 2) {
    if (overCard(115)) {
      scene = 3;
    } else if (overCard(305)) {
      scene = 4;
    } else if (overCard(495)) {
      scene = 5;
    } else if (overCard(685)) {
      scene = 6;               // ? 카드
      mysteryStart = frameCount;
      storyStep = 0;
    }
    showResult = false;        
  } else if (scene == 7) {
    // 모닥불: 클릭할 때마다 해설이 한 줄씩, 다 나오면 201X년으로
    if (storyStep < 2) {
      storyStep = storyStep + 1;
    } else {
      scene = 2;
    }
  } else if (scene >= 3 && scene != 6) {
    if (showResult == false) {
      showResult = true;       // 첫 클릭: 텍스트 보여주기
    } else {
      scene = 2;               // 201X년으로
    }
  }
}


function keyPressed() {
  if (key == 'b' || key == 'B') {
    scene = 0;
  }
}


// 선택지 카드 mouseover
function overCard(cx) {
  if (mouseX > cx - 75 && mouseX < cx + 75 && mouseY > 450 && mouseY < 570) {
    return true;
  } else {
    return false;
  }
}


// ---------------- Scene 0 ----------------

function drawStart() {
  background(30, 35, 60);
  stroke(0);
  fill(50, 55, 85);
  rect(0, 430, 800, 170);

  drawTimeMachine(400, 300);
  drawMe(560, 300, false);

  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(20);
  text("과제가 너무 힘드네..", 400, 50);
  text("신입생 시절의 은진수 교수님을 만나서 미래를 바꿔야겠어.", 400, 85);
  textSize(15);
  text("클릭해서 201X년으로 떠나자!", 400, 540);
}


// ---------------- Scene 1 ----------------

function drawTravel() {
  let t = frameCount - travelStart;   // 출발하고 지난 프레임 수
  background(40, 40, 40);


  // 시간 고리
  noFill();
  strokeWeight(3);
  stroke(0);
  for (let i = 0; i < 12; i++) {
    let r = (t * 10 + i * 70) % 840;
    ellipse(400, 300, r, r);
  }
  strokeWeight(1);
  drawTimeMachine(400, 300);


  // 연도
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(40);
  if (t < 100) {
    text(int(map(t, 0, 100, 2026, 2016)) + "년", 400, 90);
  } else {
    text("201X년", 400, 90);
  }

  if (t > 150) {
    scene = 2;
  }
}


// ---------------- Scene 2 ----------------

function drawPast() {
  background(120, 180, 230);
  noStroke();


  // 해
  fill(255, 220, 80);
  ellipse(740, 60, 70, 70);


  // 잔디
  fill(100, 200, 100);
  rect(0, 340, 800, 260);


  // 캠퍼스 건물
  stroke(0);
  fill(200, 180, 150);
  rect(200, 140, 300, 200);
  fill(255);
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 3; j++) {
      rect(220 + i * 55, 160 + j * 55, 30, 30);
    }
  }


  // 벚나무
  noStroke();
  fill(120, 85, 65);
  rect(60, 160, 20, 190);
  fill(255, 190, 210);
  ellipse(70, 140, 170, 130);


  // 1번에 마우스를 올리면 나는 슬퍼짐
  drawTimeMachine(715, 270);
  drawMe(590, 285, overCard(115));


  // 선택지 위에 마우스가 있으면 신남, 아니면 시무룩
  let happy = overCard(115) || overCard(305) || overCard(495);
  drawFreshman(400, 285, happy);


  // 선택지 카드 3장
  drawCard(115, 1, "컴퓨터");
  drawCard(305, 2, "법전");
  drawCard(495, 3, "휴대폰");
  drawCard(685, 4, "???");


  // 신입생 교수님 말풍선
  if (overCard(115)) {
    drawTalk(pcLine, 220, 120, 360, 60, 370, 225);
  } else if (overCard(305)) {
    drawTalk(lawLine, 220, 120, 200, 60, 370, 225);
  } else if (overCard(495)) {
    drawTalk(phoneLine, 220, 120, 300, 60, 370, 225);
  } else if (overCard(685)) {
    drawTalk("이건 뭐지..?", 220, 120, 160, 60, 370, 225);
  } else {
    drawTalk("선택만 하면 나의 미래가 정해진다고..?", 220, 120, 310, 60, 370, 225);
  }


  // 내 말풍선
  if (overCard(685)) {
    drawTalk("나도 모르겠는데..", 610, 175, 260, 50, 590, 225);
  } else {
    drawTalk("세 가지 선택지에 따라 진로를 고를 수 있어.\n웬만하면 1번만 빼고 골라봐~", 610, 175, 340, 70, 590, 225);
  }

  
  // 해설
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(15);
  text("여기는 201X년 3월의 어느 날,\n신입생 은진수의 미래를 바꿔야 내일의 내가 산다.", 400, 35);
  text("선택지 중 하나를 골라 주세요", 400, 585);
}


function drawCard(cx, num, name) {
  // mouseover 시 카드변화
  let y = 460;
  if (overCard(cx)) {
    y = 450;
    fill(255, 245, 210);
  } else {
    fill(255);
  }
  if (num == 4) {
    fill(70, 50, 120);        
  }
  stroke(0);
  rect(cx - 75, y, 150, 110);


  // 카드 글씨
  noStroke();
  if (num == 4) {
    fill(255);
  } else {
    fill(0);
  }
  textAlign(CENTER, CENTER);
  textSize(10);
  text("선택지 " + num, cx, y + 10);
  textSize(15);
  text(name, cx, y + 95);


  // 카드 안 물건
  stroke(0);
  if (num == 1) {
    // 컴퓨터
    fill(230, 225, 205);
    rect(cx - 30, y + 25, 60, 40);
    fill(40, 60, 70);
    rect(cx - 25, y + 30, 50, 30);
    fill(230, 225, 205);
    rect(cx - 35, y + 70, 70, 10);
  } else if (num == 2) {
    // 법전
    fill(150, 40, 40);
    rect(cx - 25, y + 20, 50, 60);
    noStroke();
    fill(230, 190, 90);
    text("법전", cx, y + 50);
  } else if (num == 3) {
    // 휴대폰
    fill(40);
    rect(cx - 15, y + 20, 30, 60);
    fill(120, 180, 240);
    rect(cx - 10, y + 25, 20, 45);
  } else {
    // 물음표
    noStroke();
    fill(255);
    textSize(50);
    text("?", cx, y + 50);
  }
}


// 말풍선: 메시지, 풍선 가운데 (bx, by), 풍선 크기 (w, h), 꼬리 끝 (tx, ty)
function drawTalk(msg, bx, by, w, h, tx, ty) {
  stroke(0);
  fill(255);
  triangle(bx - 15, by + 10, bx + 15, by + 10, tx, ty);
  ellipse(bx, by, w, h);
  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(15);
  text(msg, bx, by);
}


// ---------------- 타임머신과 나 ----------------

function drawTimeMachine(x, y) {
  stroke(0);
  fill(120);
  rect(x - 50, y + 60, 10, 40);    // 다리
  rect(x + 40, y + 60, 10, 40);
  fill(200, 205, 215);
  ellipse(x, y, 150, 150);         // 몸체
  fill(120, 200, 240);
  ellipse(x, y - 10, 70, 70);      // 창문
  line(x, y - 75, x, y - 100);     // 안테나
  fill(255, 220, 80);
  ellipse(x, y - 105, 10, 10);     // 불빛
}


function drawMe(x, y, sad) {
  stroke(0);
  fill(60);
  rect(x - 20, y + 60, 15, 55);    // 다리
  rect(x + 5, y + 60, 15, 55);
  fill(240, 140, 90);
  rect(x - 30, y - 5, 60, 70);     // 몸
  fill(245, 210, 180);
  ellipse(x, y - 30, 50, 55);      // 얼굴
  fill(60, 40, 30);
  arc(x, y - 40, 55, 40, PI, TWO_PI);   // 머리
  fill(0);
  ellipse(x - 10, y - 30, 5, 5);   // 눈
  ellipse(x + 10, y - 30, 5, 5);


  // 입
  noFill();
  if (sad) {
    arc(x, y - 15, 15, 10, PI, TWO_PI);   // 슬픈 입
  } else {
    arc(x, y - 20, 15, 10, 0, PI);        // 웃는 입
  }
}


// ---------------- 신입생 교수님 ----------------

function drawFreshman(x, y, happy) {
  stroke(0);


  // 다리
  fill(80, 110, 160);
  rect(x - 35, y + 95, 30, 70);
  rect(x + 5, y + 95, 30, 70);


  // 몸
  fill(120, 160, 210);
  rect(x - 45, y + 15, 90, 80);
  rect(x - 65, y + 25, 20, 65);
  rect(x + 45, y + 25, 20, 65);
  fill(250);
  rect(x - 15, y + 15, 30, 80);


  // 얼굴과 머리
  fill(245, 210, 180);
  ellipse(x, y - 20, 70, 80);
  fill(30);
  arc(x, y - 40, 80, 60, PI, TWO_PI);


  // 안경
  noFill();
  ellipse(x - 15, y - 20, 25, 25);
  ellipse(x + 15, y - 20, 25, 25);

  drawFace(x, y, happy);
}


// 신남 / 시무룩 표정
function drawFace(x, y, happy) {
  stroke(0);
  if (happy) {
    fill(0);
    ellipse(x - 15, y - 20, 10, 10);       // 눈
    ellipse(x + 15, y - 20, 10, 10);
    line(x - 25, y - 40, x - 10, y - 45);  // 눈썹
    line(x + 10, y - 45, x + 25, y - 40);
    noFill();
    arc(x, y - 5, 20, 15, 0, PI);          // 웃는 입
  } else {
    fill(0);
    ellipse(x - 15, y - 20, 5, 5);
    ellipse(x + 15, y - 20, 5, 5);
    line(x - 25, y - 35, x - 10, y - 40);
    line(x + 10, y - 40, x + 25, y - 35);
    noFill();
    arc(x, y + 5, 20, 10, PI, TWO_PI);     // 시무룩한 입
  }
}


// ---------------- Scene 3, 4, 5 ----------------

// 미래 1: 정보문화기술입문 강의실
function drawClassroom() {
  background(215, 210, 200);
  noStroke();
  fill(165, 140, 115);
  rect(0, 400, 800, 200);          // 바닥


  // 스크린
  stroke(0);
  fill(0);
  rect(50, 70, 330, 200);
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(25);
  text("정보문화기술입문", 215, 150);
  textSize(15);
  text("for 반복문", 215, 190);

  drawProfessor(570, 230, color(35, 45, 80), true);


  // 옷
  noStroke();
  fill(230, 200, 120);
  ellipse(595, 270, 10, 10);
  rect(590, 275, 5, 10);


  // 교탁 + ISC 로고
  stroke(0);
  fill(130, 85, 50);
  rect(500, 330, 140, 110);
  fill(255);
  rect(515, 355, 110, 60);
  image(iscImg, 520, 360, 100, 50);


  // 수강생들 (책상 + 뒤통수)
  for (let i = 0; i < 7; i++) {
    fill(127);
    rect(20 + i * 110, 470, 95, 15);
    fill(10);
    ellipse(65 + i * 110, 455, 40, 40);
  }

  drawTalk(professorLine, 585, 100, 400, 80, 580, 185);


  // 클릭하면 결과 텍스트 등장
  if (showResult) {
    noStroke();
    fill(0);
    textSize(25);
    text("미래가 바뀌지 않았다.. 아직도 과제가 남았다ㅠ", 400, 540);
    textSize(15);
    text("클릭하면 201X년으로, b 키를 누르면 처음으로", 400, 580);
  } else {
    noStroke();
    fill(0);
    textSize(15);
    text("클릭해서 결과 보기", 400, 580);
  }

}


// 미래 2: 법정
function drawCourt() {
  background(110, 70, 45);


  // 법원 마크
  noStroke();
  fill(240, 225, 190);
  ellipse(170, 200, 230, 230);
  image(courtImg, 70, 100, 200, 200);


  // 의자 등받이
  fill(120, 30, 40);
  rect(335, 150, 130, 230);

  drawProfessor(400, 240, color(20), true);


  // 넥타이
  stroke(0);
  fill(255);
  triangle(385, 260, 415, 260, 400, 285);


  // 법대
  fill(90, 55, 30);
  rect(130, 370, 540, 140);


  // 명패
  fill(240, 225, 190);
  rect(330, 400, 140, 35);
  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(15);
  text("재판장 은진수", 400, 415);

  drawTalk(judgeLine, 580, 130, 220, 60, 440, 195);


  // 클릭하면 결과 텍스트 등장
  if (showResult) {
    noStroke();
    fill(255);
    textSize(25);
    text("바뀐 미래, 판사가 되신 교수님은 대한민국의 정의를 지켰다. 야호~~", 400, 545);
    textSize(15);
    text("클릭하면 201X년으로, b 키를 누르면 처음으로", 400, 580);
  } else {
    noStroke();
    fill(255);
    textSize(15);
    text("클릭해서 결과 보기", 400, 580);
  }

}


// 미래 3: 삼성전자 연구실
function drawLab() {
  background(225, 235, 245);


  // 삼성 로고
  image(samsungImg, 40, 40, 300, 80);


  // 선반 위 휴대폰
  stroke(0);
  fill(180);
  rect(40, 210, 300, 10);
  for (let i = 0; i < 5; i++) {
    fill(40);
    rect(60 + i * 55, 140, 35, 60);
    fill(120, 180, 240);
    rect(65 + i * 55, 145, 25, 45);
  }


  // 실험대
  fill(200, 205, 210);
  rect(0, 400, 800, 110);

  drawProfessor(450, 240, color(255), true);


  // 넥타이
  stroke(0);
  fill(150, 190, 230);
  triangle(435, 260, 465, 260, 450, 290);


  // 명찰
  fill(255);
  rect(465, 295, 35, 25);
  fill(40, 90, 180);
  rect(465, 295, 35, 5);
  noStroke();
  fill(0);
  textSize(10);
  text("은진수", 483, 310);

  drawTalk(researcherLine, 625, 130, 270, 60, 490, 195);


  // 클릭하면 결과 텍스트 등장
  if (showResult) {
    noStroke();
    fill(0);
    textSize(20);
    text("바뀐 미래, 교수님은 반도체시장의 호황을 이끌어가는 연구원이 되셨다. 오예~~", 400, 545);
    textSize(15);
    text("클릭하면 201X년으로, b 키를 누르면 처음으로", 400, 580);
  } else {
    noStroke();
    fill(0);
    textSize(15);
    text("클릭해서 결과 보기", 400, 580);
  }

}


function drawProfessor(x, y, clothes, happy) {
  stroke(0);

  // 몸과 팔
  fill(clothes);
  rect(x - 55, y + 20, 110, 150);
  rect(x - 75, y + 30, 20, 90);
  rect(x + 55, y + 30, 20, 90);

  // 손
  fill(240, 205, 175);
  ellipse(x - 65, y + 125, 20, 20);
  ellipse(x + 65, y + 125, 20, 20);

  // 얼굴과 머리
  ellipse(x, y - 20, 80, 95);
  fill(45);
  arc(x, y - 40, 85, 65, PI, TWO_PI);

  // 안경
  noFill();
  ellipse(x - 15, y - 20, 25, 20);
  ellipse(x + 15, y - 20, 25, 20);

  drawFace(x, y, happy);
}


// ---------------- Scene 6, 7 (? 카드) ----------------

// 낯선 미래로 가는 시간 여행
function drawMysteryTravel() {
  let t = frameCount - mysteryStart;
  background(20, 20, 30);


  // 시간 고리
  noFill();
  strokeWeight(3);
  stroke(0);
  for (let i = 0; i < 12; i++) {
    let r = (t * 10 + i * 70) % 840;
    ellipse(400, 300, r, r);
  }
  strokeWeight(1);
  drawTimeMachine(400, 300);

  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(30);
  text("20XX년?", 400, 70);
  textSize(15);
  text("어딘가 낯선 미래로 가는 중..", 400, 110);

  if (t > 150) {
    scene = 7;
  }
}


// 교수님이 원했던 미래
function drawCampfire() {
  background(15, 15, 30);
  noStroke();

  
  // 별
  fill(255);
  for (let i = 0; i < 40; i++) {
    ellipse(starX[i], starY[i], 3, 3);
  }

  // 달
  fill(240, 235, 210);
  ellipse(680, 90, 60, 60);
  fill(15, 15, 30);
  ellipse(695, 80, 50, 50);


  // 땅
  fill(30, 30, 40);
  rect(0, 420, 800, 180);


  // 모닥불
  let glow = random(240, 260);
  for (let i = 5; i > 0; i--) {
    fill(255, 150, 50, 15);
    ellipse(400, 420, glow + i * 60, glow * 0.6 + i * 30);
  }


  // 장작
  fill(90, 60, 40);
  quad(340, 450, 350, 435, 460, 460, 450, 475);
  quad(340, 460, 450, 435, 460, 450, 350, 475);


  // 불꽃
  fill(240, 90, 40);
  triangle(360, 450, 440, 450, 400, 450 - random(90, 110));
  fill(255, 160, 50);
  triangle(370, 450, 430, 450, 400, 450 - random(60, 80));
  fill(255, 230, 120);
  triangle(385, 450, 415, 450, 400, 450 - random(30, 45));


  // 해설 (클릭할 때마다 한 줄씩)
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(20);
  text(story1, 400, 130);
  if (storyStep >= 1) {
    text(story2, 400, 180);
  }
  if (storyStep >= 2) {
    text(story3, 400, 230);
  }


  // 안내
  textSize(15);
  if (storyStep < 2) {
    text("클릭해서 계속", 400, 570);
  } else {
    text("클릭하면 201X년으로, b 키를 누르면 처음으로", 400, 570);
  }
}