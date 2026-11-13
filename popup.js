document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('row-modal');
  const closeBtn = document.getElementById('modal-close');

  // ポップアップ用の要素がないページでエラーにならないようにする安全対策
  if (!modal || !closeBtn) return;

  // .popup-row（行全体）がクリックされたときの処理
  document.querySelectorAll('.popup-row').forEach(row => {
    row.addEventListener('click', (e) => {
      // 行の中にリンク（<a>タグ）があり、そこをクリックした場合はリンク移動を優先する
      if (e.target.closest('a')) return;

      const cells = row.querySelectorAll('th, td'); // 行内のセルを順に取得

      document.getElementById('modal-title').textContent = cells[0].textContent;
      document.getElementById('modal-date').textContent = cells[1].textContent;
      document.getElementById('modal-venue').textContent = cells[2].textContent;
      document.getElementById('modal-memo').textContent = row.querySelector('.full-memo').textContent;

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
