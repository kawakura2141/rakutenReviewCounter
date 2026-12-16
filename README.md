# 楽天レビュー数カウント補助アプリ

楽天市場の商品ページにあるレビュー件数を、指定した「年・月」ごとに自動で数えてくれる補助ツールです。
目視で数える手間や数え間違いをなくすために作成しました。

## クイックコピー（ブックマークレット版）

`review-counter.js` からコメントを取り除き、ブラウザのブックマークに登録してワンクリックで起動できるようにしたコードです。枠の右上にあるコピーボタンからコピーして使えます。

```js
javascript:(()=>{let allCount = 0; let countmemory = 0; const today = new Date(); const defaultMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`; const mainMenuHtml = ` <style> #mainMenu { border: none; border-radius: 12px; padding: 24px 28px; background-color: #ffffff; color: #333333; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2); font-family: sans-serif; min-width: 280px; max-width: 90vw; text-align: center; } #mainMenu::backdrop { background-color: rgba(0, 0, 0, 0.45); backdrop-filter: blur(2px); } #mainMenu h2 { font-size: 16px; margin: 12px 0 8px; color: #222222; } #mainMenu p { font-size: 14px; margin: 8px 0; color: #555555; } #mainMenu input[type="month"] { padding: 8px 12px; border: 1px solid #cccccc; border-radius: 6px; font-size: 15px; color: #333333; margin-bottom: 8px; } #allCountText { font-size: 20px; font-weight: bold; color: #1a73e8; } #mainMenu button { padding: 8px 20px; border: none; border-radius: 6px; font-size: 14px; font-weight: bold; cursor: pointer; transition: opacity 0.2s; } #mainMenu button:hover { opacity: 0.85; } #resetBtn { background-color: #e53935; color: #ffffff; } #mainMenuClose { background-color: #e0e0e0; color: #333333; } </style> <dialog id="mainMenu"> <p>集計するレビューの月を選択してください</p> <input type="month" value="${defaultMonth}" id="targetMonth" /> <br> <h2>現在の総カウント数</h2> <span id="allCountText">ここに合計レビュー数が表示されます</span> <br> <p>カウント数のリセットはこちら↓</p> <button id="resetBtn">リセット</button> <br><br> <button id="mainMenuClose">閉じる</button> </dialog> `; const countPopupHtml = ` <style> #countPopup { border: none; border-radius: 12px; padding: 24px 28px; background-color: #ffffff; color: #333333; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2); font-family: sans-serif; min-width: 280px; max-width: 90vw; text-align: center; } #countPopup::backdrop { background-color: rgba(0, 0, 0, 0.45); backdrop-filter: blur(2px); } #countPopup h2 { font-size: 16px; margin: 12px 0 8px; color: #222222; } #countText, #popupAllCountText { font-size: 20px; font-weight: bold; color: #1a73e8; } #countPopupClose, #countCancel, #MenuOpenOption { padding: 8px 20px; border: none; border-radius: 6px; font-size: 14px; font-weight: bold; cursor: pointer; transition: opacity 0.2s; background-color: #e0e0e0; color: #333333; } #countPopup button:hover:not(:disabled) { opacity: 0.85; } #countCancel:disabled { background-color: #9e9e9e; color: #eeeeee; cursor: not-allowed; opacity: 0.7; } </style> <dialog id="countPopup"> <h2>このページのレビュー数： <span id="countText">・・・</span></h2> <h2>現在の総レビュー数： <span id="popupAllCountText">・・・</span></h2> <br> <p>操作を取り消す場合はこちらをクリック</p> <button id="countCancel">今のカウントを取り消す</button> <br><br> <button id="countPopupClose">閉じる</button> <br><br> <button id="MenuOpenOption">メインメニューを開く</button> </dialog> `; if (!document.getElementById("mainMenu")) { document.body.insertAdjacentHTML("beforeend", mainMenuHtml); } if (!document.getElementById("countPopup")) { document.body.insertAdjacentHTML("beforeend", countPopupHtml); } const mainMenuDialog = document.getElementById("mainMenu"); const countPopupDialog = document.getElementById("countPopup"); const targetMonthInput = document.getElementById("targetMonth"); const resetBtn = document.getElementById("resetBtn"); const countText = document.getElementById("countText"); const allCountDisplay = document.getElementById("allCountText"); const popupAllCountDisplay = document.getElementById("popupAllCountText"); const mainMenuClose = document.getElementById("mainMenuClose"); const countPopupClose = document.getElementById("countPopupClose"); const countCancel = document.getElementById("countCancel"); const MenuOpenOption = document.getElementById("MenuOpenOption"); resetBtn.addEventListener("click", () => { allCount = 0; countmemory = 0; allCountDisplay.textContent = "カウント数をリセットしました"; popupAllCountDisplay.textContent = allCount; countText.textContent = "0"; }); const reviewCount = () => { const elements = document.querySelectorAll( ".header--1B1vT .text-display--3jedW.type-body--27DSG.size-small--GZwgU.align-left--3uu15.color-gray-dark--3Wllp.layout-inline--QSCjX" ); let count = 0; const monthValue = targetMonthInput.value; if (!monthValue) { alert("集計する月を選択してください"); return; } const targetText = monthValue.replace("-", "/"); elements.forEach((el) => { const trimIndex = el.textContent.trim(); if (trimIndex.includes(targetText)) { count++; } }); countmemory = count; allCount += count; countText.textContent = count; allCountDisplay.textContent = allCount; popupAllCountDisplay.textContent = allCount; countPopupDialog.showModal(); const offset = 1500; const targetY = Math.max(0, document.documentElement.scrollHeight - offset); window.scrollTo(0, targetY); }; countCancel.addEventListener("click", () => { allCount -= countmemory; allCountDisplay.textContent = allCount; popupAllCountDisplay.textContent = allCount; countText.textContent = "直前のカウントを取り消しました"; countCancel.disabled = true; }); document.addEventListener("mousedown", (event) => { if (event.button === 1) { event.preventDefault(); reviewCount(); } }); const blockMiddleClick = (e) => { if (countPopupDialog && countPopupDialog.open && e.button === 1) { e.preventDefault(); e.stopPropagation(); } }; window.addEventListener('auxclick', blockMiddleClick, { capture: true }); window.addEventListener('mousedown', blockMiddleClick, { capture: true }); MenuOpenOption.addEventListener("click", () => { countPopupDialog.close(); countCancel.disabled = false; mainMenuDialog.showModal(); }); mainMenuClose.addEventListener("click", () => { mainMenuDialog.close(); }); countPopupClose.addEventListener("click", () => { countPopupDialog.close(); countCancel.disabled = false; }); if (!document.getElementById("mainMenuOpen")) { const mainMenuButton = document.createElement("button"); mainMenuButton.textContent = "レビューカウントツールメニュー"; mainMenuButton.id = "mainMenuOpen"; mainMenuButton.style.cssText = ` position: fixed; bottom: 20px; right: 20px; z-index: 99999; padding: 10px 16px; background-color: #1a73e8; color: #ffffff; border: none; border-radius: 20px; box-shadow: 0 2px 6px rgba(0,0,0,0.3); font-size: 14px; font-weight: bold; cursor: pointer; `; mainMenuButton.addEventListener('mousedown', (e) => { e.preventDefault(); mainMenuDialog.showModal(); }); document.body.appendChild(mainMenuButton); } mainMenuDialog.showModal();})();
```

## 主な機能

* **指定した月のレビューを自動カウント：** 集計したい「年・月」を選ぶだけで、その月のレビューだけを数えます（最初は今月が自動で選ばれています）。
* **マウスのホイールクリックで簡単集計：** マウスの真ん中ボタン（ホイール部分）を押すだけで、今開いているページのレビュー数を数えて結果を表示します。
* **ページ下部への自動スクロール：** 数え終わると自動でページの下の方（次のページへ移動しやすい位置）まで移動します。
* **押し間違いの取り消し・リセット：** うっかり同じページを2回カウントした場合も「今のカウントを取り消す」ボタンから1回分だけ差し引けます。また、メニューからいつでも合計数を `0` に戻せます。

## 使い方

このツールは、ブラウザで **`F12`** キーを押して「コンソール画面」を開き、コードを貼り付けて実行するタイプです（上記のブックマークレット版を使えば、毎回貼り付ける手間を省くこともできます）。

### 1. ツールを起動する（どちらか一方の方法）

#### 方法A：F12キー（コンソール画面）から実行する
1. 楽天市場の「レビュー一覧ページ」を開きます。
2. このフォルダにある `review-counter.js` を開き、中のコードをすべてコピーします。
3. 楽天のページに戻り、キーボードの **`F12`** キーを押します（画面の右や下にパネルが開きます）。
4. 開いたパネルの上部にある **「コンソール（Console）」** タブをクリックします。
5. 入力欄にコピーしたコードを貼り付けて、**`Enter`** キーを押します。
   * ※初めてコードを貼り付ける際、「貼り付けを許可しますか？」といった警告が出ることがあります。その場合は指示どおりに `allow pasting` と入力して `Enter` を押してから、もう一度貼り付けてください。

#### 方法B：ブックマークに登録してワンクリックで実行する
1. ページ上部の「クイックコピー（ブックマークレット版）」のコードをコピーします。
2. ブラウザ（Chrome / Edge）で、いったん適当なページをブックマーク（お気に入り）に追加します。
3. 追加したブックマークを右クリックして「編集」を開き、**URL欄**に入っている文字をすべて消して、コピーしたコードを貼り付けて保存します（名前は「楽天レビュー数カウント」など分かりやすいものにしてください）。
4. 楽天市場のレビュー一覧ページを開いた状態で、保存したブックマークをクリックします。

### 2. レビューを数える
1. ツールが起動すると最初にメニュー画面が出るので、集計したい「年・月」を選び、「閉じる」を押してください。
2. **マウスのホイールボタン（真ん中ボタン）** をカチッと押すと、そのページの該当レビュー数がカウントされ、結果がポップアップで表示されます。
3. 結果ポップアップの「閉じる」を押すと、すでに画面が下のページ切り替えボタン付近まで移動しているため、次のページへ進んで同じようにホイールボタンで集計を繰り返します。
4. 集計をやり直したい場合や累計を確認したい場合は、画面右下の **「レビューカウントツールメニュー」** ボタン（または結果ポップアップ内の「メインメニューを開く」）からリセットできます。

## 動作環境

* Google Chrome / Microsoft Edge（パソコン向け）
* **ホイールボタン（真ん中クリック）が付いているマウスが必要です**

## 注意事項

* 楽天市場のページ構造（デザインや内部の仕組み）が変更された場合、正常にカウントできなくなることがあります。
* ブラウザのページを再読み込み（更新）するとツールは終了し、それまでの合計カウント数もリセットされます。