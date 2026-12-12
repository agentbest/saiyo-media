# 採用ご担当者さま向け（B2B）共通デザイン（2026-12-12）

ハチワレさん（12/12）：「記事サイトがトップで、下位にLPがある状態に」「トップは営業転職 Career（www.eigyotenshoku.com/career-media/）の形式」「各LPは0ベースで見栄えを抜本から変えて」「問い合わせ先はいじらない」「私のプロフィールは基本不要、消して」。

## 構成（URL）
| URL | 中身 | 元 |
|---|---|---|
| saiyo-media.agent-best.net/ | 記事トップ（採用メディア）。build-media.js が作る | 旧：求人広告代理店LP |
| /service/ad/ | 求人広告代理店LP | 旧 / （saiyo-media/index.html） |
| /service/scout/ | スカウト代行LP | 旧 scout.agent-best.net（agentbest/scout） |
| /service/green/ | Green運用代行LP | 旧 green.agent-best.net（agentbest/green） |
| /service/infra/ | Infra（長期インターン採用）LP | 旧 infra.agent-best.net（agentbest/infra） |
| /wantedly/ | Wantedly販売代理店の記事LP（URLはそのまま） | |
| /media/… | 記事（URLは変えない） | |
| offerboxapp.com/ | OfferBox運用代行LP（ドメインはそのまま。見た目だけこのデザイン。CSSは写しを置く） | |

旧サブドメイン（scout/green/infra）は新しいURLへの転送ページ（canonical＋meta refresh＋location.replace。クエリとハッシュを引き継ぐ）。

## 見た目
- CSS は `/assets/b2b.css` だけ（外部CDN・Webフォントなし）。`<body class="svc-<名前>">` でサービス色（--svc）を切り替える：ad・scout・green・infra・offerbox・wantedly。
- 地はグレー（--paper）、本文ブロックは白いカード（`.sec`）、ヒーローと相談の帯はネイビー、相談ボタンは赤（`.btn--pri`）。
- 部品：`.hero`（`.hero__e` 英字の小見出し、`h1`、`p`、`.hero__btns`、`.hero__trust`、`.hero__facts`）／`.sec`（`.sec__e`、`h2`、`.sec__lead`）／`.grid2/.grid3/.grid4`＋`.box`（`.box__n` 番号、`.box__tag`）／`.list-check`／`.tb`（表）／`.price`＋`.price__c`（`--main` で強調）／`.steps`（流れ）／`.faq`（details/summary）／`.cta`（ネイビーの帯）／`.form-sec`＋`.form-grid`（フォーム）／`.eg-bar`（スマホ下部バー）／`.ft`（フッター）。
- アニメーション・スクロール表示はしない（JS無効でも全部見える）。

## 守ること
- **問い合わせはいじらない**：Googleフォームの送信先・entry ID・SOURCE（「お問い合わせ元：〇〇LP」）・送信後の Timerex 案内・`?from=`/`?media=` の事前入力・GA4 イベント（cta_click／form_start／generate_lead）は元のまま。見た目（クラス）だけ変えてよい。
- **代表のプロフィール・写真・経歴は載せない**（会社概要の表は残してよい。代表者名の行も会社情報としては可）。
- 根拠のない数字・最上級表現を足さない。元にない事実・実績・料金を作らない。
- 媒体の表記ルール（saiyo-media/CLAUDE.md の Wantedly PRガイドライン等）を守る。
