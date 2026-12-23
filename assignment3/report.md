# Assignment 3 - 연금술 실험실

[▶ 작품 실행하기](./) &nbsp;|&nbsp; [코드 보기](https://github.com/mstone30-dev/iict-archive/tree/main/assignment3)

## 과제 설명

연금술이라는 소재를 활용해 실험실에서 금을 만드는 과정을 표현했다.

가스레인지 정면 부분에 버튼 기능을 넣어, 그 부분에 마우스를 올리면 가스레인지에 불이 켜지는 것처럼 표현했다. `mousePressed()` 이벤트 핸들러를 활용해 마우스를 클릭하면 변화가 일어나도록 설계했다.

![마우스를 버튼 외부에 둘 때 (normal)](screenshot1.png)
![마우스를 버튼에 올렸을 때 (mouseover)](screenshot_hover.png)

마우스를 클릭할 때마다 5%의 확률로 금덩이가 나타나도록 설정했고, `keyPressed()` 이벤트 핸들러를 활용해 아무 키나 누르면 처음 실행 상태로 돌아갈 수 있게 했다.

![버튼을 클릭한 후 변화 1 (돌)](screenshot2.png)
![버튼을 클릭한 후 변화 2 (금)](screenshot_gold.png)

## 조작

| 입력 | 동작 |
|---|---|
| 버튼에 마우스 올리기 | 가스레인지에 불이 켜짐 |
| 버튼 클릭 | 5% 확률로 금, 나머지는 돌 |
| 아무 키 | 처음 상태로 되돌림 |
