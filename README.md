# Keval Rathod · Analytics portfolio

Aa package ma Astro website, editable content, public CV, Pages CMS setup ane GitHub Pages deployment workflow chhe. Offline preview alag HTML file chhe. Preview ma karela local edits live site par save thata nathi.

## 1. Publish karta pela

- Contact email, remote availability, education, services ane project descriptions verify karje. Public CV ma phone number rakhyo nathi. Original PDF badlayo nathi.
- Zidio na be case studies ma direct GitHub links chhe. Finance project ni repository URL male tyare Projects ma GitHub field ma paste karje. Khali URL hoy to button hide thashe.
- Cover illustrations samjuti mate chhe. Finance chart resume na figures parthi banavyo chhe. Actual dashboard screenshots hoy to CMS ma Cover ane Images ma upload karje.
- Resume mathi lidheli tran credential entries chhe. Certificate ni asli copy athva verification URL male tyare j add karje.
- Public repository ma uploaded files ane commit history publicly joi shakay chhe. Published bandh hoy to pan private files, client records, secret keys ke confidential drafts ahi na mukta. Public certificate copy ma jarur vagarni personal details kadhi nakhje.

## 2. GitHub Pages par host karva

1. ZIP extract karje. Project na root ma package.json, package-lock.json, astro.config.mjs, src, public, content, .pages.yml ane .github/workflows/deploy.yml dekhava joie. Dot thi sharu thati files pan copy karvi jaruri chhe.
2. GitHub par KevalRathod12 account ma navi khali public repository banavje. Name KevalRathod12.github.io rakhje. Jo e repo already hoy to ene overwrite karvani jarur nathi. Alag naam jem ke analytics-portfolio pan chale. Workflow site path automatic set kare chhe.
3. GitHub Desktop ma khali repo clone kari, extracted project ni andarni badhi files clone na root ma copy karje. Parent folder ke ZIP upload karvani jarur nathi. Commit to main ane Push origin karje.
4. GitHub repository → Settings → Pages → Build and deployment → Source → GitHub Actions select karje.
5. Actions → Publish portfolio → Run workflow → main select karje. Pela push vakhat Pages enable na hoy to pehli run fail thai shake. Settings check kari run fari karje.
6. Successful run ma github-pages deployment ni URL kholje. Name KevalRathod12.github.io mate expected address https://kevalrathod12.github.io/ chhe. Biji repository mate end ma /repository-name/ aavshe.
7. Live site par menu, CV, links ane contact email test karje. Work With Me page ni live link remote opportunities mate share kari shakay. Tya Print / Save PDF thi one-page profile banashe.

## 3. Code lakhya vagar changes

1. https://app.pagescms.org par GitHub thi sign in karje. Pages CMS ni GitHub App install karti vakhat fakt portfolio repository select karje.
2. Repository ane main branch kholje. Root ma .pages.yml file hoy etle editing forms malse. Admin access GitHub permissions par aadharit chhe.
3. Profile ma personal details, headline, About, Photo, Resume PDF, email, LinkedIn, GitHub, availability ane remote work details edit karje. Photo square crop ma saras lagse. Change pachi Save karje.
4. Projects, Services ke Certificates ma New entry kholje. Title ane required fields bharje. Order ma nano number pela dekhase. Published on kari save karish tyare website na build ma entry include thashe. Featured projects mathi pela 3 ane featured credentials mathi pela 6 homepage par aavshe.
5. Projects ane Services mate Slug unique rakhje. Dakhla tarike sales-margin-review. Fakt lowercase English letters, numbers ane vachche hyphen. Publish karya pachi Slug badalvathi e page ni old link tuti jashe.
6. Project ma GitHub field ma full repository URL mukje. Dashboard ma public report URL, Report ma downloadable file ane Images ma screenshots muki shakay. Service field ma related service no slug mukje. Screenshot ne click karva thi large preview khulshe.
7. Certificates ma Image thumbnail, File PDF, Identifier credential ID ane URL public verification mate chhe. Issuer ane type sachu lakhje. Date ma year athva month ane year lakhje.
8. Entry edit karva list mathi kholje. Website parthi temporary hide karva Published off karje. Permanently entry remove karva Delete vapraje. Media alag thi manage thay chhe. Biji entry e j file vaparti hoy to ene delete na karti.
9. Save karta Git commit thashe. Actions ni latest run successful thay pachi public changes dekhase. Build fail thay to Actions ma error joi duplicate slug ke missing required value sudharje. Git revert thi previous version restore kari shakay.

## 4. Developer quick start

Use Node.js 24 and npm. Run the following commands in the extracted folder.

```sh
npm ci
npm run dev
```

To test the production build locally, run the following.

```sh
npm run build
npm run preview
```

- Routes and templates live under src/pages and src/components. Global styles live in src/styles/site.css. Client interactions live in public/ui.js.
- The content folders hold JSON records. CMS uploads go to public/uploads. Source changes and content commits both trigger the main branch workflow.
- The social share image is public/share.png. Replace it if branding changes. The CV PDF is a separate upload. Editing the profile does not regenerate it.
- Public contact links launch the visitor’s email app. There is no submission database. The copy button can be used without an email app.
- No analytics trackers or API secrets are included. Fonts are bundled at build time. Keep the notices in licenses with redistributed builds.
- The offline HTML is a review copy. Share and print links should be used on the deployed site.
