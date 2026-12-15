//カウント数代入用
let allCount = 0;

let countmemory = 0;

//mainMenuに表示する月選択のデフォルト表示を取得 ("YYYY-MM")
const today = new Date();
const defaultMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

const mainMenuHtml = `
  <style>
    /* メインメニュー全体のデザイン */
    #mainMenu {
      border: none;
      border-radius: 12px;
      padding: 24px 28px;
      background-color: #ffffff;
      color: #333333;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      font-family: sans-serif;
      min-width: 280px;
      max-width: 90vw;
      text-align: center;
    }

    /* 背景の暗転・ぼかし */
    #mainMenu::backdrop {
      background-color: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(2px);
    }

    /* 見出しと説明文 */
    #mainMenu h2 {
      font-size: 16px;
      margin: 12px 0 8px;
      color: #222222;
    }

    #mainMenu p {
      font-size: 14px;
      margin: 8px 0;
      color: #555555;
    }

    /* 月選択の入力欄 */
    #mainMenu input[type="month"] {
      padding: 8px 12px;
      border: 1px solid #cccccc;
      border-radius: 6px;
      font-size: 15px;
      color: #333333;
      margin-bottom: 8px;
    }

    /* 総カウント数値の強調 */
    #allCountText {
      font-size: 20px;
      font-weight: bold;
      color: #1a73e8;
    }

    /* ボタン共通設定 */
    #mainMenu button {
      padding: 8px 20px;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: bold;
      cursor: pointer;
      transition: opacity 0.2s;
    }

    #mainMenu button:hover {
      opacity: 0.85;
    }

    /* リセットボタン */
    #resetBtn {
      background-color: #e53935;
      color: #ffffff;
    }

    /* 閉じるボタン */
    #mainMenuClose {
      background-color: #e0e0e0;
      color: #333333;
    }
  </style>
  <dialog id="mainMenu">
    <p>集計するレビューの月を選択してください</p>
    <input type="month" value="${defaultMonth}" id="targetMonth" />
    <br>
    <h2>現在の総カウント数</h2>
    <span id="allCountText">ここに合計レビュー数が表示されます</span>
    <br>
    <p>カウント数のリセットはこちら↓</p>
    <button id="resetBtn">リセット</button>
    <br><br>
    <button id="mainMenuClose">閉じる</button>
  </dialog>
`;

const countPopupHtml = `
  <style>
    /* カウント結果ポップアップ全体のデザイン */
    #countPopup {
      border: none;
      border-radius: 12px;
      padding: 24px 28px;
      background-color: #ffffff;
      color: #333333;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      font-family: sans-serif;
      min-width: 280px;
      max-width: 90vw;
      text-align: center;
    }

    /* 背景の暗転・ぼかし */
    #countPopup::backdrop {
      background-color: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(2px);
    }

    /* 見出し */
    #countPopup h2 {
      font-size: 16px;
      margin: 12px 0 8px;
      color: #222222;
    }

    /* カウント数値の強調 */
    #countText,
    #popupAllCountText {
      font-size: 20px;
      font-weight: bold;
      color: #1a73e8;
    }

    /* ボタン共通デザイン */
    #countPopupClose,
    #countCancel,
    #MenuOpenOption {
      padding: 8px 20px;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: bold;
      cursor: pointer;
      transition: opacity 0.2s;
      background-color: #e0e0e0;
      color: #333333;
    }

    /* カーソルを乗せたときのアニメーション（無効化時は除く） */
    #countPopup button:hover:not(:disabled) {
      opacity: 0.85;
    }

    /* ボタンが無効化されたときのデザイン */
    #countCancel:disabled {
      background-color: #9e9e9e;
      color: #eeeeee;
      cursor: not-allowed;
      opacity: 0.7;
    }
  </style>
  <dialog id="countPopup">
    <h2>このページのレビュー数： <span id="countText">・・・</span></h2>
    <h2>現在の総レビュー数： <span id="popupAllCountText">・・・</span></h2>
    <br>
    <p>操作を取り消す場合はこちらをクリック</p>
    <button id="countCancel">今のカウントを取り消す</button>
    <br><br>
    <button id="countPopupClose">閉じる</button>
    <br><br>
    <button id="MenuOpenOption">メインメニューを開く</button>
  </dialog>
`;

// それぞれ未挿入の場合のみ追加
if (!document.getElementById("mainMenu")) {
  document.body.insertAdjacentHTML("beforeend", mainMenuHtml);
}
if (!document.getElementById("countPopup")) {
  document.body.insertAdjacentHTML("beforeend", countPopupHtml);
}

// 要素の取得
const mainMenuDialog = document.getElementById("mainMenu");
const countPopupDialog = document.getElementById("countPopup");
const targetMonthInput = document.getElementById("targetMonth");
const resetBtn = document.getElementById("resetBtn");
const countText = document.getElementById("countText");
const allCountDisplay = document.getElementById("allCountText");
const popupAllCountDisplay = document.getElementById("popupAllCountText");
const mainMenuClose = document.getElementById("mainMenuClose");
const countPopupClose = document.getElementById("countPopupClose");
const countCancel = document.getElementById("countCancel");
const MenuOpenOption = document.getElementById("MenuOpenOption");

// リセットボタンの処理
resetBtn.addEventListener("click", () => {
  allCount = 0;
  countmemory = 0;
  allCountDisplay.textContent = "カウント数をリセットしました";
  popupAllCountDisplay.textContent = allCount;
  countText.textContent = "0";
});

// 本処理
const reviewCount = () => {
  const elements = document.querySelectorAll(
    ".header--1B1vT .text-display--3jedW.type-body--27DSG.size-small--GZwgU.align-left--3uu15.color-gray-dark--3Wllp.layout-inline--QSCjX"
  );

  let count = 0;
  const monthValue = targetMonthInput.value;

  if (!monthValue) {
    alert("集計する月を選択してください");
    return;
  }

  const targetText = monthValue.replace("-", "/");

  elements.forEach((el) => {
    const trimIndex = el.textContent.trim();
    if (trimIndex.includes(targetText)) {
      count++;
    }
  });

  countmemory = count;

  allCount += count;

  // 画面の表示も更新
  countText.textContent = count;
  allCountDisplay.textContent = allCount;
  popupAllCountDisplay.textContent = allCount;

  // カウント結果のポップアップを開く
  countPopupDialog.showModal();

  //自動で下のページ切り替え部分までスクロールする
  const offset = 1500; // 一番下から何px手前で止めるか
  const targetY = Math.max(0, document.documentElement.scrollHeight - offset);

  window.scrollTo(0, targetY);
};

//間違って2回押した場合にカウントをキャンセルする処理
countCancel.addEventListener("click", () => {
  allCount -= countmemory;

  allCountDisplay.textContent = allCount;
  popupAllCountDisplay.textContent = allCount;
  countText.textContent = "直前のカウントを取り消しました";
  countCancel.disabled = true;
})

// マウスカーソルの真ん中ボタンでカウントツールを起動
document.addEventListener("mousedown", (event) => {
  if (event.button === 1) {
    event.preventDefault();
    reviewCount();
  }
});

//countPopupが出ている間に真ん中クリックが効かないようにする
const blockMiddleClick = (e) => {
  // e.button === 1 はマウスの中央ボタン（ホイールクリック）
  if (countPopupDialog && countPopupDialog.open && e.button === 1) {
    e.preventDefault();
    e.stopPropagation();
  }
}

window.addEventListener('auxclick', blockMiddleClick, { capture: true });
window.addEventListener('mousedown', blockMiddleClick, { capture: true });

//countPopupからmainMenuを開く
MenuOpenOption.addEventListener("click", () => {
  countPopupDialog.close();
  countCancel.disabled = false;
  mainMenuDialog.showModal();
})

// ポップアップの非表示
mainMenuClose.addEventListener("click", () => {
  mainMenuDialog.close();
});

countPopupClose.addEventListener("click", () => {
  countPopupDialog.close();
  countCancel.disabled = false;
});

//メインメニューを開くボタンを配置
if (!document.getElementById("mainMenuOpen")) {

  // メインメニューボタンの作成
  const mainMenuButton = document.createElement("button");
  mainMenuButton.textContent = "レビューカウントツールメニュー";
  mainMenuButton.id = "mainMenuOpen";


  mainMenuButton.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 99999;
            padding: 10px 16px;
            background-color: #1a73e8;
            color: #ffffff;
            border: none;
            border-radius: 20px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            font-size: 14px;
            font-weight: bold;
            cursor: pointer;
        `;

  mainMenuButton.addEventListener('mousedown', (e) => {
    // ボタンクリックによるフォーカス移動を防止
    e.preventDefault();
    mainMenuDialog.showModal();
  }
  );
  document.body.appendChild(mainMenuButton);
}

//最初の読込み時にメインメニューを表示
mainMenuDialog.showModal();