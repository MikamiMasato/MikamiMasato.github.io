/**
 * popup.js
 * クラス名 "popup-table" がついた表の各行をクリックしたとき、
 * 行の内容をポップアップ（モーダルウィンドウ）で全文表示するスクリプト
 */

// HTMLの読み込みと解析がすべて完了してから処理を実行する
document.addEventListener('DOMContentLoaded', () => {
  // ポップアップ表示に必要なHTML要素を取得する
  const modal = document.getElementById('row-modal');         // ポップアップ本体（<dialog>）
  const closeBtn = document.getElementById('modal-close');    // 「閉じる」ボタン
  const tables = document.querySelectorAll('.popup-table');   // 対象となるすべての表

  // 必要な要素がページ内に1つでも欠けていれば、エラーを防ぐため処理を中断する
  if (!modal || !closeBtn || tables.length === 0) return;

  // 取得したすべての対象テーブル（.popup-table）に対して1つずつ設定を行う
  tables.forEach(table => {
    // 表の中のすべての行（<tr>）を配列として取得する
    const allRows = Array.from(table.querySelectorAll('tr'));
    // 1行目（見出し）しかなくデータ行が存在しない表はスキップする
    if (allRows.length < 2) return;

    // 1行目（allRows[0]）の各セルから見出し名を取り出して配列にする
    // 例：["名称", "開催日", "開催会場", "メモ"]
    const headers = Array.from(allRows[0].querySelectorAll('th, td')).map(cell => cell.textContent.trim());

    // 一番右端の列を「メモ欄」とみなすため、その列番号（インデックス）を計算する
    // ※配列の番号は0から始まるため、「全体の列数 - 1」が最後の列になる
    const memoColIndex = headers.length - 1;

    // slice(1) で1行目（見出し行）を除外し、2行目以降のデータ行だけをループ処理する
    allRows.slice(1).forEach(row => {
      // その行に含まれるすべてのセル（<th> と <td>）を取得する
      const cells = row.querySelectorAll('th, td');

      // 見出し行と列数が一致しない行は処理をスキップする
      // （例：<td colspan="4">他多数(追って追記)</td> のような結合行を除外するため）
      if (cells.length !== headers.length) return;

      // CSSでカーソルを指マークにしたり、ホバー時に背景色を変えたりするためのクラスを付与
      row.classList.add('popup-row');

      // --- メモ欄の省略表示の準備 ---
      const memoCell = cells[memoColIndex];
      const fullMemoHTML = memoCell.innerHTML.trim();   // リンク(<a>)などのタグも含めた元のHTMLを保存（ポップアップ用）
      const fullMemoText = memoCell.textContent.trim(); // タグ（<a>等）を取り除いた純粋な文字だけを保存

      // リンクの有無にかかわらず、文字数が10文字より多いの場合は省略表示にする
      // ※memoCell.textContent に代入することで、元の <a> タグは自動的に取り除かれ、ただのテキストになる
      if (fullMemoText.length > 10) {
        memoCell.textContent = fullMemoText.slice(0, 10) + '... ⊞';
      }

      // --- 行がクリックされたときのイベント設定 ---
      row.addEventListener('click', (e) => {
        // クリックされた場所（e.target）がリンク（<a>タグ）またはその内側だった場合、
        // ポップアップは開かず、通常のリンク移動を優先させる
        // （※10文字未満の短いリンクが表の中に残っているケースに備えて残しています）
        if (e.target.closest('a')) return;

        // 1. ポップアップのタイトルに、1列目（cells[0]）の内容をセットする
        // （超歌舞伎の<ruby>タグなどをそのまま活かすため innerHTML を使用）
        document.getElementById('modal-title').innerHTML = cells[0].innerHTML;

        // 2. 2列目 ～ メモ欄の1つ前の列までを「見出し名：内容」の形で動的に生成する
        const detailsContainer = document.getElementById('modal-details');
        detailsContainer.innerHTML = ''; // 前回開いたときの内容をリセット（空にする）

        for (let i = 1; i < memoColIndex; i++) {
          const p = document.createElement('p');       // 1項目分の段落 <p> を作成
          const strong = document.createElement('strong'); // 見出し用の太字 <strong> を作成

          // 見出しが空欄でない場合のみ「見出し名：」を太字で追加する
          if (headers[i]) {
            strong.textContent = headers[i] + '：';
            p.appendChild(strong);
          }

          // セルの中身（開催日や会場名など）を段落の後ろに追加する
          p.append(cells[i].textContent.trim());
          // 完成した <p> 要素をポップアップ内の詳細エリアに追加する
          detailsContainer.appendChild(p);
        }

        // 3. ポップアップ下部のメモ欄に、省略前の全文（<a>リンク等のHTMLタグ込み）をセットする
        document.getElementById('modal-memo').innerHTML = fullMemoHTML;

        // 4. ポップアップをモーダルウィンドウ（背景暗転＋最前面）として画面に表示する
        modal.showModal();
      });
    });
  });

  // --- ポップアップを閉じる処理 ---

  // 「閉じる」ボタンがクリックされたらポップアップを閉じる
  closeBtn.addEventListener('click', () => modal.close());

  // ポップアップの外側（暗くなっている背景部分）がクリックされたときも閉じる
  // ※<dialog>要素では、枠内をクリックすると内側のdiv等が e.target になり、
  //   枠外の背景をクリックしたときだけ dialog 自体が e.target になる仕組みを利用している
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
});

