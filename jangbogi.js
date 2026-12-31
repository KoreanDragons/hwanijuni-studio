// 오늘 재료값. 받아 오지 못하면 페이지에 담아 둔 값을 쓴다.
(() => {
  const FEED = 'https://koreandragons.github.io/family-pot-data/data/today.json';
  const box = document.getElementById('prices');
  const won = (n) => `${Math.round(n).toLocaleString('ko-KR')}원`;
  const day = (d) => `${+d.slice(0, 4)}년 ${+d.slice(5, 7)}월 ${+d.slice(8, 10)}일`;
  const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text ?? '', className: cls ?? '' });
  const name = (n) => { const [a, b] = n.split('/'); const sub = (b ?? '').replace(/\(.*?\)/g, '').trim(); return !sub || sub === a ? a : sub.includes(a) ? sub : `${a} ${sub}`; };
  function draw(feed) {
    const list = feed.prices.filter((p) => p.now > 0 && p.year > 0 && (Date.parse(feed.made) - Date.parse(p.day)) / 864e5 <= 14)
      .map((p) => ({ ...p, diff: Math.round((p.now / p.year - 1) * 100) })).sort((a, b) => a.diff - b.diff);
    const table = document.createElement('table');
    const head = table.createTHead().insertRow();
    for (const t of ['재료', '최근', '작년', '차이']) head.append(el('th', t));
    const body = table.createTBody();
    for (const p of list) {
      const tr = body.insertRow();
      const th = el('th', name(p.name));
      th.append(el('small', p.unit));
      tr.append(th, el('td', won(p.now)), el('td', won(p.year)), el('td', p.diff === 0 ? '같아요' : `${Math.abs(p.diff)}% ${p.diff < 0 ? '싸요' : '비싸요'}`, p.diff < 0 ? 'cheap' : ''));
    }
    box.replaceChildren(table);
    document.getElementById('made').textContent = day(feed.made);
  }
  const snap = JSON.parse(document.getElementById('snap').textContent);
  draw(snap);
  fetch(FEED, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).then((f) => { if (f && f.made > snap.made && Array.isArray(f.prices) && f.prices.length > 30) draw(f); }).catch(() => {});
})();
