# 03 読む順と図解

元にした本：藤田尚俊『パワーポイントスライドデザインのセオリー［改訂新版］』（技術評論社、2023 年）。以下「本」と書く。

調査日 2026-12-30。対象は台帳の C01〜C07、E01・E02・E06・E12、F01・F02・F07〜F11、H01・H02（番号だけで指す。本の文は写さない）。
「抄録」は抄録だけ、「断片」は検索結果に出た短い文だけを読んだもの。「手元の計算」はこの PC で行った。1 冊目のノート 03（`ai-slide-layout-basics-guide` の `research/notes/03_layout_grouping.md`）にあることは、節の番号で指すだけにする。

**共通の限界**：1 人で画面で読むスライドで、読む順や図の形を変えて理解を測った研究は、ほとんど見つからない。下の結果は、教科書、新聞、Web、広告、業務の流れ図、ダッシュボードから移して読んでいる。

## 1. 問い
1. 何が最初に見られるか。図か、文か、題か（C01・C02）
2. 図を文の左・右・上・下に置くと、何が変わるか（C03・C07・F10・H01）
3. 題の揃え（C04）
4. 年表と流れ図の向き・並べ方（C05・C06）
5. 箇条書きを図や表に替えると良くなるのは、どの中身か（E01・E02・E06）
6. 形と意味を合わせると、関係は正しく読まれるか（E12・F02・F09・H02）
7. 矢印と箱（F07・F08・F11）
8. 絵の記号と飾り（F01）
9. AI は、関係に合う図を選べるか。図の矢印を読めるか

## 2. 分かったこと

### 2.1 最初に見られるもの：「図が先」は決まりではない
| 資料 | 媒体・人数 | 先に見られたもの |
| --- | --- | --- |
| Sultanum と Setlur 2026（査読前） | ダッシュボード 8 枚、利用者 16 人が読む順を申告 | **題**。64 回のうち 42 回（65.6%）が題から、17 回がロゴから題へ |
| Langiulli ほか 2026 | 写真と文を左右に並べた作品、48 人、視線 | **文**。最初の注視までの平均は文 0.7 秒、写真 3.1 秒。左右を入れ替えても文が先 |
| 岸ほか 2011 | 中学の歴史の教科書の見開き 1 つ、大学生 42 人、視線 | 本文から 27 人、図表から 15 人 |
| Eyetrack III 2004 | ニュースのサイト、46 人、視線 | 大きな**見出し**。写真は入口になりにくい。業界の調査で、査読なし |
| Rayner ほか 2001（抄録） | 印刷の広告、視線 | 大きい字、小さい字、絵の順の傾向。最初に絵をざっと見る人もいた |
| Holmqvist と Wartenberg 2005 | 北欧の新聞 34 見開き、視線 | **写真・地図・絵**は早い。ただし**図解（information graphics）は早い注視を集めない** |

- 新聞では絵が先、Web・教科書・ダッシュボードでは字が先、という割れ方をしている。C02 の「基本的に図が先」は、測定では支えられない
- **図の種類で変わる。** 新聞の調査では、写真や絵は早く見られるが、図解は遅く見られ、そのかわり長く読まれた。スライドの流れ図や表は、写真より図解に近い（この当てはめは推測）
- 同じ調査で、早く見られることに効いた順は、大きさ、左上の位置、抜き書きや囲み、大きな写真、軸の通った配置。**色は効かなかった**。著者は探索的な回帰と断っている
- 目を引く大きなグラフが上のほうにあると、題より先に見られる例もある（Sultanum と Setlur）。**位置だけでなく、大きさと目立ち方で順が変わる**
- 目的で変わる。広告では、指示された種類の広告を長く見た（Rayner 2001、抄録）。表の形の図では、読む向きを決めたのは**中身**で、矢印の向きではなかった（Van der Meij ほか 2017、大学生 81 人。左から右の矢印で左から右に読んだ人 51.2%、上から下の矢印で上から下に読んだ人 61.5%、差は有意でない）
- Z・F の形と、スライド動画で左が先に見られた結果は、1 冊目のノート 03 の 2.4

**図を先に見ると、理解は良いか**

- 岸ほか 2011。図表から読んだ人の点が高かった（16 点満点で 12.5 対 10.6）。ただし**自分で選んだ読み方**の比較で、配置の効果ではない
- 本実験（34 人）では、物の形を描いた図の教材で同じ差が出た。**関係を表す抽象の図の教材では差が無く**、代わりに、図と本文を行き来した人の点が高かった。スライドの図解は、こちらに近い
- 図と文のどちらを先にするかの総説は、順そのものより、問う知識の種類と、図と文の複雑さの差で決まる、とする（Eitel と Scheiter 2015、断片）

### 2.2 図の左右・上下と、説明までの距離
- **左右で理解や読む時間が変わると示した実験は、見つからなかった。** 差が無いと示した実験も見つからない（5 節）
- 分かるのは「左に置くと、少し早く見られる」まで。写真への最初の注視は、写真が左なら平均 2.7 秒、右なら 3.5 秒（Langiulli 2026）。文では左右の差が無く、どちらの配置でも文が先
- 通販のページでは、図が左か右かで商品の評価が変わったが、**商品の種類で向きが逆**だった（Huang ほか 2022、抄録）。読み取りの測定ではない
- NN/g（2017、1 ページにつき約 30〜35 人）は、図の左右を 1 段ごとに入れ替える配置では、飾りの絵が目の動きの邪魔になりやすいとする。数字は載っていない
- 以上から、C03 は「先に見せたいものを左か上に」なら言える。「図は左」は言えない

**近さ**

- 近いほうが良いというメタ分析（g = 0.63、58 比較。本文の主要部はノート 01 の調査で確認）は 1 冊目のノート 03 の 2.2。Beege 2019 の「中くらいの距離が良い」も同じ
- **再現しなかった結果**：Cammeraat ほか 2020。実験 1（大学生 107 人）は、距離も、色での対応づけも、成績に差なし。実験 2（180 人、Web）は、元の実験の教材で、近づけた効果そのものが出なかった
- Florax と Ploetzner 2010（165 人、断片）。効いたのは主に、**文を小さく区切ること**と、図に印を付けること。図の中に文を入れること自体は、上積みにならなかった
- 数学の教科書では、余白の欄に置いた図は、本文の中の図より見られなかった（Woollacott ほか 2023、抄録）
- C07 の「図が上、文が下」そのものを比べた実験は見つからない。言えるのは「対応する説明を、その図の部分のすぐ近くに、短く区切って置く」まで。F10 の「箱の下に説明」は、この条件に合う。箱と説明を線でつなぐ効果の測定は無い
- 近接と囲みの強さ（H01）は 1 冊目のノート 03 の 2.2。**近接が担うのは「どれとどれが組か」で、「どれが主役か」ではない**。主役は、上の大きさと位置の話になる

### 2.3 題の揃え（C04）
題の揃えだけを変えて、見つける速さを比べた研究は無い。いちばん近いのは、携帯の調査票で左と中央に差が無かった結果（1 冊目のノート 03 の 2.3）。右揃えの害も、測定は見つからない。

### 2.4 年表と流れ図の向き
**年表**（Di Bartolomeo ほか 2020、CHI、Web で 192 人。横・縦・円・らせん × 3 種類のデータ）

- **正しさに差は無い。速さに差がある**（平均で 1〜7 秒）が、主に直線と、円・らせんの差。横と縦はおおむね同じ。著者は、速く引かせるなら**縦**を勧め、らせんは避けるとする
- 読みやすそうに見える、と選ばれたのは**横**
- この実験の**横の年表は、名札を軸の上下に交互に置いていた**（重なりを避けるため）。縦は名札が一列に並ぶ。つまり、C05 の形に近いものが、縦の一列に正しさでは負けず、速さで勝ったわけでもない
- 交互と、片側だけに並べる形を直接比べた実験は無い。交互の利点は「幅が取れる」という計算で、読みやすさの測定ではない

**流れ図**

- Lübke ほか 2021（職業の開発者 21 人、業務の流れ図、視線）。横と縦で、誤りと時間に有意差なし。注視の回数は横が少ない（48.0 対 58.7、p = .031）。画面の外へはみ出すより、折り返して 1 画面に収めるほうが速い（折り返し 2 種とも有意、差は小）
- 向き 4 種で理解に差が無い予備実験は 1 冊目のノート 03 の 2.4（Figl と Strembeck 2015）
- Corter ほか（Web、212 人、因果の図）。左から右の図は 356 秒、右から左は 621 秒。正答は 52% と 62% で有意差なし。著者は、右から左では作業が遅くなったと述べる。**読む向きに逆らうと、間違えるのではなく遅くなる**、と読める
- 時間を左から右に描くのは、文字の向きの習慣。英語・ヘブライ語・アラビア語の約 1,200 人で、**時間だけ**が文字の向きに従い、量や好みは従わなかった（Tversky ほか 1991、抄録）。C06 の「面が横長だから」のほかに、この理由がある。日本語の横書きは左から右なので、同じ向きになると考えられる（推測）

### 2.5 箇条書きを、図や表に替える
| 中身 | 比べたもの | 結果 |
| --- | --- | --- |
| 条件つきの手順 | 流れ図 2 種／段落の説明 | 流れ図が正確で速い（Kammann 1975、抄録） |
| 条件の分岐 | 流れ図／疑似コード | 流れ図が速く、誤りが少ない（Scanlan 1989、抄録。材料への批判の投書あり） |
| プログラム | データの構造の情報／制御の流れの情報、文字／図 | 効いたのは**何の情報か**。文字か図かの差は無い（Shneiderman 1982）。細かい流れ図は、先行の 5 実験で役に立っていない |
| 因果のつながり | 図／文での一覧 | 図が正しい（実験 1：50% 対 43% と 24%。実験 2：52%・62% 対 39%・42%。Corter ほか） |
| 項目どうしの比較 | 表の形の整理図／見出しの箇条書き／文だけ | **項目を横に比べる関係**は整理図が良い。**個々の事実は、箇条書きと差が無い**（Robinson と Kiewra 1995、111 人と 42 人） |
| 事業の戦略 | 図 2 種／同じ文の箇条書き | 注目・同意・記憶は図が上。**理解に差は無い**（Kernbach ほか 2014、管理職 76 人、抄録。話し手のいる発表） |
| 科学の説明文 | 図を足す／文で繰り返す | 思い出せる量を増やしたのは**繰り返し**で、図の形ではない（Ortegren ほか 2015、320 人） |
| 概念の地図 | 地図／箇条書き・見出し・文 | g = 0.29〜0.48。講義との比較（1.05）より小さい（Schroeder ほか 2018、二次の要約） |

- **形を替えて効くのは、関係をたどる・比べる問いのとき。** 1 つずつの事実を覚えるだけなら、箇条書きで足りる
- 箇条書き自体の効果もある。段落の中の列挙と比べ、項目を思い出しやすくした（5 研究のうち 3 つ）。ただし**項目の性質がばらばらだと効果が弱まり**、2 つの研究では周りの文の記憶が下がった（Jansen 2014、抄録）
- 段の深さ（E02）を変えて測った研究は、見つからない。2 段という数は決めごと
- 離れた注（E06）が読まれるかを、注の位置だけ変えて測った研究も見つからない。近いのは、余白の欄の図が見られにくい結果。**読まれなくても困らないものだけを注にする**、という決めごとにする

### 2.6 形と意味
- **同じデータでも、形が答えを決める。** Zacks と Tversky 1999。説明の無い 2 点のグラフを 69 人に見せると、線のグラフは全員（36 人）が「傾向」と書き、棒のグラフは 33 人中 28 人が「個々の比較」と書いた。男女という連続しない組でも、線だと 25 人中 3 人が傾向として書いた。形の効き目（オッズ比 15）は中身（7.0）より大きい
- 矢印も同じ。機械の図に矢印を足すと、働きの説明が増え（1.26 → 2.24）、構造の説明が減った（1.65 → 0.52）（Heiser と Tversky 2006、67 人）。**順序や因果の無い所に矢印を引くと、あるように読まれる**
- **違いは、意味を探させる。** Wright ほか 2018。細い直線の矢印は、単独では決まった意味に読まれない。点線の矢印と並べると、点線は「不確か」（64%）、直線は「確か」（53%）と読まれた。F02 の「意味の無い形の違いを混ぜない」の理由になる。ただし矢印の結果で、角の丸さは測っていない
- 逆に、意味が違うなら形もはっきり変える。業務の流れ図の分岐の記号では、見分けやすく目に付く記号ほど、理解の正しさが高いと関連した（Figl ほか 2013、学生 154 人）。速さには出ていない
- 「同じ形で並べると、並列だと受け取られるか」を直接測った実験は**見つからない**。上の結果からの推論として、E12 は向きが支持される、にとどまる
- 塗りの違い（F09）。WCAG 2.2 の 1.4.1 は、色だけで情報を伝えないことを求める。**塗りを変えるなら、何が違うかの語も要る**
- 大きさ（H02）。新聞では、大きさが早く見られることに最も効いた。**同じ大きさに並べると、「どれも同じ重さ」と伝える**ことになる。主役があるなら、その 1 つだけ大きくする（推論）

### 2.7 矢印と箱
- 「矢印は箱より重要にならない」は、順序だけの流れ図の話。因果や受け渡しの図では、矢印が中身そのもの（2.6 の Heiser）
- **薄さには下限がある。** WCAG 2.2 の 1.4.11（AA）は、内容の理解に必要な図の部分に、隣の色との明るさの比 3:1 以上を求める。解説の試し方は、3:1 に届かない部分を**見えないものとみなして**、まだ分かるかを問う。白地の灰色なら `#949494` が 3.03:1 で境目、`#A6A6A6` は 2.43、`#BFBFBF` は 1.84、`#D9D9D9` は 1.41（手元の計算）。**よくある薄い灰色の矢印は、届かない**
- 矢印の太さ、三角か線か、薄さを変えて、読み落としを比べた研究は見つからない
- 線の形の研究はある。点と線の込み入った図では、根元が太く先が細い線が、疎な図で、ほかの多くの表し方より速い（Holten ほか 2011）。因果の図では、矢印も先細りも同じくらい良い（Bae ほか 2017、Web）。箱が数個のスライドには移しにくい
- **矢印の種類と意味がそろっていないと、読み違う。** 生物の教科書 1 冊の図 1,214 点のうち 632 点（52%）に矢印があり、見た目と意味の対応はほとんど無かった。学生 14 人の面談では、全員が少なくとも 1 回読み違えた（Wright 2018。矢印だけが原因とは言えない、と著者は断る）
- 工程を図形で囲むか、文字だけか（F07）の比較は見つからない。囲みはまとまりを強く示す（1 冊目のノート 03 の 2.2）ので、2 行以上の工程では理屈が立つ
- 1 つの箱に 1 項目（F11）を直接測った研究は無い。隣の結果として、大きな業務の流れ図は、**下の図に分けて別に見せるより、1 枚に平らに置くほうが理解が良い**（Türetken ほか 2019、実務者 60 人と大学院生 140 人、抄録）。箱を増やしたくないからと別の枚に分けるのは、無条件には勧められない

### 2.8 絵の記号と飾り
- **意味のある記号は助けになりうる。** 薬の説明書に絵文字を足すと、理解が上がった（スペインの生徒 590 人の無作為の比較、2025、抄録）。ただし絵文字があっても、欧州の基準の 80% に届かない。8 件をまとめた系統的レビューは、多くで改善としながら、質とばらつきのため**結論できない**とする（2024、抄録）
- データを表す絵は害が無く、飾りの絵は気を散らす（Haroz ほか 2015、抄録）
- 飾りの害は「小さい」。2026 年のメタ分析は 50 件・20,883 人で、有意だが小さい負の効果（Cheng Chao ほか、大学の発表。g = −0.16 は断片）。2020 年の別の分析の −0.33（1 冊目のノート 03 の 5 節、二次）より小さい
- 飾りの絵で学習に差が無い実験もある（Scharinger 2022・2024、抄録）。負荷の指標は上がり、好みは良くなることがある
- **箇条書きの先頭に置くアイコン**を、アイコンだけ・文字だけ・両方で比べ、文書の理解を測った研究は見つからない。「狭い面積で多くを伝える」は、意味の決まった記号に限る

### 2.9 AI の側
**読む側（画像を見るモデル）**

- **箱の名前から答えを当て、矢印を見ていないことがある。** UML の図で矢印の向きだけを逆にすると、公開モデル 8 種の正答は平均 33 ポイント下がった。GPT-5.4 は 2 つの箱では下がらない（90.7% → 91.1%）が、箱が 3 つになると 86.1%、GPT-5.4 Mini は 65.4%（Cheng ほか 2026-07、査読前）
- つながりの多さに弱い。21 のモデルで、線が込むほど、無いものを答える割合が増えた。Gemini 2.5 Pro（思考あり）でも 0.3% → 10.1%（ProcVQA、2025）
- 流れ図を構造に直す試験で、Gemini 3.1 Pro が 65.6、GPT-5 が 58.1（英語、100 点満点、ゆるい一致の基準。ChartArena、2026-06、査読前）。手描きや写真も含む
- 矢印の位置を先に検出して渡すと、80% → 89%（30 図・90 問。Omasa ほか 2025、会社の研究、査読前）
- **だから、図の矢印の向きと接続の検査は、画像ではなく、元のデータ（始点と終点）で行う**

**作る側**

- 論文から図を作らせると、要素の半分以上が欠けるか読めない。要素の F1 は 0.33〜0.35、つながりは 0.20〜0.24（Claude 3.7 Sonnet、Gemini 2.5 Pro、Llama 4。DiagramEval、2025）。**つながりのほうが悪い**。いまのモデルの値ではない
- 図を構造つきの形式で書かせ、つながりを問うと、Claude Opus 4.5 は 88.8%、Gemini 3 Pro は 90.7%（VCG-Bench、2026-07、査読前）。見本の画像を写す課題で、中身から型を選ぶ課題ではない
- スライドでは、形の選び違いは**件数としては少ない**。DeskEval-Slides（2026-12、査読前、Tencent の著者を含む）の 1 枚ごとの指摘 31,820 件のうち、型が中身の量・順・階層・比較を隠すものは 552 件（1.7%）、誤った関係に見せるものは 3 件。いっぽう「ひな形どおり」は 11,696 件（36.8%）、必要な図が無いものは 1,361 件（4.3%）
- 読み方の候補は 2 つ。AI は型をあまり間違えない、または、**そもそも図にせず、同じ形の箱で済ませている**。後者は「ひな形どおり」に数えられ、関係の誤りとしては数えられない。どちらかは、この資料では決まらない（推測）
- **並列でないものを並列に描く割合を測った研究は見つからない。** この回で測る価値がある

## 3. 数値の目安
| 目安 | 出どころ | 何で測ったか | スライドへ移すときの注意 |
| --- | --- | --- | --- |
| 矢印と地の明るさの比は 3:1 以上 | WCAG 2.2 の 1.4.11（AA） | 標準。弱視の人への配慮 | 理解に必要な矢印だけが対象。Web の標準 |
| 白地の灰色は `#949494` より濃く | W3C の解説、手元の計算 | 3.03:1 | 地の色が付くと変わる |
| 読む流れの約 3 分の 2 が題から始まる | Sultanum 2026 | ダッシュボード、16 人が申告した 64 の流れ | 視線の測定ではない |
| 比較は表、因果と分岐は図、事実の列は箇条書き | Robinson 1995、Corter、Kammann 1975 | 教材・説明書・Web | 覚えるだけなら替えなくてよい |
| 流れ図は折り返してでも 1 画面に | Lübke 2021 | 開発者 21 人 | 折り返しどうしの優劣は不明 |
| 箇条書きは 2 段まで、横の流れは 4 箱まで | 測定の根拠なし | — | 決めごと |

## 4. AI への決まり・機械の検査にするなら
| 測るもの | しきい | 根拠 |
| --- | --- | --- |
| 理解に必要な矢印・線の明るさの比 | 3:1 未満は不合格 | **標準**（WCAG 1.4.11） |
| 矢印の始点と終点が、箱に接続しているか。向きが指定と同じか | 1 本でも違えば不合格 | 読む側の AI が見落とす（2.9）。元のデータと比べる |
| 塗りや枠が違う箱に、違いを言う語があるか | 無ければ指摘 | **標準**（WCAG 1.4.1）。語の判定は決めごと |
| 1 枚の中の矢印の見た目の種類 | 2 種以上で、凡例か名札が無ければ指摘 | Wright 2018 の向き。数は決めごと |
| 角丸と角の混在 | 指摘だけ | 測定なし。違いは意味を探させる、からの類推 |
| 箱と、その説明の距離 ÷ 隣の箱の説明との距離 | 1 以上で指摘 | 近接の比（1 冊目のノート 03）。値は決めごと |
| 段落の深さ 3 段以上、横の箱 5 つ以上 | 指摘だけ | 決めごと |
| いちばん大きい要素が、題の主張に関わるか | 機械では不可 | 大きさが早い注視に効く（2005）。判定は人か AI |

AI への頼み方の案（効くかは未測定）：

1. 図を描く前に、項目どうしの関係を 1 語で書かせる（並列・順序・因果・比較・階層・全体と部分・評価と目標）
2. 並列と書いたときは、「項目を入れ替えても意味が変わらないか」を答えさせる。変わるなら並列ではない
3. 矢印ごとに「A が B を〜する」と書かせる。書けない矢印は消す

## 5. 見つからなかったこと（2026-12-30 に検索。論文の索引 OpenAlex と Europe PMC も使った）
- 図の左右だけを変えて、理解や読む時間を比べた実験：`picture left or right of text … no difference`、`image position left versus right … no significant effect`、`図 左 文章 右 配置 … 差がない`
- スライドの題・図・文の注視の順：`eye tracking presentation slides title first fixation`、`スライド 視線計測 図 文字 どちらを先に`。構造の図のスライドの学会発表（Chung 2018）は開けなかった
- 題の左・中央・右の比較：`heading alignment centered left search time`
- 箇条書きの段の深さ：`nested bullet list levels indentation depth comprehension experiment`、`indentation hierarchical list depth reading`
- 注の位置：`footnotes endnotes sidenotes placement experiment`、`optional note detail margin note reading skip`
- 年表の名札の交互と片側：年表の実験の検索と、Di Bartolomeo 2020 の本文
- 工程の囲みの有無：`concept map node boxes enclosures vs no boxes`
- 矢印の薄さ・太さ：`edge salience … lightness`、`arrow line contrast thin faint connector`
- 同じ形なら同じ種類とみなすか：`same shape implies same category diagram inference`、`readers infer sequence or ranking from left-to-right order`
- 箇条書きの先頭のアイコン：`icons bullet points … null`、`icons with text labels vs text only`
- AI の型の選び：`choose diagram type for text content accuracy`、`parallel vs sequential vs hierarchical relation mismatch`、`relationship between items wrong diagram form`

## 6. 未確定・要確認
**s04 で実測できるもの**

- **並列でないものを並列に描く割合**：評価 2 つと目標 1 つ、原因と結果、全体と部分など、関係の分かっている短い文を用意し、作らせた図の型を数える。4 節の頼み方 1〜3 の有無で比べる
- **矢印の向きと接続の誤り**：受け渡しの表を渡し、できた PPTX の始点と終点を表と突き合わせる。並びが常識と逆の組を混ぜる
- **矢印の薄さと、AI の読み取り**：同じ図で明るさの比を 1.4・1.8・3・7 に変え、向きを答えさせる。**人の結果の代わりにはならない**
- いまの道具の出力で、矢印の明るさの比が 3:1 に届いているか

**実測できないもの**：人の視線、図の左右での理解の差。人を集めないと決まらない

**資料で残るもの**

- Florax 2010、Eitel と Scheiter 2015、McCrudden の 2 本は本文を読めていない。McCrudden 2009 は因果の図と一覧を比べているが、2 つの間の差を確かめられなかった
- Wright と Reid 1973（文・表・流れ図の比較の古典）は、書誌だけ確認
- 岸ほか 2011 は、本文から読む指示の群の人数が、結果の節と考察の節で食い違う（順位が上がった人が 8 名と 3 名）。指示の効果の数字は使わない

## 7. 結論（スライドに書くこと）
- 最初に見られるのは図、とは限らない。この回で開いた画面の資料では、題や文が先という結果のほうが多い。**だから題に主張を書く**
- 写真は早く見られ、図解は遅く見られて長く読まれる。図解に、目を引く役を期待しない
- 見る順は、大きさと位置で作る。色は、早く見せる力が弱いという測定がある
- 「図は左」ではなく「先に見せたいものを左か上」。左右で理解が変わるという測定は、見つからない
- 箇条書きを図に替えて効くのは、比べる・たどる・分岐する中身。事実を並べるだけなら差が無い
- 形は意味を運ぶ。矢印を引けば働きに、線にすれば傾向に読まれる。関係を言葉で書いてから、形を選ぶ
- 意味の無い違いを混ぜない。違えるなら、語も添える
- 矢印は脇役にしてよいが、3:1 より薄くしない。因果や受け渡しでは、矢印が主役
- 横の年表と縦の年表で、正しさに差は無く、速さもおおむね同じ。幅と字の大きさで選んでよい
- アイコンは、意味の決まったものだけ。飾りの害は小さいが、得も測られていない
- 画像を見る AI に、矢印の向きの点検を任せきりにしない。接続のデータで確かめる

## 8. 出典（確認日はすべて 2026-12-30）
**標準**

1. W3C, Understanding SC 1.4.11 Non-text Contrast（WCAG 2.2、AA）。https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html （該当箇所）
2. W3C, Understanding SC 1.4.1 Use of Color（WCAG 2.2、A）。https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html （該当箇所）

**視線・順・配置**

3. Sultanum, Setlur（2026-08）Not Always Top-Left. arXiv:2608.06845 （査読前、結果の主要部）
4. Langiulli ほか（2026）Understanding phototexts through an eye-tracking study. Scientific Reports 16:31808。doi:10.1038/s41598-026-59812-0 （方法と結果の主要部）
5. 岸学・中村光伴ほか（2011）非連続型テキストを含む説明文の読解を促進するには？ 東京学芸大学紀要 総合教育科学系 I 62, 177–188。http://hdl.handle.net/2309/108088 （予備実験の結果から結論まで）
6. Eyetrack III（2004）Poynter Institute ほか。https://www.math.unipd.it/~massimo/corsi/tecweb2/Eyetrack-III.pdf （該当箇所。写しの PDF）
7. Rayner ほか（2001）Integrating text and pictorial information. J. Exp. Psychology: Applied 7(3), 219–226。doi:10.1037/1076-898x.7.3.219 （抄録）
8. Holmqvist, Wartenberg（2005）The role of local design factors for newspaper reading behaviour. Lund University Cognitive Studies 127。https://www.lucs.lu.se/fileadmin/user_upload/project/lucs/LUCS-pub/LUCS-127.pdf （結果の主要部。新聞デザインの団体の依頼）
9. Van der Meij, van Amelsvoort, Anjewierden（2017）How design guides learning from matrix diagrams. Instructional Science 45, 751–767。doi:10.1007/s11251-017-9425-1 （要旨と結果）
10. Eitel, Scheiter（2015）Picture or Text First? Educational Psychology Review 27, 153–180。doi:10.1007/s10648-014-9264-4 （断片）
11. Huang ほか（2022）How Does the Horizontal Position of Pictures and Text Affect Product Evaluation? Frontiers in Psychology 13:841480 （抄録）
12. Flaherty（2017-11-26）図と文を左右交互に置く配置の記事, NN/g。https://www.nngroup.com/articles/zigzag-page-layout （全文を要約で確認。英語の題は写していない）
13. Cammeraat, Rop, de Koning（2020）The influence of spatial distance and signaling on the split-attention effect. Computers in Human Behavior 105, 106203。https://repub.eur.nl/pub/121858/Repub_121858.pdf （要旨、方法と結果の一部）
14. Florax, Ploetzner（2010）What contributes to the split-attention effect? Learning and Instruction 20(3), 216–224。doi:10.1016/j.learninstruc.2009.02.021 （断片）
15. Woollacott, Alcock, Inglis（2023）The spatial contiguity principle in mathematics textbooks. Research in Mathematics Education 26(3), 386–406。doi:10.1080/14794802.2022.2158122 （抄録）

**年表・流れ図・向き**

16. Di Bartolomeo ほか（2020）Evaluating the Effect of Timeline Shape. CHI 2020。arXiv:2005.06039 （刺激、結果、考察）
17. Lübke, Ahrens, Schneider（2021）Influence of diagram layout and scrolling on understandability of BPMN processes. Information Technology and Management 22, 99–131。doi:10.1007/s10799-021-00327-7 （結果と考察の主要部）
18. Corter, Mason, Tversky, Nickerson, Identifying causal pathways with and without diagrams（認知科学会の予稿、年は本文の抜き出しで未確認）。https://www.tc.columbia.edu/faculty/jec34/ （結果の主要部）
19. Tversky, Kugelmass, Winter（1991）Cross-cultural and developmental trends in graphic productions. Cognitive Psychology 23(4), 515–557 （抄録）
20. Türetken ほか（2019）The Influence of Using Collapsed Sub-processes and Groups. Business & Information Systems Engineering 62(2), 121–141。doi:10.1007/s12599-019-00577-4 （抄録）

**箇条書き・図・表**

21. Kammann（1975）The Comprehensibility of Printed Instructions and the Flowchart Alternative. Human Factors 17(2), 183–191 （抄録）
22. Scanlan（1989）Structured flowcharts outperform pseudocode. IEEE Software 6(5), 28–36。批判の投書は 7(1), 1990 （どちらも抄録）
23. Shneiderman（1982）Control Flow and Data Structure Documentation: Two Experiments. Communications of the ACM 25(1)。https://www.cs.umd.edu/users/ben/papers/Shneiderman1982Control.pdf （主要部）
24. Robinson, Kiewra（1995）Visual Argument. J. Educational Psychology 87(3), 455–467 （要旨と結果）
25. Kernbach, Eppler, Bresciani（2014）The Use of Visualization in the Communication of Business Strategies. Int. J. Business Communication 52(2), 164–187。doi:10.1177/2329488414525444 （抄録）
26. Ortegren, Serra, England（2015）Examining competing hypotheses for the effects of diagrams on recall for text. Memory & Cognition 43, 70–84。doi:10.3758/s13421-014-0429-7 （要旨）
27. Clearing House Unterricht（ミュンヘン工科大）による Schroeder ほか 2018 の要約 KR 19 （該当箇所、二次）
28. Jansen（2014）How bulleted lists and enumerations in formatted paragraphs affect recall and evaluation. Information Design Journal 21(2), 146–162。doi:10.1075/idj.21.2.06jan （抄録）

**形・矢印・記号**

29. Zacks, Tversky（1999）Bars and lines. Memory & Cognition 27(6), 1073–1079。doi:10.3758/BF03201236 （3 つの実験の主要部）
30. Heiser, Tversky（2006）Arrows in Comprehending and Producing Mechanical Diagrams. Cognitive Science 30(3), 581–592 （実験 1 まで）
31. Wright ほか（2018）Arrows in Biology. CBE—Life Sciences Education 17(1), ar6。doi:10.1187/cbe.17-04-0069、PMC6007777 （Europe PMC の全文、方法と結果の主要部）
32. Figl, Recker, Mendling（2013）A Study on the Effects of Routing Symbol Design. Decision Support Systems 54(2), 1104–1118。doi:10.1016/j.dss.2012.10.037 （要旨と結果の一部）
33. Holten, Isenberg, van Wijk, Fekete（2011）An extended evaluation of the readability of tapered, animated, and textured directed-edge representations. IEEE PacificVis, 195–202 （結果の一部）
34. Bae ほか（2017）Evaluating Multi-attributes on Cause and Effect Relationship Visualization。https://www.scitepress.org/papers/2017/61023/61023.pdf （要旨と考察の一部）
35. Haroz, Kosara, Franconeri（2015）ISOTYPE Visualization. CHI 2015, 1191–1200。doi:10.1145/2702123.2702275 （抄録）
36. Ferreira-Alfaya ほか（2024）Pharmaceutical pictograms to improve textual comprehension: A systematic review. RSAP 20(2), 75–85／同（2025）無作為化比較試験 RSAP 21(4), 245–252 （どちらも抄録）
37. Cheng Chao, Yijun Wu, Ruobing Wang, Zhe Wang（2026。筆頭の姓と名の順は資料で分かれる）Seductive Details, Cognitive Load, and Learning Outcomes. Educational Psychology Review 38:28。doi:10.1007/s10648-025-10099-z （大学の発表の全文 https://www.eurekalert.org/news-releases/1127304 。g の値は断片）
38. Scharinger（2022）Acta Psychologica, doi:10.1016/j.actpsy.2022.103798／（2024）Psychological Research, doi:10.1007/s00426-024-01939-8 （抄録）

**AI**

39. Cheng, Nguyen, Mastropaolo（2026-07）Prior Bias in Vision Language Models on UML Diagram Interpretation. arXiv:2607.02853 （査読前、要旨と 4.1 節）
40. Zinat ほか（2025）ProcVQA. （EMNLP 2025 とみられる。会議名はファイル名から）https://mail.hdi.cs.umd.edu/papers/ProcVQA_EMNLP25.pdf （要旨と結果の一部）
41. ChartArena（2026-06）arXiv:2606.01348 （査読前、表 2）
42. Omasa, Koshihara, Morishige（2025）Arrow-Guided VLM. arXiv:2505.07864 （査読前、Galirage 社、要旨）
43. Liang, You（2025）DiagramEval. EMNLP 2025。arXiv:2510.25761 （表 1・2 と考察）
44. VCG-Bench（2026-07）arXiv:2605.15677 （査読前、結果の表の一部）
45. DeskEval-Slides（2026-12）arXiv:2612.31455 （査読前、分類の付録と件数の表）
