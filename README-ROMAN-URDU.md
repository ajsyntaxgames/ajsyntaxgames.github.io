# AJ Syntax — GitHub Pages Website

Ye ek **unique light-theme mobile games portfolio website** hai. GitHub Pages par free publish hoti hai.

## Important: Kya verified hai aur kya abhi missing hai?

Confirmed information:
- Developer / brand: **AJ Syntax**
- Contact email: **anahstudio64@gmail.com**

Abhi user ne Google Play developer URL, actual game links, verified legal owner ka naam, postal address, Trader status aur installed ad/analytics SDKs provide nahi kiye. Isliye:
- Koi fake game, fake downloads, fake rating ya fake Play Store link add **nahi** kiya gaya.
- Games section public par clean **collection updating** design dikhata hai, jab tak real games add na hon.
- Privacy Policy aur Terms **editable professional drafts** hain; inki statements ko actual Unity apps aur Play Console Data Safety se match karna hai.
- Legal owner/address blank rakha gaya hai, kisi aur account ka naam ya address copy nahi kiya.
- Terms mein IAP/subscriptions ko **sirf agar available ho** wali language di gayi hai. Ads-only confirm hone par unwanted purchase wording hata sakte ho.

## Files

```
index.html            Homepage — one page design
privacy.html          Privacy Policy — 17 sections
terms.html            Terms & Conditions — 17 sections
content.js            Games, tagline, email, socials aur text edit karo
legal-info.js         Legal owner/address, dates, trader identity edit karo
script.js             Homepage functionality
legal-page.js         Legal pages mein shared details show karta hai
style.css             Theme, layout, responsive styling
assets/logo.svg       Placeholder editable AJ logo
assets/hero-world.svg Original 3D-inspired illustrated artwork
assets/games/         Apni original game screenshots yahan rakho
```

## GitHub par upload (step by step)

1. ZIP **extract** karo. ZIP khud GitHub par upload nahi karni.
2. GitHub mein repository banao. Agar repository ka naam `YOURUSERNAME.github.io` hoga to URL `https://YOURUSERNAME.github.io/` hoga. Warna URL `https://YOURUSERNAME.github.io/REPO-NAME/` hoga.
3. `Add file` -> `Upload files`. ZIP ke andar ki **sari files aur folders** root mein upload karo; sirf `index.html` nahi.
4. `Commit changes` click karo.
5. `Settings` -> `Pages` -> `Deploy from a branch` -> `main` -> `/(root)` -> `Save`.
6. Site publish hone ke baad `privacy.html` aur `terms.html` bhi check karo.

## Games add/delete kaise karni hain?

`content.js` open karo, `games: [` dhoondo. Iske andar real game ka object add karo:

```js
{
  title: "Your Actual Game",
  genre: "Simulation",
  description: "Actual features ki short description.",
  image: "assets/games/my-game.jpg",
  playUrl: "https://play.google.com/store/apps/details?id=ACTUAL.PACKAGE.NAME",
  featured: true
},
```

- `assets/games/` mein apni screenshot upload karna.
- Jitni marzi games add kar sakte ho. Remove karne ke liye uska object delete karo.
- Category filter games ki `genre` values se khud ban jata hai.
- Modal detail popup aur Google Play button automatically show hote hain.
- Agar Google Play developer URL maloom ho to `developerStoreUrl` mein paste karo. Optional field hai.

## Email, Tagline aur Logo

- `content.js`: `email`, `tagline`, `heroLine1`, `heroLine2`, `heroDescription`, `socials` edit karo.
- `legal-info.js`: same email aur legal details ko update karo.
- `assets/logo.svg` replace kar sakte ho, filename/path same rakhna; logo SVG/PNG hona chahiye (PNG use karo to `content.js` path aur HTML favicon/logo paths update karo).

## Trader Status — important

Official Google Play documentation (as checked December 2026):
https://support.google.com/googleplay/android-developer/answer/17594752

Agar AJ Syntax account Trader hai:
- `legal-info.js` mein **verified legalName** aur **verified postalAddress** set karo; ye details public page par show hongi.
- Google Play Console mein overall Trader declaration aur **har applicable app ka Trader status** confirm karo.
- App ke Terms URL ke liye `https://YOURUSERNAME.github.io/terms.html` (ya repo path wala URL) use karo.
- Legal compliance self-certification complete karo jahan Play Console maange.
- Personal Trader accounts ke contact phone aur address public display requirements official policies ke mutabiq hoti hain.

**IMPORTANT:** Legal owner/address tabhi publish karna jab woh *isi* AJ Syntax account ke verified details hon. Is package mein ye fields empty hain, is liye full Trader legal identity abhi final nahi hai.

## Privacy Policy aur SDK disclosures

`privacy.html` mein conditional descriptions hain. Har actual game ke SDKs check karo. Example providers jin ka section diya gaya hai: AdMob, AppLovin, Meta, Liftoff, Unity, Chartboost, Yandex, Firebase Analytics, Crashlytics. Is ka matlab ye **nahi** ke sab AJ Syntax games mein installed hain. Jo networks active nahi, unka misleading implication avoid karo; aur jo network extra installed hai, woh add karo.

Play Console -> App content -> Data safety, Target audience, Ads, Content ratings ko actual SDK data handling ke sath match karo.

## Pages ke links

Homepage: `https://YOURUSERNAME.github.io/`
Privacy: `https://YOURUSERNAME.github.io/privacy.html`
Terms: `https://YOURUSERNAME.github.io/terms.html`

Ye website static HTML/CSS/JS hai — kisi paid hosting/backend ki zaroorat nahi.
