// Part 5：どう目立たせるか。事実の出どころは reviews/verify_p05.md。
export default (L) => {
  const { K, SH } = L;
  const { x: X, w: W } = L.LAYOUT;
  const cap = (s, text, o) => L.T(s, text, Object.assign({ fontSize: 14, bold: true, color: K.muted, margin: 0, h: 0.32, valign: 'middle' }, o));
  const two = (a, b) => [{ text: a, options: { breakLine: true } }, { text: b, options: { fontSize: 14, color: L.HEX.muted } }]; // the action, then what to know about it
  const small = (s, text, o) => L.T(s, text, Object.assign({ fontSize: 14, color: K.muted, margin: 0 }, o));
  const mid = (s, text, o) => L.T(s, text, Object.assign({ fontSize: 14, color: K.ink, margin: 0, valign: 'middle' }, o));
  const act = (s, y, text) => { rule(s, X, y, W); L.T(s, text, { x: X, y: y + 0.12, w: W, h: 0.7, fontSize: 16, color: K.ink, margin: 0 }); };
  const rect = (s, x, y, w, h, color) => s.addShape(SH.RECTANGLE, { x, y, w, h, fill: { color }, line: { color, width: 0 } });
  const frame = (s, x, y, w, h, color, width = 0.75) => s.addShape(SH.RECTANGLE, { x, y, w, h, fill: { type: 'none' }, line: { color, width } });
  const rule = (s, x, y, w, h = 0) => s.addShape(SH.LINE, { x, y, w, h, line: { color: K.line, width: 0.75 } });
  const CAL = '見本で確かめた実験（2026-12）。見たのは Claude Sonnet 5.6';

  L.section(`Part ${L.no()} どう目立たせるか`);
  L.divider(`PART ${L.no()}`, 'どう目立たせるか',
    '大きさか色で、はっきり差を付ける。\n付けるのは 1 か所だけにして、横に 1 行書き足す',
    ['字は、何倍にすればよいの', '太字だけで足りるの', '強調の色は、何か所までよいの', '強めるのと弱めるの、どちらで直すの'],
    'この Part では、主役を決めた後の、目立たせ方を見ます。最初の 3 枚は、答えの分かっている見本で確かめた結果です。大きさの差、印の種類、印の数を 1 つずつ変えて、AI が主役を選ぶかを見ました。見本の数は 3 枚から 12 枚と少なく、字も意味の無いものに置き換えています。続く 2 枚で、主役を強めるか周りを弱めるか、弱めるときにどこまで薄くしてよいかを見ます。最後の 2 枚は、横に書き足す 1 行と、自分のスライドを直す順番です。この 2 枚は、測った結果ではなく提案です。');

  // 大きさの比と、選ばれた割合。主役は 1.35 倍の点
  {
    const s = L.content('字の大きさで差を付けるなら、1.35 倍を目安にする', {
      lead: '見本 12 枚ずつを、AI に 3 回見せた。字は意味の無いものに置き換えてある',
      notes: '答えの分かっている見本で、主役の字を、2 番目に大きい字の何倍にすれば AI が主役を選ぶかを見ました。1 つの倍率につき 12 枚を 3 回、合わせて 36 回です。1.2 倍では 36 回中 30 回、1.35 倍から上は 36 回とも主役でした。1.0 倍は大きさに差が無いので、42% は、ほぼ偶然の分です。競う字が 1 つの見本と 4 つの見本を、半分ずつ合わせています。12 枚と少なく、人の目でもないので、1.35 という数は目安として使ってください。人の実験では、画面の語から大きいほうを選ぶ正答が、差 20〜25% の所で頭打ちになりました。頭打ちを調べたのは、40 人の実験です。ただし、見比べて当てる課題なので、最初に目が行くかとは別です。「主役を強める」の決まりには、1.2 倍以上と書きました。1.35 倍と書いて頼んだ形は、測っていません。表の中では、大きさを変えると行の高さや桁がそろわなくなるので、太字と色を使います。',
      refs: { exp: `${CAL}`, doc: 'Alexander ほか 2018' },
    });
    L.figure(s, 'plot');
    cap(s, 'AI が主役を選んだ割合（横は、主役の字が 2 番目に大きい字の何倍か）', { x: X, y: 1.95, w: 7.8 });
    const px = (r) => X + 0.6 + (r - 1) * 6.4, py = (v) => 5.0 - v * 0.0185;
    rule(s, X, 5.0, 7.6);
    [[1, 42], [1.1, 69], [1.2, 83], [1.35, 100], [1.5, 100], [2, 100]].forEach(([r, v]) => {
      const on = r === 1.35, d = on ? 0.4 : 0.2;
      s.addShape(SH.OVAL, { x: px(r) - d / 2, y: py(v) - d / 2, w: d, h: d, fill: { color: on ? K.machine : K.machineMid }, line: { color: on ? K.machine : K.machineMid, width: 0 } });
      if (!on) mid(s, `${v}%`, { x: px(r) - 0.31, y: py(v) + 0.13, w: 0.62, h: 0.3, align: 'center' });
      mid(s, r.toFixed(r === 1.35 ? 2 : 1), { x: px(r) - 0.31, y: 5.05, w: 0.62, h: 0.3, align: 'center', bold: on, color: on ? K.machine : K.ink });
    });
    L.T(s, '1.35 倍で 100%', { x: px(1.35) - 1.6, y: 2.4, w: 3.2, h: 0.48, fontSize: 26, bold: true, color: K.machine, margin: 0, align: 'center', valign: 'middle' });
    rule(s, 8.6, 1.95, 0, 3.4);
    cap(s, '14pt の字と比べた大きさ（実寸）', { x: 8.9, y: 1.95, w: 3.8 });
    [[14, '14pt', '競う字'], [17, '17pt', '約 1.2 倍'], [19, '19pt', '約 1.35 倍']].forEach(([pt, n, d], i) => {
      const y = 2.55 + i * 0.85;
      mid(s, '341件', { x: 8.9, y, w: 1.1, h: 0.5, fontSize: pt });
      mid(s, n, { x: 10.15, y, w: 0.8, h: 0.5 });
      small(s, d, { x: 11.05, y, w: 1.65, h: 0.5, valign: 'middle' });
    });
    act(s, 5.55, two('手で直すときは、主役の字を、題を除くほかの字の 1.35 倍以上にする。表の中は、太字と色を使う', '貼る文には入っていない。1.35 倍と AI に頼んだ形は測っていない'));
  }

  // 印の種類。主役は、負けた 2 つの割合
  {
    const s = L.content('太字だけ、紺の字だけでは、大きい黒い字に負けることがある', {
      lead: '14pt の主役に印を付けて、17pt の黒い字と並べた見本。6 枚ずつ',
      notes: '印の種類だけを変えた見本です。主役は 14pt、競う字は 1.2 倍の 17pt の黒い字で、1 種類につき 6 枚を 3 回、合わせて 18 回見せました。紺の字は 18 回中 5 回、太字だけは 13 回しか、主役が選ばれませんでした。赤い字、太字と赤、薄い塗り、濃い塗り、赤い枠は、18 回とも主役です。赤い字だけでも負けませんでしたが、色だけに頼ると、白黒の印刷や、色を見分けにくい人には届きません。Web の標準 WCAG 2.2 の 1.4.1 も、色だけを情報の手がかりにしないよう求めています。だから、太字と組にする勧めにしました。太字だけは、競う字が 1 つの 3 枚で 44%、4 つの 3 枚で 100% と割れました。枚数が少ないので、72% という値そのものは当てにしないでください。人の実験では、意味の無い欧文の中から印の付いた語を探すとき、太字と赤い字に有意な差は出ていません。45 人の結果です。同じ大きさの字の中から探す課題なので、大きい字と競う場面とは条件が違います。太字と赤の組にも限りがあり、黒い字が 1.5 倍で 67%、2 倍で 0% まで下がりました。こちらは 3 枚ずつです。',
      refs: { exp: `${CAL}`, doc: 'WCAG 2.2 の 1.4.1、Strobelt ほか 2016', own: '組にする形は提案' },
    });
    L.figure(s, 'versus');
    cap(s, 'AI が主役を選んだ割合（意味の無い字、3 回ずつ）', { x: X, y: 1.95, w: 6.4 });
    [['紺の字だけ', '28%', { color: K.machine }], ['太字だけ', '72%', { bold: true }]].forEach(([n, v, look], i) => {
      const y = 2.5 + i * 1.05;
      mid(s, n, { x: X, y, w: 1.5, h: 0.8, fontSize: 16 });
      mid(s, '341件', Object.assign({ x: X + 1.65, y, w: 0.8, h: 0.8 }, look));
      small(s, '対', { x: X + 2.5, y, w: 0.4, h: 0.8, valign: 'middle' });
      mid(s, '528件', { x: X + 2.95, y, w: 1.0, h: 0.8, fontSize: 17 });
      L.T(s, v, { x: X + 4.2, y, w: 1.9, h: 0.8, fontSize: 40, bold: true, color: K.machine, margin: 0, valign: 'middle' });
    });
    small(s, '色だけにもしない。白黒の印刷と、色を見分けにくい人には、\n太字が手がかりになる', { x: X, y: 4.65, w: 6.4, h: 0.65, color: K.ink });
    rule(s, 7.3, 1.95, 0, 3.35);
    cap(s, 'ほかの 5 種類は、どれも 100%（色はこの資料の色）', { x: 7.65, y: 1.95, w: 5.05 });
    [['赤い字', { color: K.danger }], ['太字＋赤', { color: K.danger, bold: true }], ['薄い塗り', { fill: { color: K.warnSoft } }], ['濃い塗りに白い字', { fill: { color: K.ink }, color: K.paper }], ['赤い枠', { line: { color: K.danger, width: 2.25 } }]].forEach(([n, look], i) => {
      const y = 2.5 + i * 0.57;
      mid(s, n, { x: 7.65, y, w: 2.3, h: 0.44 });
      mid(s, '341件', Object.assign({ x: 10.1, y: y + 0.05, w: 0.72, h: 0.34, align: 'center' }, look));
    });
    act(s, 5.5, two('太字と強調の色を組にする。別の所に大きい黒い字があれば、小さくする', '組にしても、黒い字が 1.5 倍なら 67%、2 倍なら 0% に下がった（3 枚ずつ）'));
  }

  // 同じ印の数。主役は 5 か所の 0%
  {
    const s = L.content('強調の色は、1 枚に 1 か所だけにする', {
      lead: '同じ赤が何か所もあると、どれが主役かを色で示せない',
      notes: `同じ赤い太字を、1 枚に何か所付けたかだけを変えた見本です。そのうちの 1 か所を、作る側が主役と決めておきました。1 か所なら 3 枚を 3 回見せて全部が主役、5 か所では 1 回も主役が選ばれませんでした。ただし、きれいに下がってはいません。2 か所は 33%、3 か所は 67% で、順が逆です。1 種類に 3 枚しか無いので、割合は 1 枚で大きく動きます。同じ印が並べば、当てずっぽうでも、1÷か所の数だけは当たります。5 か所の偶然の目安は 20% で、0% がそれより低いとまでは言えません。1 か所の 100% も、赤が 1 つなら当たり前の値です。この見本からは、何か所までよいかは言えません。同じ印が増えると、どれが主役かの手がかりが無くなる、という理由で 1 か所を勧めています。藤田さんの本は 2023 年の版の 4-03 で、いちばん目を引く色は 1 か所が理想、多くても 3 か所くらいと書いています。人が画面で作る前提の目安です。このガイドは、迷わないように 1 か所と決めました。測って出した線ではありません。${L.page('色や塗りが')} 枚目の 4 か所は、薄い塗りなども入れた、直し始める目安です。`,
      refs: { exp: `${CAL}`, doc: '藤田 2023、4-03' },
    });
    L.figure(s, 'minis');
    const val = ['341件', '528件', '167件', '702件', '459件', '236件'], w = 4.6, h = 2.1;
    [['1 か所：459件 を見せたいと分かる', X, [4]], ['5 か所：どれを見せたいのか分からない', X + 6.3, [0, 1, 2, 4, 5]]].forEach(([t, x, red], i) => {
      L.T(s, t, { x, y: 1.95, w: 5.8, h: 0.4, fontSize: i ? 14 : 18, bold: true, color: i ? K.muted : K.machine, margin: 0, valign: 'middle' });
      frame(s, x, 2.45, w, h, i ? K.line : K.machine, i ? 0.75 : 2.25);
      val.forEach((v, k) => mid(s, v, { x: x + 0.2 + (k % 3) * 1.4, y: 2.65 + Math.floor(k / 3) * 0.9, w: 1.4, h: 0.8, fontSize: 20, align: 'center', bold: red.includes(k), color: red.includes(k) ? K.danger : K.ink }));
    });
    small(s, '絵は例。別の見本では、5 か所にすると、AI は主役を 1 回も選ばなかった。\nただ、2 か所と 3 か所では順が逆に出た。3 枚ずつと少なく、何か所までよいかは言えない', { x: X, y: 4.75, w: W, h: 0.62 });
    act(s, 5.55, two('できたスライドで、強調の色が 2 か所以上にあれば、主役のほかから外す（本ガイドの提案）', '藤田尚俊の本（2023）は、1 か所が理想、多くても 3 か所くらいとしている'));
  }

  // 小さい表：left column / header / rows。look で行の印を渡す
  const mini = (s, x, y, w, rows, o) => {
    const rh = o.rh || 0.38, sz = o.size || 14;
    rows.forEach((r, i) => {
      const main = i === o.main, look = i === 0 ? o.head : main ? o.mark : o.rest;
      const ry = y + i * rh;
      const half = main && o.cell; // the mark sits on the value cell only
      if (look.fill) rect(s, half ? x + w * 0.5 : x, ry, half ? w * 0.5 : w, rh, look.fill);
      r.forEach((t, k) => mid(s, t, { x: x + 0.12 + (k ? w * 0.5 : 0), y: ry, w: w * 0.5 - 0.24 + (k ? 0 : 0.12), h: rh, fontSize: look.size || sz, bold: !!look.bold, color: (!half || k) && look.color ? look.color : K.ink, align: k ? 'right' : 'left' }));
      if (!look.fill) rule(s, x, ry + rh, w);
    });
  };

  // 強めると弱める：同じ表から 2 つの道に分かれる。主役は 87% と 84%
  {
    const s = L.content('強めるか弱めるか迷ったら、先に余計な色を外す', {
      lead: '題と合う割合は 87% と 84% で、どちらがよいかは言えない',
      notes: '貼る文に、主役を強める決まりを足した形と、周りを弱める決まりを足した形です。題と合う割合は、87% と 84% でした。18 本ずつで、数えたスライドは 77 枚と 79 枚です。中身を見ずに位置だけで選んでも、13〜14% は合います。依頼文だけの 35% より高いのですが、この比べは先に決めた判定には入れていないので、参考です。先に決めておいたのは強めると弱めるの比べで、この本数では、差があるとは言えませんでした。貼る文だけでも 78% なので、上がった分を、強めたから、弱めたからとは言えません。悪くなった数もあります。題にある数字や語だけの箱は、依頼文だけの 5% から、強めると 22%、弱めると 21% に増えました。文字の重なりなどの崩れは、強める形で 1 本 0.7 から 1.6 に増え、先に決めた線を越えました。条件を隠して開くと、悪いスライドは 90 枚中 3 枚で、依頼文だけの 4 枚より多くありませんでした。藤田さんの本の 7-03 は、グラフの節で、大事でない所を控えめにする考え方を勧めています。図の表は架空の例です。強める決まりには字を大きくすることも入っていますが、表の中では大きさを変えません。',
      refs: { exp: '頼み方を比べた実験（2026-12）。Claude Opus 5.6、18 本ずつ。どちらも貼る文つき', doc: '藤田 2023、7-03', own: '順番は提案' },
    });
    L.figure(s, 'branch');
    const rows = [['受付', '返答'], ['電話', '2 時間'], ['メール', '9 時間'], ['画面', '4 時間']];
    const tw = 2.7, x2 = 5.1, head = { fill: K.muted, color: K.paper, bold: true };
    cap(s, '題「メールの返答が遅い」の表（架空）', { x: X, y: 2.55, w: 3.6 });
    mini(s, X, 2.97, tw, rows, { main: 2, head, mark: { bold: true }, rest: {} });
    [[2.75, true], [3.75, false]].forEach(([y, up]) => s.addShape(SH.LINE, { x: X + tw + 0.2, y, w: 1.35, h: 0.75, flipV: up, line: { color: K.muted, width: 1.75, endArrowType: 'triangle' } }));
    s.addShape(SH.LINE, { x: x2, y: 3.6, w: X + W - x2, h: 0, line: { color: K.line, width: 0.75 } });
    [['主役を強める', '題の証拠に、\n太字と色を組で付ける', 1.95, 87, { head, mark: { bold: true, color: K.danger }, rest: {}, cell: true }],
      ['周りを弱める', '見出しの行の\n塗りを外す', 3.73, 84, { head: { bold: true }, mark: { bold: true }, rest: {} }]].forEach(([n, d, y, v, look]) => {
      mini(s, x2, y, tw, rows, Object.assign({ main: 2 }, look));
      mid(s, n, { x: 8.2, y: y + 0.18, w: 2.4, h: 0.45, fontSize: v === 84 ? 22 : 16, bold: true, color: v === 84 ? K.machine : K.ink });
      small(s, d, { x: 8.2, y: y + 0.76, w: 2.4, h: 0.65 });
      L.T(s, `${v}%`, { x: 10.7, y: y + 0.25, w: 2.0, h: 1.0, fontSize: 20, color: K.ink, margin: 0, align: 'right', valign: 'middle' });
    });
    act(s, 5.5, `色の付いた小見出しと箱から弱める（${L.page('外れたとき、')} 枚目）。表の見出し行の塗りは、テンプレートで外す`);
  }

  // 薄くする限度。主役は境の色 #767676
  {
    const s = L.content('薄くする字も、白い背景では #767676 までにする', {
      lead: 'コントラスト比（字と背景の明るさの差。1〜21）を、4.5 以上に保つ',
      notes: '周りを弱めるために字を薄くするときの、限度です。Web の標準 WCAG 2.2 の 1.4.3 は、レベル AA で、ふつうの字に 4.5 対 1 以上のコントラスト比を求めています。18pt 以上の字と、14pt 以上の太字は、3 対 1 でよいという例外があります。日本語では、これと同じくらいに見える大きさ、とされています。スライド専用の標準ではありませんが、目安に使えます。白い背景に置く灰色では、#767676 がちょうど境で、4.54 です。1 段薄い #777777 は 4.48 で、四捨五入せずに見るので届きません。背景に色が付くと、同じ字の比は下がります。このガイドの淡い背景では、#767676 は 4.35 で足りません。表の行や箱を塗ったら、その塗りの色で計算し直してください。比は、標準の式を使って手元で計算しました。灰色の見本も淡い背景に置いているので、書いてある比は、白い背景に置いたときの値です。結論を変える条件は、読める濃さでも薄い字にはしないでください。',
      refs: { doc: 'WCAG 2.2 の 1.4.3（レベル AA、2026-12-30 確認）', own: '比は標準の式で計算' },
    });
    L.figure(s, 'ladder');
    cap(s, '灰色の字を白い背景に置いたときの、コントラスト比', { x: X, y: 1.95, w: 6.9 });
    [[X, 1.25, K.faint, '#BDC1C9', '1.80'], [X + 1.35, 1.25, '999999', '#999999', '2.85'], [X + 2.8, 2.05, '767676', '#767676', '4.54'], [X + 4.95, 1.25, K.muted, '#686C75', '5.26']].forEach(([x, w, c, n, v], i) => {
      const on = i === 2, h = on ? 1.35 : 0.8;
      rect(s, x, 4.0 - h, w, h, c);
      mid(s, n, { x, y: 4.08, w, h: 0.34, fontSize: on ? 22 : 14, bold: on, color: on ? K.machine : K.ink });
      L.T(s, v, { x, y: 4.42, w, h: 0.6, fontSize: 16, bold: on, color: on ? K.machine : K.ink, margin: 0, valign: 'middle' });
    });
    s.addShape(SH.LINE, { x: X + 2.7, y: 2.45, w: 0, h: 2.85, line: { color: K.machine, width: 1.5, dashType: 'dash' } });
    small(s, '4.5 に届かない', { x: X, y: 5.02, w: 2.6, h: 0.3, valign: 'middle' });
    small(s, '4.5 以上', { x: X + 2.8, y: 5.02, w: 2.7, h: 0.3, valign: 'middle' });
    rule(s, 7.05, 1.95, 0, 3.35);
    cap(s, '背景が変わると、届く灰色も変わる', { x: 7.3, y: 1.95, w: 5.4 });
    const r = (t) => ({ text: t, options: { align: 'right' } });
    const p = (t) => ({ text: t, options: { bold: false } });
    L.table(s, [['背景の色', r('#767676 の比'), r('ここまで')],
      [p('白 #FFFFFF'), r('4.54'), r('#767676')],
      [p('淡い背景 #FBFAF5'), r('4.35'), r('#737373')],
      [p('薄い灰 #F2F2F2'), r('4.06'), r('#6E6E6E')],
      [p('薄い青 #E9EDF5'), r('3.87'), r('#6B6B6B')]], { x: 7.3, y: 2.4, w: 5.4, colW: [2.2, 1.8, 1.4], fontSize: 14, rowH: 0.54 });
    act(s, 5.5, '表の行や箱を塗ったら、その塗りの色で計算し直す。\n18pt 以上と、14pt 以上の太字は、3 以上でよい（日本語は同じくらいに見える大きさ）');
  }

  // 書き足す 1 行。主役は右の 1 行
  {
    const s = L.content('色を付けるだけでなく、横に「だから何か」を 1 行書く', {
      lead: '割合や目標の値を足した後の、もう 1 つの手。提案で、効果は測っていない',
      notes: '主役に色を付けた後、その横に「だから何か」を 1 行書く、という提案です。図は架空の数字です。左は、7 月の棒に、色と変化の値を付けただけ。右は、同じ棒の横に、読んだ人が決めることにつながる 1 行を足しました。376 人に、3 種類の印のどれかを付けた棒グラフを見せた実験では、棒の色を変えただけでは、読み手の判断が変わったと言えませんでした。同じ色を濃くした印は目立たせきれなかった、と著者は書いています。灰色の中で赤くした印でも、同じでした。判断が変わったのは、枠と傾向の線を描き足した印です。文字を書き足した実験ではありません。24 人の別の実験では、主張の題と 1 色の強調と注釈をまとめて付けると、狙った結論を書く見込みが、余計な線や色を減らしただけの図の約 2.5 倍になりました。3 つを一度に変えたので、どれが効いたかは分かりません。どちらもグラフでの結果です。題と同じことを、もう一度書かないでください。題を 2 回読ませるだけになります。',
      refs: { doc: 'Xiong Bearfield ほか 2024、Ajani ほか 2022', own: '図は架空の例' },
    });
    L.figure(s, 'bars');
    const chart = (x, main) => {
      [['4 月', 120], ['5 月', 118], ['6 月', 121], ['7 月', 204]].forEach(([n, v], i) => {
        const bx = x + i * 0.82, h = v * 0.0078, on = i === 3;
        rect(s, bx, 4.55 - h, 0.6, h, on ? (main ? K.machine : K.machineMid) : K.machineSoft);
        mid(s, on ? '121→204' : String(v), { x: bx - 0.4, y: 4.55 - h - 0.32, w: 1.4, h: 0.3, align: 'center', bold: on, ...(on && main ? { color: K.machine, fontSize: 16 } : {}) });
        mid(s, n, { x: bx - 0.1, y: 4.6, w: 0.8, h: 0.3, align: 'center' });
      });
    };
    cap(s, '色と値だけ', { x: X, y: 1.95, w: 4.6 });
    small(s, '題「7 月の問い合わせは 204 件に増えた」（架空）', { x: X, y: 2.27, w: 4.9, h: 0.32, valign: 'middle' });
    chart(X + 0.1);
    rule(s, 5.75, 1.95, 0, 2.95);
    L.T(s, '色と値に、横の 1 行を足す', { x: 6.1, y: 1.88, w: 5.5, h: 0.4, fontSize: 18, bold: true, color: K.machine, margin: 0, valign: 'middle' });
    small(s, '題は同じ。点線は、足した 1 行', { x: 6.1, y: 2.27, w: 4.9, h: 0.32, valign: 'middle' });
    chart(6.2, true);
    s.addShape(SH.RECTANGLE, { x: 9.55, y: 2.95, w: 2.6, h: 0.85, fill: { type: 'none' }, line: { color: K.machine, width: 1.5, dashType: 'dash' } });
    L.T(s, '8 月も続くなら、\n受付が 2 人足りない', { x: 9.75, y: 2.95, w: 2.3, h: 0.85, fontSize: 16, color: K.ink, margin: 0, valign: 'middle' });
    act(s, 5.4, two('主役の横に、読む人が決めることを 1 行書く。元の文書に無い判断は書かせない', '棒グラフを見て判断させた 376 人の実験では、色を変えただけだと、判断が変わったとは言えなかった'));
  }

  // 3 段で直す：この Part の山場。3 段は同じ強さ
  {
    const s = L.content('自分の 1 枚は、外す・1 か所に付ける・書き足す、の順で直す', {
      lead: `題「遅れは B 倉庫だけ多い」の 1 枚を直す（架空の例。順番は本ガイドの提案）`,
      notes: `この Part のまとめです。自分の 1 枚を、3 段で直します。元のスライドでは、表の見出しの行が塗られ、3 行が全部、赤い太字です。題は B 倉庫のことを言っているのに、B 倉庫の行は、ほかの行と同じ強さです。1 段目で、題の証拠でない所の塗りと色を外します。2 段目で、題の証拠の 1 か所だけに印を付けます。ここでは B 倉庫の 12% です。3 段目で、その横か下に、割合や目標の値を書きます。ここでは、ほかの倉庫の 3 倍であることと、目標です。題の言い直しにはしません。外すのを先にしたのは、競う物が残ったまま印を足すと、印が増えるだけになるからです。この順番と、段ごとの効き目は測っていません。直し終えたら、題を手で隠して、最初に目が行く所を見てください。B 倉庫の 12% に行かなければ、まだ強い物が残っています。1 段目に戻ってください。見方は ${L.page('題を隠し、最初に')} 枚目にあります。`,
      refs: { own: '順番は提案。段ごとの効果は測っていない' },
    });
    L.figure(s, 'steps');
    const rows = [['倉庫', '遅れ'], ['A 倉庫', '4%'], ['B 倉庫', '12%'], ['C 倉庫', '4%']];
    const w = 2.35, g = 0.45, w3 = W - 3 * (w + g), y = 2.45, h = 2.75;
    const mark = { fill: K.machine, color: K.paper, bold: true }, plain = { head: { bold: true }, rest: {} };
    const red = { color: K.danger, bold: true };
    [['元のスライド', { head: { fill: K.muted, color: K.paper, bold: true }, mark: red, rest: red }, '見出しの行は塗り。\nほかは全部、赤い太字'],
      ['1　外す', Object.assign({ mark: {} }, plain), '題の証拠でない所の\n塗りと色を外す'],
      ['2　付ける（1 か所）', Object.assign({ mark, cell: true }, plain), '題の証拠のセルだけに\n印を付ける'],
      ['3　書き足す', Object.assign({ mark, cell: true }, plain), '割合や目標の値を足す。\n題の言い直しにしない']].forEach(([n, look, d], i) => {
      const x = X + i * (w + g), on = i === 3, pw = on ? w3 : w;
      L.T(s, n, { x, y: 1.95, w: pw, h: 0.4, fontSize: 16, bold: true, color: i ? K.ink : K.muted, margin: 0, valign: 'middle' });
      frame(s, x, y, pw, h, K.line);
      mini(s, x + 0.15, y + 0.2, pw - 0.3, rows, Object.assign({ main: 2, rh: 0.44 }, look));
      if (on) L.T(s, 'ほかの倉庫の 3 倍。\n目標は 5% 以下', { x: x + 0.15, y: y + 2.0, w: pw - 0.3, h: 0.7, fontSize: 16, color: K.ink, margin: 0, valign: 'middle' });
      else L.arrow(s, x + pw + 0.06, y + h / 2, g - 0.12, 'r', K.muted);
      small(s, d, { x, y: 5.28, w: pw, h: 0.65 });
    });
    act(s, 6.0, `題を隠し、最初に見た所で、題と同じことが言えたら終わり。言えなければ、${L.page('題を隠し、最初に')} 枚目の分け方で直す`);
  }
};
