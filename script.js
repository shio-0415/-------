"use strict";

const tiles = [];
const SIZE = 5; // 5×5

function init() {

  let table = document.getElementById("table");

  for (let i = 0; i < SIZE; i++) {

    let tr = document.createElement("tr");

    for (let j = 0; j < SIZE; j++) {

      let td = document.createElement("td");

      let index = i * SIZE + j;

      td.className = "tile";

      td.index = index;

      td.value = index;

      if (index == SIZE * SIZE - 1) {

  td.style.backgroundImage = "none";
  td.value = 0;

} else {

  td.style.backgroundImage = "url('お文具さん.png')";

  td.style.backgroundSize = `${SIZE * 60}px ${SIZE * 60}px`;

  let x = (index % SIZE) * 60;
  let y = Math.floor(index / SIZE) * 60;

  td.style.backgroundPosition = `-${x}px -${y}px`;

}

      // 空白タイルの値を0に
      if (index == SIZE * SIZE - 1) {
        td.value = 0;
      }

      td.onclick = click;

      tr.appendChild(td);

      tiles.push(td);
    }

    table.appendChild(tr);
  }

  // シャッフル
  for (let i = 0; i < 2000; i++) {

    click({
      target: {
        index: Math.floor(Math.random() * SIZE * SIZE),
      },
    });

  }
}

function click(e) {

  let i = e.target.index;

  // 上
  if (i - SIZE >= 0 && tiles[i - SIZE].value == 0) {

    swap(i, i - SIZE);

  }

  // 下
  else if (
    i + SIZE < SIZE * SIZE &&
    tiles[i + SIZE].value == 0
  ) {

    swap(i, i + SIZE);

  }

  // 左
  else if (
    i % SIZE != 0 &&
    tiles[i - 1].value == 0
  ) {

    swap(i, i - 1);

  }

  // 右
  else if (
    i % SIZE != SIZE - 1 &&
    tiles[i + 1].value == 0
  ) {

    swap(i, i + 1);

  }

}

function swap(i, j) {

  // value交換
  let tmpValue = tiles[i].value;
  tiles[i].value = tiles[j].value;
  tiles[j].value = tmpValue;

  // 背景画像交換
  let tmpImage = tiles[i].style.backgroundImage;
  let tmpSize = tiles[i].style.backgroundSize;
  let tmpPosition = tiles[i].style.backgroundPosition;

  tiles[i].style.backgroundImage =
    tiles[j].style.backgroundImage;

  tiles[i].style.backgroundSize =
    tiles[j].style.backgroundSize;

  tiles[i].style.backgroundPosition =
    tiles[j].style.backgroundPosition;

  tiles[j].style.backgroundImage = tmpImage;
  tiles[j].style.backgroundSize = tmpSize;
  tiles[j].style.backgroundPosition = tmpPosition;

}