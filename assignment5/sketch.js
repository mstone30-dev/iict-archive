let data;
let seasons;
let maxCount = 0;
let logos = [];
let teams = ["samsung", "kia", "lotte", "lg", "doosan",
             "hanwha", "ssg", "kiwoom", "nc", "kt"];

// 연도별 한국시리즈 우승팀
let champions = ["doosan", "kia", "ssg", "doosan", "nc",
                 "kt", "ssg", "lg", "kia", "lg"];

// 0이면 2016년, 9면 2025년
let yearIndex = 9;

let showCrown = false;
let teamColors;

// 지금 화면에 그려지고 있는 막대 높이
let barHeights = [];


function preload() {
  data = loadJSON("data/kboCrowd.json");
  for (let i = 0; i < teams.length; i++) {
    logos[i] = loadImage("images/" + teams[i] + ".png");
  }
}


function setup() {
  createCanvas(800, 800);
  seasons = data.seasons;

  teamColors = [
    color(10, 75, 160),   // 삼성
    color(235, 0, 40),    // KIA
    color(5, 30, 65),     // 롯데
    color(195, 5, 80),    // LG
    color(20, 20, 50),    // 두산
    color(255, 80, 0),    // 한화
    color(205, 15, 45),   // SSG
    color(130, 0, 35),    // 키움
    color(50, 80, 135),   // NC
    color(0, 0, 0)        // KT
  ];

  for (let season of seasons) {
    let values = [season.samsung, season.kia, season.lotte, season.lg, season.doosan,
                  season.hanwha, season.ssg, season.kiwoom, season.nc, season.kt];
    for (let count of values) {
      if (count > maxCount) {
        maxCount = count;
      }
    }
  }

  // 처음에는 모든 막대 높이를 0으로
  for (let i = 0; i < teams.length; i++) {
    barHeights[i] = 0;
  }
}


function draw() {
  background(255);

  let season = seasons[yearIndex];
  let values = [season.samsung, season.kia, season.lotte, season.lg, season.doosan,
                season.hanwha, season.ssg, season.kiwoom, season.nc, season.kt];

  // 제목
  fill(0);
  textAlign(CENTER);
  textSize(35);
  text(season.year + "년 KBO 구단별 관중", width / 2, 60);


  let w = (width - 80) / values.length;
  for (let i = 0; i < values.length; i++) {
    let x = 40 + i * w;
    let y = 670;
    let count = values[i];


    // 목표 높이: 올해 관중 수에 맞는 높이
    let target = map(count, 0, maxCount, 0, 500);


    // 등속 이동
    let speed = 10;
    if (barHeights[i] < target) {
      barHeights[i] = barHeights[i] + speed;
      if (barHeights[i] > target) {
        barHeights[i] = target;
      }
    } else if (barHeights[i] > target) {
      barHeights[i] = barHeights[i] - speed;
      if (barHeights[i] < target) {
        barHeights[i] = target;
      }
    }
    let h = barHeights[i];


    // 막대 (구단 고유색)
    noStroke();
    fill(teamColors[i]);
    rect(x + 11, y, w - 20, h * -1);


    // 로고
    image(logos[i], x + 6, y + 10, 60, 60);


    // 수치
    fill(0);
    textSize(15);
    text(count, x + w / 2, y - h - 10);


    // W 키가 켜져 있을 때: 우승팀은 왕관, 나머지는 흐리게
    if (showCrown) {
      if (teams[i] === champions[yearIndex]) {
        textSize(50);
        text("👑", x + w / 2, y - h - 30);
      } else {
        noStroke();
        fill(255, 255, 255, 180);
        rect(x, y - h - 30, w, h + 105);
      }
    }
  }


  // 조작 안내
  fill(127);
  textSize(15);
  text("L, R키로 연도 이동", width / 2, 765);
  text("W키로 한국시리즈 우승팀 확인 가능", width / 2, 787);
}


function keyPressed() {
  if ((key === "r" || key === "R") && yearIndex < seasons.length - 1) {
    yearIndex = yearIndex + 1;
  }
  if ((key === "l" || key === "L") && yearIndex > 0) {
    yearIndex = yearIndex - 1;
  }
  if (key === "w" || key === "W") {
    if (showCrown) {
      showCrown = false;
    } else {
      showCrown = true;
    }
  }
}