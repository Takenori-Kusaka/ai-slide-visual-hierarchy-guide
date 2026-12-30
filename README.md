# AI に作らせるスライドの主役（ガイド）

Claude Code などの AI に PowerPoint の資料（`.pptx`）を作らせている開発者に向けた、根拠つきのスライド資料です（58 枚、2026 年 12 月時点）。いちばん目立つ所を、題（スライドのタイトル）で言っていることに合わせるには、AI にどう頼み、何をチェックに任せ、何を人が見るかを扱います。デザインの知識は前提にしません。

- Web 版（発表者ノートつき）：<https://takenori-kusaka.github.io/ai-slide-visual-hierarchy-guide/>
- スライド（PDF）：[slides/ai-slide-visual-hierarchy-guide.pdf](slides/ai-slide-visual-hierarchy-guide.pdf)
- スライド（PowerPoint、発表者ノートつき）：[slides/ai-slide-visual-hierarchy-guide.pptx](slides/ai-slide-visual-hierarchy-guide.pptx)
- 実測と、貼る文・チェック・hook：[ai-slide-visual-hierarchy-casestudy](https://github.com/Takenori-Kusaka/ai-slide-visual-hierarchy-casestudy)

## 結論

- どこを目立たせるかを決めた約 600 字の文を、依頼文の後ろに貼ると、題と合うスライドは 35% から 78% に増えました（Claude Opus 5.6、36 本と 18 本）。作る時間と費用は増えていません
- この差の全部が、文の効き目とは言えません。採点の指示と文の分け方が似ているからです。いちばん厳しく数え直すと 33% と 42% で、差があるとは言えません
- 大きさや色の細かい決まりを足しても、この文だけより良いとは決められませんでした。先に足さなくてかまいません
- 文を渡しても、6 枚の資料 1 本に 1 枚ほどは外れます。書かせた主役が題と違っていても、チェックはほぼ気づきません。最後に、人が題を隠して全部のスライドを見ます

急ぐなら、貼る文の全文（[prompts/where.md](https://github.com/Takenori-Kusaka/ai-slide-visual-hierarchy-casestudy/blob/main/prompts/where.md)）を依頼文の後ろに貼り、46 枚目の見方で確かめてください。困りごとから開くスライドを選ぶなら、7 枚目の表です。

## 限界（使う前に読んでほしいこと）

- **人の目では測っていません。** 最初に目が行く所も、題の言うことを示す所も、別の AI（Claude Sonnet 5.6）が選びました
- 文を足して測ったのは、架空の文書 3 つから作った 6 枚の資料だけです。長い資料、会社のテンプレート、映して話す資料では測っていません
- 文は、依頼文の後ろに付けて測りました。`CLAUDE.md` やスキルの中に書いた形は測っていません
- 「提案」と書いた所は、効果を測っていません。製品の機能は、2026 年 12 月に公式の文書で確かめました

## リポジトリの中身

| 場所 | 中身 |
| --- | --- |
| `slides/` | 書き出した PDF と PowerPoint |
| `slides/guide/` | スライドの原稿（Part ごと）、用語表、点検の記録 |
| `research/` | 計画、判断の記録、調査のメモ、点検のまとめ。途中の記録なので、スライドと違う所はスライドが正しいです。公開の前の履歴は含めていないので、記録にあるコミットの番号の一部は開けません |
| `docs/` | Web 版（GitHub Pages 用） |
| `scripts/`、`brand/`、`lint/`、`docs-src/`、`tools/` | スライドを組み立てて調べる道具 |

文字の大きさ・行間・余白・揃え・色の決まりの置き場所は、前の回の [ai-slide-layout-basics-guide](https://github.com/Takenori-Kusaka/ai-slide-layout-basics-guide) にあります。この資料では繰り返しません。`tools/` の Web 版のスクリプトは [harness-release-gate-guide](https://github.com/Takenori-Kusaka/harness-release-gate-guide) から複製しました。

## 出発点にした本

藤田尚俊『パワーポイントスライドデザインのセオリー［改訂新版］』技術評論社、2023 年（ISBN 978-4-297-13835-6）。人が PowerPoint の画面で資料を作るための本で、AI に渡すための本ではありません。このガイドは本の要約ではなく、本の考えを問い直し、いまの AI で測った結果を書いています。本の本文と図版は、このリポジトリに含めていません。

## 生成 AI の利用

生成 AI（Claude Code）を使って、調査・実験・執筆をしました。点検にも、書いたのとは別の AI を使いました。

## ライセンス

文章とスライドは CC BY 4.0（引用部分を除く。[LICENSE-CONTENT.md](LICENSE-CONTENT.md)）、コードは MIT（[LICENSE](LICENSE)）です。
