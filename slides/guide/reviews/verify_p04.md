# p04 の数と主張の出どころ（ケーススタディのファイル名で書く。2026-12-30 に突き合わせた）

| 枚 | 面・ノートの数や主張 | 出どころ | 結果 |
| --- | --- | --- | --- |
| 28 | コマンドと出力 5 行 | runs/ask/ask-declare-proposal-opus-r1-1 の deck.pptx・focus.json を、ガイドの `.tmp/p04/demo/` に写して tools/check/check_focus.py を流した（.venv の Python 3.14.6、終了コード 1）。`out.txt` の 2・5 枚目と最後の行。3・4・6 枚目の行を省いた | 一致 |
| 28 | Python 3.11 以上だけ、追加のパッケージなし、描かない | tools/check/README.md。Python 3.11 そのものと Linux では流していない | 一致 |
| 28 | 108 件、109 件、誤検出 0 | results/audit-check.md「見本」の表（108/108、109/109） | 一致 |
| 28 | 監査の見本は、コードを見ていない別の AI が定義から作った | results/audit-check.md の冒頭 | 一致 |
| 28 | 差は 10 以上が印、終了コード 0・1・2 | design/rules.md「印の強さ」、tools/check/README.md | 一致 |
| 28 | この 2 枚目で、AI の目は 3 回とも題の証拠 | runs の look.json から bench/extra.py と同じ数え方で 1 枚ずつ出した（hit = 1.0） | 一致 |
| 29 | 47 枚中 1 枚 | results/extra.md「配るチェックと、最初に目が行く所」：題の証拠と違う、指摘なし 46＋指摘あり 1 | 足し算 |
| 29 | 99%（220/222）、15%（7/46） | 同じ表の「指摘なし」の行。分母が 46 なのは、指摘ありの 1 枚が別の行（0/1）だから | 一致 |
| 29 | 227 枚（222＋5）、主役を書かせた 4 条件 | 同じ表。条件は、頼み方の「主役を先に」18 本・「チェックを返す」18 本、公式スキル 9 本、自作のスキル 18 本（bench/extra.py の対象。274 枚で一致） | 一致 |
| 29 | 割れた枚と主役なしを除く | results/extra.md の同じ節の説明 | 一致 |
| 30 | 画像・SmartArt・グラデーションと模様は件数だけ、グラフの中の字は見ない、枠線は「印が無い」 | tools/check/README.md | 一致 |
| 30 | 調べられない物があっても「指摘 0 件」、終了コード 0 | audit/check/cases/unknown-picture・unknown-smartart に流した | 一致 |
| 30 | 枠線は「主役に印が無い」、帯は、役の色に無いと「競う所がある」、書くと消える | audit/check/cases/bad-border-only・bad-role-other・ok-brand-band-1 に流した | 一致 |
| 30 | 枠線は見本 6 枚の全部で AI が選んだ | results/calib.md「印の種類」赤い枠 3 枚＋3 枚、100% | 一致 |
| 30 | 赤い帯の見本 3 枚で、AI が主役を選んだのは 1 枚 | results/calib.md「下地」33%（表 100・箱 0・箇条書き 0） | 一致 |
| 31 | 誤検出 109 件中 0 | results/audit-check.md | 一致 |
| 31 | 指摘の出た 6 枚のうち 5 枚は、AI の目が題の証拠 | results/extra.md「全部、指摘あり」83%（5/6）。1 枚ずつも出した。種類は、競う所 3、主役が見つからない 2、印が無い 1。見つからない 2 枚は、どちらも 5 枚の側 | 一致 |
| 31 | 67%（450/675）、40%（255/637）、52%（63/120） | results/extra.md「書いた主役が無い資料」 | 一致 |
| 31 | チェックを返す 18 本と、主役を先に 18 本の差は決められない | results/summary.md B-4（−0.04、−0.12〜0.04） | 一致 |
| 31 | 10 本、8 割、3 段 | 本ガイドの提案。測っていない | 提案と書いた |
| 32 | Stop は返事を終えるたびに動き、利用者が止めたときは動かない。終了コード 2 で続行し、stderr が理由になる。道具を使わずに 8 回続くと打ち切る | https://code.claude.com/docs/en/hooks の「Stop」「Stop input」「Stop decision control」（2026-12-30 に開いた） | 一致 |
| 32 | systemMessage は利用者に見える、args があると直接起動 | 同じ文書の JSON output、Command hook fields（同日） | 一致 |
| 32 | settings の env は、会話と、そこから起動する物に渡る | https://code.claude.com/docs/en/settings-reference の索引の env の行、https://code.claude.com/docs/en/env-vars（同日） | 一致 |
| 32 | 面の設定が動く | ガイドの `.tmp/p04/hook/` で Claude Code 2.1.358（Windows、Haiku）を動かした。FOCUS_LIMIT 0：終了コード 0 で systemMessage に指摘 2 件。1：終了コード 2 で 1 回戻り、直って終わった。面の JSON と、動かした設定が同じ値かも比べた | 一致 |
| 32 | 既定は 2 回。会話が始まった後の .pptx で、同じフォルダに focus.json がある物 | tools/hook/stop_focus.py の冒頭と本体 | 一致 |
| 32 | hook での効き目は未測定 | results/ に該当なし。動くことの確かめは runs/checks/hook-*.json の 2 本だけ | 一致 |

## 自己点検

| 枚 | この 1 枚から言える 1 文 | 題を隠して最初に目が行く所 | 直したこと |
| --- | --- | --- | --- |
| 27 | 書いた主役の強さはチェック、主役の正しさは人 | （扉） | — |
| 28 | この 1 行で、主役より目立つ所が分かる | コマンド | 出力の行間、枠の下の空き |
| 29 | 主役の選び間違いは、チェックでは見つからない | 47 枚中 1 枚 | 構成の 2×2 を、四角 47 個の並びに変えた |
| 30 | 画像と SmartArt は、人が見る | 画像の中の字、SmartArt の 2 行 | 太字を 4 つから 2 つに減らした |
| 31 | まず知らせるだけにして、数えてから止める | 1 知らせる | リードの言い過ぎを弱めた |
| 32 | Stop hook に置けば、毎回動く | "Stop" の行 | 設定のはみ出し、ファイルの置き場所を面に足した |
