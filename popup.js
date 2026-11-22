document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('row-modal');
  const closeBtn = document.getElementById('modal-close');
  const table = document.getElementById('magical-mirai-table');

  // ポップアップ用の要素がないページでエラーにならないようにする安全対策
  if (!modal || !closeBtn || !table) return;

  // 表の中のすべての行（tr）を取得し、1行目（見出し行）を除外する
  const rows = Array.from(table.querySelectorAll('tr')).slice(1);

  rows.forEach(row => {
    const cells = row.querySelectorAll('th, td'); // 行内のセルを順に取得
    if (cells.length < 4) return; // 列が足りない行（追記用行など）はスキップ

    // クリックできる行用のクラスを自動付与
    row.classList.add('popup-row');

    const memoCell = cells[3];
    const fullMemoText = memoCell.textContent.trim(); // 元の全文を記憶しておく

    // メモが10文字より長い場合は、表の上では10文字＋「... ⊞」に省略表示する
    if (fullMemoText.length > 10) {
      memoCell.textContent = fullMemoText.slice(0, 10) + '... ⊞';
    }

    // 行がクリックされたときの処理
    row.addEventListener('click', (e) => {
      // 行の中にリンク（<a>タグ）があり、そこをクリックした場合はリンク移動を優先する
      if (e.target.closest('a')) return;

      document.getElementById('modal-title').textContent = cells[0].textContent;
      document.getElementById('modal-date').textContent = cells[1].textContent;
      document.getElementById('modal-venue').textContent = cells[2].textContent;
      document.getElementById('modal-memo').textContent = fullMemoText; // 記憶していた全文を表示

      modal.showModal(); // ポップアップを表示
    });
  });

  // 「閉じる」ボタンで閉じる
  closeBtn.addEventListener('click', () => modal.close());

  // ポップアップの外側（暗い背景）をクリックしても閉じる
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
});

