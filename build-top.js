/* 記事トップ（saiyo-media.agent-best.net/）— 2026-12-12
 * ハチワレさん「B2BのLPは、記事サイトがトップで下位にLPがある状態に」「トップは営業転職 Career の形式で」。
 * 形式は www.eigyotenshoku.com/career-media/ と同じ：ヘッダー → パンくず → ネイビーのヒーロー → チップの入口 → 柱ごとの記事カード → 相談の帯 → フッター。
 * LP は /service/<名前>/ に移した（旧サブドメインは転送）。トップの「サービス」から各LPへ入る。
 * build-media.js の main() の最後から呼ぶ（記事の一覧・柱・シリーズはそちらで読んだものを受け取る）。
 * 見た目は /assets/b2b.css（LPと共通）。共通ヘッダー・フッターは assets/partials.html。 */
const fs = require('fs');
const path = require('path');

const SITE = 'https://saiyo-media.agent-best.net';
const GA_ID = 'G-1XXMP8Y1B4';
const CTA_TOP = '/service/ad/?from=top#entry';

/* 下位のLP（親子は 2026-10-14 の並び：求人広告代理店の下に Infra・Wantedly、スカウト代行の下に OfferBox・Green） */
const SERVICES = [
  { cls: 'svc-ad', e: 'JOB AD AGENCY', name: '求人広告代理店', href: '/service/ad/',
    desc: '新卒・中途・インターンの求人媒体を、採りたい職種・人数・時期から比べて選ぶところから。申込と、申し込んだあとの運用まで。',
    price: '媒体の料金は正規料金のまま・上乗せなし' },
  { cls: 'svc-scout', e: 'SCOUT', name: 'スカウト代行', href: '/service/scout/',
    desc: '主要なスカウト媒体の候補者検索・文面づくり・送信・日程調整までを代行します。',
    price: '月額0円のプランから' },
  { cls: 'svc-offerbox', e: 'OFFERBOX', name: 'OfferBox運用代行', href: 'https://offerboxapp.com/',
    desc: '新卒スカウトのOfferBoxを、検索条件・オファー文面・承認後の面談まで運用します。',
    price: '入社承諾時のみ20万円の完全成果報酬' },
  { cls: 'svc-green', e: 'GREEN', name: 'Green運用代行', href: '/service/green/',
    desc: 'IT/Web業界の求人媒体Greenで、エンジニア・PdM・デザイナー・ビジネス職の採用を運用します。',
    price: '完全成果報酬50万円／面談課金2万円／月額10万円〜の3プラン（税別）' },
  { cls: 'svc-infra', e: 'INFRA', name: '長期インターン採用（Infra）', href: '/service/infra/',
    desc: '長期インターン求人サイトInfraの掲載と運用。求人原稿から選考、受け入れまで。',
    price: 'サブスク2ヶ月20万円〜・デポジット1名9万円〜' },
  { cls: 'svc-wantedly', e: 'WANTEDLY', name: 'Wantedly販売代理店', href: '/wantedly/',
    desc: 'Wantedlyの申込から、会社ページ・ストーリー・募集・スカウトの運用代行まで。',
    price: '料金はWantedlyの正規料金のまま' },
];

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function partials() {
  const t = fs.readFileSync(path.join(__dirname, 'assets', 'partials.html'), 'utf8');
  const hd = t.match(/<header class="hd">[\s\S]*?<\/header>/)[0];
  const ft = t.slice(t.indexOf('<footer class="ft">'));
  return { hd: hd.replace(/\{\{CTA_HREF\}\}/g, CTA_TOP), ft: ft.replace(/\{\{CTA_HREF\}\}/g, CTA_TOP).trim() };
}

function page({ title, desc, url, body, jsonld, image }) {
  const { hd, ft } = partials();
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#0F1F4D">
<link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="採用メディア｜株式会社エージェントベスト">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:locale" content="ja_JP">
${image ? `<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/b2b.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-cta]');if(a&&window.gtag)gtag('event','cta_click',{cta_location:'top-'+a.getAttribute('data-cta')});});</script>
</head>
<body>
${hd}
<main class="wrap">
${body}
</main>
${ft}
<!-- ab-chat:start --><script src="/ab-chat.js" defer data-ab-chat data-site="saiyomedia" data-mode="business" data-label="採用メディア トップ"></script><!-- ab-chat:end -->
</body>
</html>
`;
}

/* 記事カード（営業転職 Career と同じ：カテゴリ名＋タイトル） */
const card = (a, PILLAR) => `<a class="card" href="/media/${esc(a.slug)}/"><span>${esc((PILLAR[a.pillar] || {}).name || '')}</span><b>${esc(a.title)}</b></a>`;

function topHtml({ all, byPillar, PILLARS, PILLAR, image }) {
  /* 業界・職種・規模のチップ：媒体比較（hikaku）の series と target から（今の /media/ トップと同じ出どころ） */
  const chipsOf = series => all
    .filter(a => a.pillar === 'hikaku' && a.series === series && a.target)
    .sort((x, y) => String(x.target).localeCompare(String(y.target), 'ja'))
    .map(a => `<li><a href="/media/${esc(a.slug)}/">${esc(a.target)}</a></li>`).join('');
  const entries = [
    { h: '業界から読む', lead: '業界ごとに、新卒・中途で先に検討する媒体と、その業界で起きやすいつまずき。', s: '業界別' },
    { h: '職種から読む', lead: '採りたい職種から、どの媒体のどの機能を使うかを逆算。', s: '職種別' },
    { h: '会社の規模・フェーズから読む', lead: '採用人数・人事の体制・資金調達の段階で、合う媒体の組み合わせは変わります。', s: '規模・フェーズ別' },
  ].map(e => ({ ...e, chips: chipsOf(e.s) })).filter(e => e.chips);

  /* 柱ごと：シリーズ（テーマ）の数が多いので、シリーズの先頭1本ずつを最大8本。足りなければ新しい順で埋める */
  const pillarSec = p => {
    const list = byPillar[p.key] || [];
    const seen = new Set(), pick = [];
    list.forEach(a => { const k = a.series || a.slug; if (!seen.has(k) && pick.length < 8) { seen.add(k); pick.push(a); } });
    list.forEach(a => { if (pick.length < 8 && !pick.includes(a)) pick.push(a); });
    return `<section class="ls" id="p-${p.key}">
  <h2>${esc(p.name)}<small style="font-weight:600;color:var(--ink-3);font-size:12.5px;margin-left:8px">${list.length.toLocaleString()}本</small></h2>
  <p class="ls__lead">${esc(p.lead)}</p>
  <div class="cards">${pick.map(a => card(a, PILLAR)).join('')}</div>
  <a class="ls__more" href="/media/${p.key}/">${esc(p.name)}の記事をすべて見る →</a>
</section>`;
  };

  const body = `<nav class="crumb" aria-label="パンくず"><span>採用メディア</span></nav>
<section class="hero">
  <p class="hero__e">SAIYO MEDIA</p>
  <h1>どの媒体で採るか。<br>どう運用するか。</h1>
  <p>採用ご担当者さまのための採用メディア。OfferBox・Wantedly・ワンキャリア・Green・Infraの使いこなしから、業界・職種・会社の規模ごとの求人媒体の選び方まで、${all.length.toLocaleString()}本の記事で解説しています。運営は、求人媒体の申込と運用代行を手がける株式会社エージェントベストです。</p>
  <div class="hero__btns"><a class="btn btn--wh" href="#service" data-cta="hero-service">サービスを見る</a><a class="btn btn--pri" href="${CTA_TOP}" data-cta="hero">無料で相談する</a></div>
</section>

<section class="ls" id="service">
  <h2>採用ご担当者さま向けサービス</h2>
  <p class="ls__lead">読んで終わりにしないために。媒体選びから運用の代行まで、必要なところだけ外に出せます。</p>
  <div class="svcs">${SERVICES.map(s => `<a class="svc ${s.cls}" href="${s.href}" data-cta="svc-${s.cls.slice(4)}"><span class="svc__e">${s.e}</span><b>${esc(s.name)}</b><p>${esc(s.desc)}</p><span class="svc__price">${esc(s.price)}</span><span class="svc__go">サービスの詳細を見る →</span></a>`).join('')}</div>
</section>

<section class="ls">
  <h2>媒体・テーマから読む</h2>
  <ul class="chips">${PILLARS.map(p => `<li><a href="/media/${p.key}/">${esc(p.name)}<small>${(byPillar[p.key] || []).length}</small></a></li>`).join('')}<li><a href="/media/tag/">タグから探す</a></li><li><a href="/media/all/">記事一覧<small>${all.length.toLocaleString()}</small></a></li></ul>
</section>

${entries.map(e => `<section class="ls">
  <h2>${e.h}</h2>
  <p class="ls__lead">${e.lead}</p>
  <ul class="chips">${e.chips}</ul>
</section>`).join('\n')}

<section class="ls">
  <h2>新着記事</h2>
  <div class="cards">${all.slice(0, 8).map(a => card(a, PILLAR)).join('')}</div>
  <a class="ls__more" href="/media/">新着順の一覧を見る →</a>
</section>

${PILLARS.map(pillarSec).join('\n')}

<aside class="cta">
  <p class="cta__h">CONSULTING</p>
  <h2>読んでも決めきれないときは、相談してください</h2>
  <p>採りたい職種・人数・時期から、取り扱いのある媒体を横並びで比べます。申し込んだあとの運用まで、手が回らないところだけ外に出せます。相談は無料、営業のお電話はしません。</p>
  <div class="cta__b"><a class="btn btn--pri" href="${CTA_TOP}" data-cta="band">無料で相談する</a><a class="btn btn--wh" href="#service" data-cta="band-service">サービスを見る</a></div>
</aside>`;

  return page({
    title: '採用メディア｜求人媒体の選び方と運用｜株式会社エージェントベスト',
    desc: `OfferBox・Wantedly・ワンキャリア・Green・Infraの運用ノウハウと、業界・職種・規模ごとの求人媒体の選び方を${all.length.toLocaleString()}本の記事で解説。求人広告代理店・スカウト代行・媒体の運用代行の株式会社エージェントベストが運営しています。`,
    url: '/', body, image,
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: '採用メディア', url: SITE + '/', publisher: { '@type': 'Organization', name: '株式会社エージェントベスト', url: 'https://www.agent-best.net/' } },
      { '@context': 'https://schema.org', '@type': 'ItemList', name: '採用ご担当者さま向けサービス', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: s.href.startsWith('http') ? s.href : SITE + s.href })) },
    ],
  });
}

/* /service/ … サービスの一覧（ヘッダー・パンくずから来る人向けの軽いページ） */
function serviceIndexHtml() {
  const body = `<nav class="crumb" aria-label="パンくず"><a href="/">採用メディア</a> › <span>サービス</span></nav>
<section class="hero"><p class="hero__e">SERVICES</p><h1>採用ご担当者さま向けサービス</h1><p>媒体選びから、申込、運用の代行まで。必要なところだけ外に出せます。</p></section>
<div class="svcs">${SERVICES.map(s => `<a class="svc ${s.cls}" href="${s.href}"><span class="svc__e">${s.e}</span><b>${esc(s.name)}</b><p>${esc(s.desc)}</p><span class="svc__price">${esc(s.price)}</span><span class="svc__go">サービスの詳細を見る →</span></a>`).join('')}</div>
<p class="note" style="margin-top:18px">人材紹介（求人のご依頼）は <a href="https://www.agent-best.net/business/">株式会社エージェントベストの採用ご担当者さまページ</a> をご覧ください。</p>`;
  return page({ title: '採用ご担当者さま向けサービス一覧｜株式会社エージェントベスト', desc: '求人広告代理店・スカウト代行・OfferBox運用代行・Green運用代行・長期インターン採用（Infra）・Wantedly販売代理店。媒体選びから運用の代行まで。', url: '/service/', body });
}

function buildTop(dir, data) {
  fs.writeFileSync(path.join(dir, 'index.html'), topHtml(data), 'utf8');
  fs.mkdirSync(path.join(dir, 'service'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'service', 'index.html'), serviceIndexHtml(), 'utf8');
  console.log('記事トップ（/）とサービス一覧（/service/）を書き出しました');
}

module.exports = { buildTop, SERVICES };
