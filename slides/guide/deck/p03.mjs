// Part 3：どう頼み、どう直させるか。事実の出どころは reviews/verify_p03.md。
export default (L) => {
  const { K, SH, MONO } = L;
  const { x: X, w: W } = L.LAYOUT;
  const cap = (s, text, o) => L.T(s, text, Object.assign({ fontSize: 14, bold: true, color: K.muted, margin: 0, h: 0.32, valign: 'middle' }, o));
  const two = (a, b) => [{ text: a, options: { breakLine: true } }, { text: b, options: { fontSize: 14, color: L.HEX.muted } }]; // the action, then what to know about it
  const small = (s, text, o) => L.T(s, text, Object.assign({ fontSize: 14, color: K.muted, margin: 0 }, o));
  const say = (s, text, o) => L.T(s, text, Object.assign({ x: X, w: W, fontSize: 16, color: K.ink, margin: 0 }, o));
  const rect = (s, x, y, w, h, color) => s.addShape(SH.RECTANGLE, { x, y, w, h, fill: { color }, line: { color, width: 0 } });
  const rule = (s, x, y, w, h = 0) => s.addShape(SH.LINE, { x, y, w, h, line: { color: K.line, width: 0.75 } });
  const dot = (s, cx, cy, d, color) => s.addShape(SH.OVAL, { x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: { color }, line: { color, width: 0 } });
  const REPO = 'https://github.com/Takenori-Kusaka/ai-slide-visual-hierarchy-casestudy/blob/main/';
  const EXP = '頼み方を比べた実験（2026-12）。Claude Opus 5.6';

  L.section(`Part ${L.no()} どう頼み、どう直させるか`);
  L.divider(`PART ${L.no()}`, 'どう頼み、どう直させるか',
    '貼る文から始める。\n作った後なら、目立つ所の一覧を渡して直させる',
    ['決まりは、もっと足したほうがよいの', '人向けのデザインの心得を渡しても効くの', 'スキルを使っていれば済むの', '作る前と作った後に、何を渡すの'],
    'この Part では、AI への頼み方を比べます。目立たせる所を書いた短い文に、ほかの決まりを足すとどうなるか。人向けの本の心得を足すと、題と合う割合は上がるか。公式や自作のスキルを使っていれば、それで済むのか。この 3 つを、作らせた資料の結果で見ます。後ろの 2 枚は、手を動かす話です。作る前に主役を文で書かせて人が読む形と、もう作った資料を直させる形を、渡した文と一緒に載せます。題と合う割合は、どれも AI が最初に選んだ所で数えたもので、人の目ではありません。');

  // 8 条件の点と幅。主役は貼る文の行
  {
    const s = L.content('決まりを増やしても、貼る文だけより良いとは言えない', {
      lead: '足した形は高く出た。ただ、比べた「両方」との差も、偶然と見分けられなかった',
      notes: '貼る文だけの形と、そこに決まりを足した 6 つの形を並べました。数字は、どれも 78% より高く見えます。ただ、貼る文と直接に比べると先に決めていたのは「両方」だけです。位置の癖を引いた値の差は 0.08、動きそうな幅は 0.01 から 0.16 です。先に決めた 11 の比べをまとめて厳しめに判定すると、差があるとは言えませんでした。差が無いという意味でもありません。ほかの 5 つは直接に比べていないので、数字の順にもっとよいとは言えません。本の心得というのは、藤田尚俊さんの『パワーポイントスライドデザインのセオリー』改訂新版の考えを、9 項目に要約して渡した形です。公開しているのは、そのうち 4 項目に縮めた版です。社内にデザインの心得があれば、同じように後ろに足せます。横線は 95% の区間です。幅が重なるかどうかで決めたのではなく、判定は別の計算でしています。依頼文だけと比べて差があったと言えるのは、貼る文、心得、両方、主役を先に、チェックを返す、の 5 つです。強める形と弱める形は、依頼文だけとの判定を先に決めていないので、参考です。位置だけで選んでも合う分は、11〜16% です。悪くなった数もあります。題にある数字や語だけの箱が証拠だったスライドは、依頼文だけの 5% に対して、どの形でも 16% から 26% に増えました。強める形は、文字の重なりなどの崩れも 1 本 0.7 から 1.6 に増え、先に決めた線を越えました。条件を隠して開くと、悪いスライドは 90 枚中 3 枚で、依頼文だけの 4 枚より多くありませんでした。',
      refs: { exp: `${EXP}、依頼文だけ 36 本、ほか 18 本ずつ`, doc: '藤田 2023（心得）' },
    });
    L.figure(s, 'range');
    const px = (v) => X + 4.35 + ((v - 30) / 65) * 4.3;
    cap(s, '依頼文に足したもの', { x: X, y: 1.95, w: 4.1 });
    cap(s, '題と合う割合（横線は、同じ実験をくり返したときに動きそうな幅）', { x: X + 4.35, y: 1.95, w: W - 4.35 });
    rect(s, px(73), 2.69, px(83) - px(73), 2.76, K.machineSoft);
    let y = 2.32;
    [['足さない（依頼文だけ）', 35, 31, 40], ['貼る文だけ', 78, 73, 83], ['貼る文＋本の心得', 83, 78, 90], ['貼る文＋主役を強める', 87, 81, 92], ['貼る文＋周りを弱める', 84, 72, 92],
      ['貼る文＋両方（強める・弱める）', 85, 80, 90], ['両方＋主役を先に書かせる', 85, 79, 90], ['両方＋先に書かせる＋チェック', 82, 77, 88]].forEach(([n, v, a, b], i) => {
      const on = i === 1 || i === 5, h = on ? 0.45 : 0.37, c = y + h / 2, color = on ? K.machine : K.machineMid;
      L.T(s, n, { x: X, y, w: 4.2, h, fontSize: on ? 16 : 14, bold: on, color: on ? K.machine : K.ink, margin: 0, valign: 'middle' });
      s.addShape(SH.LINE, { x: px(a), y: c, w: px(b) - px(a), h: 0, line: { color, width: on ? 4 : 2 } });
      dot(s, px(v), c, on ? 0.26 : 0.16, color);
      L.T(s, `${v}%`, { x: X + 8.75, y, w: 1.25, h, fontSize: on ? 20 : 14, bold: on, color: on ? K.machine : K.ink, margin: 0, valign: 'middle', align: 'right' });
      y += h;
    });
    small(s, '薄い帯は、貼る文だけの幅。題にある数字や語だけの箱が証拠のスライドは、どの形でも 5% から 16〜26% に増えた', { x: X, y: 5.47, w: W, h: 0.32, valign: 'middle' });
    rule(s, X, 5.84, W);
    say(s, `貼る文（${L.page('依頼文の後ろに貼る文')}・${L.page('貼る文の続き 4 行')} 枚目）だけで始める。残った外れは、決まりを足すより、人が見つけて直す（${L.page('題を隠し、最初に')} 枚目。提案）`, { y: 5.95, h: 0.4 });
  }

  // 前後の線 2 本。主役は、スキルだけの 34% と 24%（題の証拠）
  {
    const s = L.content('スキルを使うだけでは、題と目立つ所はそろわない', {
      lead: '参考（先に決めた判定ではない）。スキルを使わず、依頼文だけなら 35% だった',
      notes: 'スキルを使っていれば、目立つ所も任せられるのかを見ました。参考の結果で、先に決めた判定ではありません。公式の pptx スキルだけで作らせた 9 本では、題と合う割合は 34% でした。自作のスキルに、行間や字の大きさの決まりを添えた 18 本では 24% です。スキルを使わず、依頼文だけで作らせた 35% を、どちらも上回っていません。そこに決まりの束を足すと、公式は 89%、自作は 79% になりました。気をつけてほしいのは、足したのが貼る文だけではないことです。強める・弱めるの両方と、主役を先に書かせる文も入っています。どれが効いたかは分かりません。スキルの中に書き込んだ形は測っていません。題にある数字や語だけの箱と、主役なしは、どちらでも増えました。先に決めた線を越えたのは、公式の主役なしだけです。\n\n両方（both.md）の全文です。\n\n目立たせ方は、次の決まりに従ってください。「強調の色」は、その資料でいちばん目を引く 1 色のことです。大きさは、幅 13.33 インチの面での値です。\n\n- 主役の字は、題と主役を除いて、その枚でいちばん大きい字の 1.2 倍以上にする（14pt なら 17pt 以上）。表の中では、大きさを変えない\n- 主役に、太字と強調の色を組で付ける。色だけにしない。箱なら、強調の色は字か塗りに付ける。グラフの棒や線は、それ自体に色を付け、値の字を太字にする\n- 強調の色は、主役だけに使う\n- 小見出し・表の見出し行・番号の丸に、濃い塗りと強調の色を使わない。表の見出し行は、塗りなしの太字にする（主役の列に入る見出しは除く）\n- 停止・遅れなどの状態を表す色は、小さい印と文字だけに使う\n- 本文より小さくした字、薄くした字も、置いた地に対して 4.5:1 以上のコントラスト比、10.5pt 以上の大きさにする',
      refs: { exp: '公式スキルで比べた実験、自作のスキルで比べた実験（2026-12）。Claude Opus 5.6' },
    });
    L.figure(s, 'slope');
    const xa = X + 3.75, xb = X + 5.75, py = (v) => 5.15 - ((v - 24) / 65) * 2.68;
    cap(s, '題と合う割合', { x: X, y: 1.95, w: 2.3 });
    cap(s, 'スキルだけ', { x: X + 2.4, y: 1.95, w: 1.5, align: 'right' });
    cap(s, '決まりを足す', { x: xb - 0.15, y: 1.95, w: 1.5 });
    [['公式の pptx スキル', 34, 89], ['自作のスキル', 24, 79]].forEach(([n, a, b]) => {
      const ya = py(a), yb = py(b);
      s.addShape(SH.LINE, { x: xa, y: yb, w: xb - xa, h: ya - yb, flipV: true, line: { color: K.machineMid, width: 2 } });
      dot(s, xa, ya, 0.2, K.machine);
      dot(s, xb, yb, 0.16, K.machineMid);
      L.T(s, n, { x: X, y: ya - 0.2, w: 2.35, h: 0.4, fontSize: 16, color: K.ink, margin: 0, valign: 'middle' });
      L.T(s, `${a}%`, { x: X + 2.35, y: ya - 0.2, w: 1.2, h: 0.4, fontSize: 24, bold: true, color: K.machine, margin: 0, valign: 'middle', align: 'right' });
      L.T(s, `${b}%`, { x: xb + 0.2, y: yb - 0.2, w: 0.9, h: 0.4, fontSize: 16, color: K.ink, margin: 0, valign: 'middle' });
    });
    const x2 = X + 7.4, w2 = W - 7.4;
    rule(s, x2 - 0.3, 1.95, 0, 3.4);
    cap(s, '足した前と後（スキルだけ → 決まりを足す）', { x: x2, y: 1.95, w: w2 });
    const r = (t) => ({ text: t, options: { align: 'right', bold: false } });
    const p = (t) => ({ text: t, options: { bold: false } });
    L.table(s, [['', { text: '公式（9 本）', options: { align: 'right' } }, { text: '自作（18 本）', options: { align: 'right' } }], [p('題の数字だけの箱'), r('5→18%'), r('10→24%')], [p('主役なし'), r('4→16%'), r('3→9%')], [p('費用（1 本、ドル）'), r('1.08→1.06'), r('2.39→2.36')]], { x: x2, y: 2.32, w: w2, colW: [1.75, 1.45, 1.5], fontSize: 14, rowH: 0.5 });
    small(s, [{ text: '足した文は、' }, { text: 'prompts/', options: { hyperlink: { url: `${REPO.replace('blob', 'tree')}prompts` }, color: K.link } }, { text: ' の 3 つ。\n自作は、チェックの文（check-own.md）も' }], { x: x2, y: 4.6, w: w2, h: 0.68 });
    rule(s, X, 5.52, W);
    say(s, two('スキルを使うときも、まず貼る文（where.md）だけで試す（提案。この形は測っていない）', '測ったのは、both.md（強める・弱める）と declare.md（主役を先に書く）も、まとめて足した形'), { y: 5.62, h: 0.75 });
  }

  // 様式。主役は、様式の「主役」の値
  {
    const DECLARE = 'スライドのコードを書く前に、枚ごとの題と主役を focus.json に書いてください。スライドは、このファイルのとおりに作ります。表紙は書きません。\n\n[\n  {"題": "総額は A が 420 万円安い", "主役": "行：3 年の総額"},\n  {"題": "問い合わせは 4 か月で半分になった", "主役": "240→120"},\n  {"題": "失敗してもその場でやり直せるのは B 案だけ", "主役": "セル：失敗したとき／B 案"},\n  {"題": "準備は 3 つ", "主役": "主役なし", "理由": "3 つとも同じ重さ"}\n]\n\n- 題は、スライドのタイトルと同じ文にする\n- 主役は、面に出る文字列をそのまま書く。表のセル 1 つは「セル：行の見出し／列の見出し」、行の全体は「行：行の見出し」、列の全体は「列：列の見出し」。グラフの棒や線は「系列名／項目名」\n- 主役を置かない枚は「主役なし」とし、理由を書く';
    const s = L.content('作る前に主役を書かせると、人が文のうちに直せる', {
      lead: '「focus.json を書いたら止まって」と添える。直したら「読み直して作って」',
      notes: `測った文の全文です。ここから下を、貼る文の後ろに足してください。\n\n${DECLARE}\n\nここまでが貼る文です。測ったときは、貼る文と、強める・弱めるの両方の決まりも、この前に入れました。また、途中で止めず、最後まで作らせています。両方に足した上積みは、あるとは言えませんでした。題にある数字や語だけの箱は 26% で、依頼文だけの 5% から 20 ポイント以上増え、先に決めた線を越えたので、条件の名前を隠して開き直しました。字が重なる、切れるなどで読めないスライドは、依頼文だけと同じ 90 枚中 4 枚でした。この箱が読み手に悪いかは、この見方では分かりません。一度で終わる使い方（claude -p）では、途中で止まれません。`,
      refs: { exp: `${EXP}、18 本。測った文の前半（改行だけ変えた）`, own: '止めて読む形と例は提案（未測定）' },
    });
    const [intro, , ...rest] = DECLARE.split('\n');
    const json = rest.slice(0, rest.indexOf(']') + 1).join('\n').replace(/", "主役"(?!: "主役なし)/g, '",\n   "主役"'); // only the line breaks differ from the measured text
    const fw = 7.7, x2 = X + 8.1, w2 = W - 8.1;
    s.addShape(SH.RECTANGLE, { x: X, y: 1.95, w: fw, h: 4.14, fill: { color: K.codeBg }, line: { color: K.line, width: 0.75 }, objectName: 'code' });
    L.T(s, intro, { x: X + 0.2, y: 2.03, w: fw - 0.4, h: 0.6, fontSize: 14, margin: 0 });
    const runs = json.split(/("主役": "[^"]*")/).flatMap((t) => {
      const m = t.match(/^("主役": ")(.*)(")$/);
      return m ? [{ text: m[1] }, { text: m[2], options: { bold: true } }, { text: m[3] }] : [{ text: t }];
    });
    L.T(s, runs.map((t) => ({ options: {}, ...t })), { x: X + 0.2, y: 2.63, w: fw - 0.4, h: 3.35, fontSize: 14, lineSpacingMultiple: 1.43, fontFace: MONO, margin: 0 });
    small(s, [{ text: '書き方の 3 行も入った全文は、' }, { text: 'prompts/declare.md', options: { hyperlink: { url: `${REPO}prompts/declare.md` }, color: K.link } }, { text: ' から' }], { x: X, y: 6.14, w: fw, h: 0.32, valign: 'middle' });
    cap(s, '作らせる前に、人が読む問い', { x: x2, y: 1.95, w: w2 });
    L.T(s, '主役が、題の結論か', { x: x2, y: 2.32, w: w2, h: 0.4, fontSize: 18, bold: true, color: K.ink, margin: 0, valign: 'middle' });
    rule(s, x2, 2.95, w2);
    cap(s, '直す例', { x: x2, y: 3.1, w: w2 });
    [['題', '問い合わせは 4 か月で\n半分になった', 0.62], ['AI が書いた主役', '4 か月', 0.34]].reduce((y, [k, v, h]) => {
      small(s, k, { x: x2, y, w: w2, h: 0.3, valign: 'middle' });
      L.T(s, v, { x: x2, y: y + 0.3, w: w2, h, fontSize: 16, color: K.ink, margin: 0, valign: 'middle' });
      return y + 0.3 + h + 0.14;
    }, 3.45);
    small(s, '人が直した主役', { x: x2, y: 5.2, w: w2, h: 0.3, valign: 'middle' });
    L.T(s, '240→120', { x: x2, y: 5.48, w: w2, h: 0.5, fontSize: 28, bold: true, color: K.machine, margin: 0, valign: 'middle' });
  }

  // 直させ方 4 つの横棒と、頼む文。主役は 59%
  {
    const ASK = '題（スライドのタイトル）で言っていることが、いちばん目立つように直してください。いまのスライドで、枚ごとにいちばん目立つ印がどこに付いているかを調べた結果が check.txt にあります。読んでから直してください。';
    const s = L.content('もう作った資料は、目立つ所の一覧を渡して直させる', {
      lead: '参考（先に決めた判定ではない）。作ったコードと元の文書がある 18 本を、4 通りで直させた',
      notes: `もう作った資料を直させる形です。依頼文だけで作った 18 本を、4 通りの頼み方で直させました。「見直して」とだけ頼むと、題と合う割合は 35% が 36% になっただけです。題に合わせてと頼むと 47%、画像も渡すと 48%、チェックが出した目立つ所の一覧を渡すと 59% でした。位置の癖を引いた値を、同じ元の資料どうしで比べると、一覧を渡した形は 18 本のうち 16 本で上がり、2 本で下がっています。先に決めた判定ではないので、参考です。渡した一覧は、スライドごとに、いちばん目立つ所を並べた文です。題と合っているかまでは書いてありません。check_focus.py は、focus.json の無いフォルダで流すと、この一覧を出します。focus.json があるときは、--focus none を足してください。Mac や Linux では python3 と打ちます。書き出しの文字が化けるときは、AI に流させて check.txt に保存させてください。測ったときは、元の文書と、資料を作ったコードも同じフォルダに置きました。6 枚のまま、伝えている内容は変えないように、とも頼んでいます。コードの無い .pptx だけを渡した形は測っていません。位置だけで選んでも合う分は、12〜18% です。貼る文を渡して直させた形も、測っていません。直した後も 4 割ほどは題と合わないので、${L.page('題を隠し、最初に')} 枚目の手順で、1 枚ずつ見てください。`,
      refs: { exp: '直させ方を比べた実験（2026-12）。Claude Opus 5.6、18 本ずつ' },
    });
    L.figure(s, 'bars');
    cap(s, '頼み方ごとの、題と合う割合', { x: X, y: 1.95, w: 6.6 });
    const bx = X + 2.75, bw = 2.9;
    [['直す前', 35], ['「見直して」だけ', 36], ['「題に合わせて」と頼む', 47], ['題に合わせて＋画像', 48], ['題に合わせて\n＋目立つ所の一覧', 59]].forEach(([n, v], i) => {
      const on = i === 4, c = 2.58 + i * 0.56 + (on ? 0.16 : 0);
      L.T(s, n, { x: X, y: c - (on ? 0.36 : 0.22), w: 2.65, h: on ? 0.72 : 0.44, fontSize: 16, bold: on, color: on ? K.machine : K.ink, margin: 0, valign: 'middle' });
      rect(s, bx, c - 0.17, (bw * v) / 59, 0.34, on ? K.machine : K.machineMid);
      L.T(s, `${v}%`, { x: bx + (bw * v) / 59 + 0.12, y: c - (on ? 0.36 : 0.22), w: 1.3, h: on ? 0.72 : 0.44, fontSize: on ? 36 : 16, bold: on, color: on ? K.machine : K.ink, margin: 0, valign: 'middle' });
    });
    const x2 = X + 7.3, w2 = W - 7.3;
    cap(s, '一覧を渡したときの、頼む文', { x: x2, y: 1.95, w: w2 });
    s.addShape(SH.RECTANGLE, { x: x2, y: 2.32, w: w2, h: 1.62, fill: { color: K.codeBg }, line: { color: K.line, width: 0.75 }, objectName: 'code' });
    L.T(s, ASK, { x: x2 + 0.2, y: 2.4, w: w2 - 0.4, h: 1.46, fontSize: 14, margin: 0, valign: 'middle' });
    cap(s, 'check.txt の作り方（focus.json の無いフォルダで）', { x: x2, y: 4.08, w: w2 });
    s.addShape(SH.RECTANGLE, { x: x2, y: 4.44, w: w2, h: 0.5, fill: { color: K.codeBg }, line: { color: K.line, width: 0.75 }, objectName: 'code' });
    L.T(s, 'python check_focus.py deck.pptx > check.txt', { x: x2 + 0.12, y: 4.44, w: w2 - 0.2, h: 0.5, fontSize: 14, fontFace: MONO, margin: 0, valign: 'middle' });
    small(s, `check_focus.py の置き場所は ${L.page('チェックは、書いた主役が')} 枚目`, { x: x2, y: 5.0, w: w2, h: 0.32, valign: 'middle' });
    rule(s, X, 5.42, W);
    say(s, two(`直した後も 4 割ほどは題と合わないので、${L.page('題を隠し、最初に')} 枚目の手順で 1 枚ずつ見る`, '一覧で直すと 1 本 1.5 分、0.53 ドル（定価）。コードの無い .pptx だけを渡した形は測っていない'), { y: 5.55, h: 0.75 });
  }
};
