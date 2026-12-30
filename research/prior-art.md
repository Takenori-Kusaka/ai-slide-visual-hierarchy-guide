# 先行する記事と道具

調べた日：2026-12-30（s03）。検索 4 回（日本語 2、英語 2）。「見つけた範囲では無い」と書き、「無い」とは書かない。s09 の前にもう一度調べる。

| 見つけたもの | 扱っている範囲 | この回との違い |
| --- | --- | --- |
| [pptx-slide-auditor](https://github.com/mohitagw15856/pm-claude-skills)（SKILL.md を全文読んだ） | 画像を見る AI に、題の統一・字の読みやすさ・画像の揃え・余白・グラフの見やすさを点検させる手順。名前は「visual hierarchy」だが、目立つ物と題の一致は項目に無く、伝える中身の点検は範囲の外と断る | 目立つ物と題の一致を測る。ファイルの値で調べる |
| [公式の pptx スキル](https://github.com/anthropics/skills)（2026-11-16 の版を全文） | 「1 枚に伝えることは 1 つ」「1 色を主にする」「題は 36pt 以上で本文と差を付ける」 | 主役を題に合わせる指示は見当たらない。比べる相手として引く |
| [DEV Community のチェックリスト](https://dev.to/maverickframe/presentation-design-checklist-how-to-make-slides-clear-visual-and-decision-ready-4fpa)（検索の抜粋だけ） | いちばん大きい・太い要素が、いちばん大事なことを担っているかを、人が見る項目 | 考え方は同じ。**新しい考えとして書かない。** 測った割合と、機械での確かめ方を足す |
| [SlideAudit](https://arxiv.org/abs/2508.03630)（UIST 2025） | 欠陥の分類と、AI での発見。見られやすさの予想図を使う | 題との一致は数えていない |
| [SlidesGen-Bench](https://arxiv.org/abs/2601.09487)、[PresentBench](https://arxiv.org/abs/2603.07244)（検索の抜粋） | スライド生成の採点の枠組み | 頼み方を変えて、主役がどう変わるかは扱っていない |
| [Claude Code × python-pptx でプレゼン品質チェック](https://aurant-technologies.com/blog/blog-ppt-review/)（1 冊目の回で本文を読んだ） | 許可の無いフォント、語数、重複の枚 | 強弱は扱わない |
| [intern](https://github.com/markusz/intern)（README。専門家レビューで挙がった） | .pptx の揃え・フォント・重複の題を、規則で調べるコマンド | 目立つ所と題の一致は、README には見当たらない。揃えや字の大きさは既存の道具、題との一致はこの回、と役割を分ける |
| power-pptx の lint（1 冊目の回で比べた） | 重なり・はみ出しなどの検査 | 同上 |

違いとして書けること：依頼の仕方を変えて「いちばん目立つ物が題の証拠になっている枚」の割合を比べた測定と、主役を先に書かせて、ファイルの値で照らすチェックは、見つけた範囲では無い。
