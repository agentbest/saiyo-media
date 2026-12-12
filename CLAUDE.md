# saiyo-media — 採用メディア（記事トップ）＋採用ご担当者さま向けサービスLP（B2B）

## ⚠ 2026-12-12 構成を変更（ハチワレさん「記事サイトがトップ、下位にLP」「トップは営業転職 Career の形式」「各LPは0ベースで見た目を作り直す」「プロフィールは不要」）
- `/` ＝ 記事トップ（`build-top.js`。`build-media.js` の最後から呼ぶ）。形式は www.eigyotenshoku.com/career-media/ と同じ
- `/service/` 一覧・`/service/ad/`（求人広告代理店。旧 `/`）・`/service/scout/`・`/service/green/`・`/service/infra/`（旧 scout/green/infra.agent-best.net は各リポジトリで転送ページ）・`/wantedly/`（URLそのまま）
- 見た目は `assets/b2b.css`（共通。offerboxapp.com に写し）と `assets/partials.html`（共通ヘッダー・フッター）。方針は `assets/B2B-DESIGN.md`
- 記事からLPへの導線（entryHref・CTA）は `/service/ad/?from=…#entry`
- **12/12 判明：旧LPの多く（求人広告代理店・スカウト・Infra・OfferBox）で、運営会社セクションの id="company" が会社名の入力欄より前にあり、送信JSがセクションを読んでエラー＝問い合わせが送れていなかった**（8/11〜）。新ページは運営会社の id を corp にした。**id="company" は入力欄だけに使う**
- 以下は 12/12 より前の記述（LP＝トップだった頃）。URL は上の表に読み替える


- 公開予定URL: https://saiyo-media.agent-best.net/ （GitHub Pages、`.nojekyll` ＋ `CNAME`）※ドメインは公開前に要確認
- サービス: **求人広告代理店**（2026-09-30に3媒体の販売パートナーLPから転換。松岡さん「3媒体に絞りたいわけではない」）。新卒＝マイナビ2028・OfferBox・ワンキャリア・チアキャリア／中途＝doda・マイナビ転職・type・Wantedly／長期インターン＝Infra。他にも取り扱いあり（媒体を足すときは index.html の NEWGRAD/MID/INTERN 相当のカードと目的別表・フォームの選択肢・フッターの商標表記を直す）。媒体の事実は saiyo-media-gen/data/baitai-list.md
- アクセント色: パープル `#6B3FA0`（媒体色は OfferBox=ティール / Wantedly=ブルー / ワンキャリア=アンバー）
- 構成は `index.html` 1ファイル完結（外部CDNゼロ）＋ロゴ画像。B2B LP共通ルール（[[agentbest-b2b-lp-family]]）に従う。

## 訴求の軸
- 「どの媒体で採るか。そこから、一緒に。」（2026-10-16に「求人媒体選びを、ひとつの窓口で」から変更。特定の媒体に寄せない・選ぶところから運用まで、を軸にする）。最大の強みは「もともと運用代行に特化したRPO会社なので、申し込んだあとの運用も安心」（2026-10-16 松岡さん指示）。ヒーロー・メリット01・FAQで打ち出している。実績の件数・社数は確認できていないので書かない。料金は各媒体の正規料金のまま・上乗せなし（手数料は媒体側から）。
- 中立の媒体選定 → 申込 → 運用（スカウト代行／OfferBox運用代行 完全成果報酬20万円/1名）まで。

## 表記ルール（Wantedly PRガイドライン 2024/11 準拠）
- 会社名は「ウォンテッドリー（株式会社）」、サービス名は「Wantedly」。
- Wantedlyの文脈で「人材」「人材サービス」と読める表現は使わない（◯採用 △求人 ✕人材）。Wantedlyは募集情報等提供事業者で職業紹介ではない。
- ロゴは使わない（ブランドガイドラインの確認が必要なためテキスト表記のみ）。
- 「認定パートナー」とは書かない（認定条件＝直近6ヶ月で新規10件。未達なら「販売パートナー」）。
- 広告・リリースを出す時は事前に pr@wantedly.com へ一報（ガイドラインの要請）。

## 数値の出典（2026-09-10時点）
- OfferBox: 27卒登録25万人／累計導入2万社以上／オリコン3年連続No.1 — offerbox.jp/company/
- Wantedly: 登録ユーザー約450万人／成功報酬0円／ライト72万〜・スタンダード90万〜・プレミアム132万〜（税抜） — public-sales-materials.wantedly.com の2026年版サービス資料
- ワンキャリア: 導入7,000社以上／学生35万人以上（2025年3月末）／上位校約95%／クチコミ70万件以上 — service.onecareer.jp

## CTA
ページ内フォーム（コーポレートと同一Googleフォーム、SOURCE付記）→ サンクス画面に Timerex リンク。直リンクに戻さない。

## 2026-09-30 の決めごと
- LPに媒体ごとの料金・登録者数は載せない（媒体が増えると保てない。Wantedlyのプラン料金は公式非公開、ワンキャリアの金額は書かない方針）。料金欄は「料金の決まり方」だけ
- 「業界最大級」「No.1」など媒体側の最上級表現は載せない（注記と基準日が頁ごとに違う）
- 代表プロフィールは jobsite と同じ文面に統一済み

## 問い合わせ導線（2026-10-11）
- **記事末は記事内フォーム**（`build-media.js` の `ctaBlock`、送信は `media/assets/media.js`）。LPと同じGoogleフォーム・同じ entry ID。相談内容は任意、文面に「興味のある媒体／読んでいた記事URL」を付ける。送信後はLPと同じくTimerexを案内（直リンクにはしない）。
- 文言は柱ごと（`PILLAR_CTA`）。媒体の料金・最上級表現は書かない。金額はOfferBox運用代行（20万円／1名）だけ。
- 本文中の `/#entry` リンクはビルド時に `#consult`（記事末フォーム）へ置換。スクロール途中で下部バー（`.sticky-cta`）、閉じたらそのタブでは出さない。
- 一覧・トップからLPへは `/?from=<ページ>&media=<媒体>#entry`。LPは media を事前チェックし、from を文面末尾に「（導線：…）」で付ける。
- GA4（G-1XXMP8Y1B4）: `cta_click`（cta_location）／`form_start`／**`generate_lead`（送信成功。form_location=article|lp）**。LPにもGAタグを入れた（それまでLPは計測なし）。
- メディアトップ（/media/）は悩み→業界→職種→規模→媒体→新着の入口構成。業界・職種・規模のチップは hikaku の series/target から自動。悩みの12本は `WORRIES`。

## 記事の見た目（2026-10-15）
- メディア（/media/ 以下）の見た目はコーポレートの記事（www.agent-best.net/media/、agentbest-lp の `src/pages/media/[slug].astro`）に揃えた。白地×#1C1C2E、見出しはグレー帯＋左線、メタはチップ、目次・出典ボックス・シェア・関連記事・同じ柱の他の記事（巡回6件）・監修者（SNSリンク付き）の順。LPのパープルはメディアでは使わない。
- 記事末フォーム・下部バー・GA4イベントの仕組みは変えていない（色だけコーポレートのCTAに合わせた）。
- アイキャッチ（1200×630 JPEG）は `images/media/<slug>.jpg`。`node tools/eyecatch/render.js` で無い記事だけ作る（`--force` で全作り直し、slug指定で個別）。ヘッドレスChromeを1つ立ててDevTools Protocolで撮る（依存なし、1,000枚で約2分）。見た目は `tools/eyecatch/template.html`、色は柱ごと。
- **記事を足したら render.js → build-media.js の順に流す。** 画像がある記事だけ、記事上部・一覧のサムネ・og:image（summary_large_image）・JSON-LDに使う。PNGだと1枚300KBになるのでJPEGにしている。
- **OGP画像（2026-10-16〜）**: LP・メディアトップ・柱一覧・タグ一覧・各タグは `images/og/<name>.jpg`（タグはタグ名のsha1先頭10桁）。記事のアイキャッチと同じ template.html（LP・トップは `site` 配色）。
  `build-media.js` が描く内容を `tools/eyecatch/og-specs.json` に書き、`node tools/eyecatch/render.js --og` が無いものだけ作る（`--og --force` で全部）。**画像がある時だけ og:image を出すので、タグが増えたら build → render --og → build の順。** LP（index.html）は `/images/og/lp.jpg` を直書き。
- template.html のタイトルは `word-break:auto-phrase`（文節で改行）。2026-10-16 に入れたので、それ以前に作った記事のアイキャッチは文節改行なし（作り直すなら `render.js --force`）。
