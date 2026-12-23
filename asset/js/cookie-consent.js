// /* =============================================================
//    ITS COOKIE CONSENT — drop-in consent banner + script gatekeeper
//    -------------------------------------------------------------
//    Include this ONE file on every page, right before </body>:

//      <script src="assets/cookie/cookie-consent.js"></script>

//    That's it. No other HTML needed — the banner builds itself.

//    HOW TO ADD A REAL TRACKER (e.g. Google Analytics) LATER:
//    Scroll down to the "REGISTER YOUR TRACKERS HERE" section below
//    and follow the pattern shown. Until you add something there,
//    this file does nothing except show the banner and remember
//    the visitor's choice — it has zero trackers built in.
//    ============================================================= */
// (function(){
//   "use strict";

//   var STORAGE_KEY = 'its-cookie-consent'; // { necessary:true, analytics:bool, marketing:bool, ts:number }
//   var CONSENT_VERSION = 1; // bump this if you ever change what categories exist; forces re-prompt

//   /* ---------------------------------------------------------
//      1. REGISTER YOUR TRACKERS HERE
//      ---------------------------------------------------------
//      Each entry is a function that injects ONE tracker's script
//      tag(s) into the page. It will ONLY be called after the
//      visitor has consented to that category.

//      EXAMPLE — Google Analytics (GA4):
//      analytics: [
//        function(){
//          var s = document.createElement('script');
//          s.async = true;
//          s.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX';
//          document.head.appendChild(s);
//          window.dataLayer = window.dataLayer || [];
//          function gtag(){ window.dataLayer.push(arguments); }
//          gtag('js', new Date());
//          gtag('config', 'G-XXXXXXX');
//        }
//      ],

//      EXAMPLE — Meta Pixel:
//      marketing: [
//        function(){
//          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
//          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
//          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
//          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
//          document,'script','https://connect.facebook.net/en_US/fbevents.js');
//          fbq('init', 'YOUR_PIXEL_ID');
//          fbq('track', 'PageView');
//        }
//      ]
//      --------------------------------------------------------- */
//   var TRACKERS = {
//     necessary: [
//       // Nothing to register here — "necessary" cookies (login, theme,
//       // cart, etc.) are whatever your site already sets natively.
//       // This category exists so the banner can show it as always-on.
//     ],
//     analytics: [
//   function(){
//     var s = document.createElement('script');
//     s.async = true;
//     s.src = 'https://www.googletagmanager.com/gtag/js?id=G-LNDHZK8K88';
//     document.head.appendChild(s);
//     window.dataLayer = window.dataLayer || [];
//     function gtag(){ window.dataLayer.push(arguments); }
//     gtag('js', new Date());
//     gtag('config', 'G-LNDHZK8K88');
//   }
// ],
//     marketing: [
//       // ← paste your Meta Pixel / LinkedIn Insight Tag loader function(s) here
//     ]
//   };

//   /* ---------------------------------------------------------
//      2. STATE HELPERS
//      --------------------------------------------------------- */
//   function getConsent(){
//     try{
//       var raw = localStorage.getItem(STORAGE_KEY);
//       if(!raw) return null;
//       var parsed = JSON.parse(raw);
//       if(parsed.v !== CONSENT_VERSION) return null;
//       return parsed;
//     }catch(e){ return null; }
//   }
//   function saveConsent(obj){
//     obj.v = CONSENT_VERSION;
//     obj.ts = Date.now();
//     try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); }catch(e){}
//   }
//   function runTrackers(consent){
//     ['analytics','marketing'].forEach(function(cat){
//       if(consent[cat]){
//         (TRACKERS[cat]||[]).forEach(function(fn){
//           try{ fn(); }catch(err){ console.error('[cookie-consent] tracker failed:', cat, err); }
//         });
//       }
//     });
//   }

//   /* ---------------------------------------------------------
//      3. STYLES (scoped, matches ITS theme variables)
//      --------------------------------------------------------- */
//   var css = ''
//   + '#cc-banner{position:fixed;left:0;right:0;bottom:0;z-index:3000;background:var(--surface,#fbf8f5);'
//   + 'border-top:1px solid var(--border,rgba(60,40,28,0.12));box-shadow:0 -8px 32px rgba(26,31,54,0.12);'
//   + 'padding:20px 24px;transform:translateY(110%);transition:transform .4s cubic-bezier(.34,1.2,.64,1);'
//   + 'font-family:"Nunito Sans",sans-serif}'
//   + '#cc-banner.cc-show{transform:translateY(0)}'
//   + '#cc-banner .cc-inner{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:28px;flex-wrap:wrap}'
//   + '#cc-banner .cc-icon{width:44px;height:44px;border-radius:12px;background:var(--teal-glow,rgba(37,99,235,.08));'
//   + 'border:1px solid var(--border2,rgba(37,99,235,.25));display:flex;align-items:center;justify-content:center;'
//   + 'color:var(--teal,#2563eb);font-size:19px;flex-shrink:0}'
//   + '#cc-banner .cc-text{flex:1;min-width:240px}'
//   + '#cc-banner .cc-text strong{display:block;font-family:"Syne",sans-serif;font-size:14.5px;font-weight:700;'
//   + 'color:var(--white,#2c2018);margin-bottom:4px}'
//   + '#cc-banner .cc-text p{margin:0;font-size:13px;line-height:1.6;color:var(--text,#6e5a4e);max-width:620px}'
//   + '#cc-banner .cc-text a{color:var(--teal,#2563eb);text-decoration:underline;font-weight:600}'
//   + '#cc-banner .cc-btns{display:flex;gap:10px;flex-wrap:wrap;flex-shrink:0}'
//   + '.cc-btn{font-family:"Syne",sans-serif;font-size:12.5px;font-weight:700;letter-spacing:.2px;'
//   + 'padding:11px 20px;border-radius:8px;cursor:pointer;transition:all .2s;white-space:nowrap;border:1.5px solid transparent}'
//   + '.cc-btn-reject{background:transparent;border-color:var(--border,rgba(60,40,28,0.12));color:var(--text,#6e5a4e)}'
//   + '.cc-btn-reject:hover{border-color:var(--border2,rgba(37,99,235,.25));color:var(--teal,#2563eb)}'
//   + '.cc-btn-manage{background:transparent;border-color:var(--border2,rgba(37,99,235,.25));color:var(--teal,#2563eb)}'
//   + '.cc-btn-manage:hover{background:var(--teal-glow,rgba(37,99,235,.08))}'
//   + '.cc-btn-accept{background:linear-gradient(135deg,var(--teal,#2563eb),var(--teal-dim,#1d4ed8));color:#fff;'
//   + 'box-shadow:0 4px 16px rgba(37,99,235,.25)}'
//   + '.cc-btn-accept:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(37,99,235,.32)}'
//   + '@media(max-width:760px){#cc-banner .cc-inner{flex-direction:column;align-items:stretch;text-align:left}'
//   + '#cc-banner .cc-btns{width:100%}.cc-btn{flex:1}}'
//   /* Preferences modal */
//   + '#cc-modal-overlay{position:fixed;inset:0;z-index:3100;background:rgba(10,8,6,.55);backdrop-filter:blur(3px);'
//   + 'opacity:0;pointer-events:none;transition:opacity .25s ease;display:flex;align-items:center;justify-content:center;padding:20px}'
//   + '#cc-modal-overlay.cc-show{opacity:1;pointer-events:all}'
//   + '#cc-modal{width:100%;max-width:480px;background:var(--surface,#fbf8f5);border-radius:18px;'
//   + 'border:1px solid var(--border,rgba(60,40,28,0.12));box-shadow:0 30px 80px rgba(0,0,0,.25);'
//   + 'transform:translateY(16px) scale(.97);transition:transform .3s cubic-bezier(.34,1.4,.64,1);max-height:86vh;'
//   + 'display:flex;flex-direction:column;overflow:hidden}'
//   + '#cc-modal-overlay.cc-show #cc-modal{transform:translateY(0) scale(1)}'
//   + '#cc-modal .cc-modal-hdr{padding:22px 26px;border-bottom:1px solid var(--border,rgba(60,40,28,0.12));'
//   + 'display:flex;align-items:center;justify-content:space-between;flex-shrink:0}'
//   + '#cc-modal .cc-modal-hdr h3{font-family:"Playfair Display",serif;font-size:1.2rem;font-weight:800;'
//   + 'color:var(--white,#2c2018)}'
//   + '#cc-modal-close{background:none;border:none;font-size:18px;color:var(--muted,#a9938a);cursor:pointer;'
//   + 'width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;transition:all .2s}'
//   + '#cc-modal-close:hover{background:var(--bg2,#efe2da);color:var(--white,#2c2018)}'
//   + '#cc-modal .cc-modal-body{padding:18px 26px;overflow-y:auto;flex:1}'
//   + '.cc-cat{display:flex;gap:14px;align-items:flex-start;padding:16px 0;border-bottom:1px solid var(--border,rgba(60,40,28,0.12))}'
//   + '.cc-cat:last-child{border-bottom:none}'
//   + '.cc-cat-info{flex:1}'
//   + '.cc-cat-info strong{display:block;font-family:"Syne",sans-serif;font-size:13.5px;font-weight:700;'
//   + 'color:var(--white,#2c2018);margin-bottom:3px}'
//   + '.cc-cat-info p{margin:0;font-size:12.5px;color:var(--text,#6e5a4e);line-height:1.6}'
//   + '.cc-cat-always{font-family:"Syne",sans-serif;font-size:10.5px;font-weight:700;letter-spacing:1px;'
//   + 'text-transform:uppercase;color:var(--muted,#a9938a)}'
//   /* toggle switch */
//   + '.cc-switch{position:relative;width:42px;height:24px;flex-shrink:0;margin-top:2px}'
//   + '.cc-switch input{opacity:0;width:0;height:0;position:absolute}'
//   + '.cc-switch .cc-slider{position:absolute;inset:0;background:var(--border,rgba(60,40,28,0.18));'
//   + 'border-radius:30px;cursor:pointer;transition:background .25s}'
//   + '.cc-switch .cc-slider::before{content:"";position:absolute;width:18px;height:18px;left:3px;top:3px;'
//   + 'background:#fff;border-radius:50%;transition:transform .25s;box-shadow:0 1px 4px rgba(0,0,0,.2)}'
//   + '.cc-switch input:checked + .cc-slider{background:var(--teal,#2563eb)}'
//   + '.cc-switch input:checked + .cc-slider::before{transform:translateX(18px)}'
//   + '.cc-switch input:disabled + .cc-slider{background:var(--teal,#2563eb);opacity:.45;cursor:not-allowed}'
//   + '#cc-modal .cc-modal-ftr{padding:18px 26px;border-top:1px solid var(--border,rgba(60,40,28,0.12));'
//   + 'display:flex;gap:10px;flex-wrap:wrap;flex-shrink:0}'
//   + '#cc-modal .cc-modal-ftr .cc-btn{flex:1}'
//   + '#cc-settings-link{cursor:pointer}';

//   var styleTag = document.createElement('style');
//   styleTag.id = 'cc-styles';
//   styleTag.textContent = css;
//   document.head.appendChild(styleTag);

//   /* ---------------------------------------------------------
//      4. BUILD BANNER MARKUP
//      --------------------------------------------------------- */
//   var banner = document.createElement('div');
//   banner.id = 'cc-banner';
//   banner.setAttribute('role','dialog');
//   banner.setAttribute('aria-label','Cookie consent');
//   banner.innerHTML =
//     '<div class="cc-inner">'
//       + '<div class="cc-icon"><i class="bi bi-cookie"></i></div>'
//       + '<div class="cc-text">'
//         + '<strong>We use cookies</strong>'
//         + '<p>We use necessary cookies to make our site work, and optional analytics/marketing cookies to understand traffic and improve our services. Read our <a href="privacy.html">Privacy Policy</a> for details.</p>'
//       + '</div>'
//       + '<div class="cc-btns">'
//         + '<button class="cc-btn cc-btn-reject" id="cc-reject">Reject Non-Essential</button>'
//         + '<button class="cc-btn cc-btn-manage" id="cc-manage">Manage Preferences</button>'
//         + '<button class="cc-btn cc-btn-accept" id="cc-accept">Accept All</button>'
//       + '</div>'
//     + '</div>';
//   document.body.appendChild(banner);

//   var overlay = document.createElement('div');
//   overlay.id = 'cc-modal-overlay';
//   overlay.innerHTML =
//     '<div id="cc-modal" role="dialog" aria-label="Cookie preferences">'
//       + '<div class="cc-modal-hdr"><h3>Cookie Preferences</h3>'
//         + '<button id="cc-modal-close" aria-label="Close"><i class="bi bi-x-lg"></i></button></div>'
//       + '<div class="cc-modal-body">'
//         + '<div class="cc-cat">'
//           + '<label class="cc-switch"><input type="checkbox" checked disabled><span class="cc-slider"></span></label>'
//           + '<div class="cc-cat-info"><strong>Strictly Necessary</strong>'
//           + '<p>Required for the site to function — login, security, and saved preferences like dark/light mode. Cannot be disabled.</p></div>'
//         + '</div>'
//         + '<div class="cc-cat">'
//           + '<label class="cc-switch"><input type="checkbox" id="cc-toggle-analytics"><span class="cc-slider"></span></label>'
//           + '<div class="cc-cat-info"><strong>Analytics</strong>'
//           + '<p>Helps us understand how visitors use the site, so we can improve it. No data is sold.</p></div>'
//         + '</div>'
//         + '<div class="cc-cat">'
//           + '<label class="cc-switch"><input type="checkbox" id="cc-toggle-marketing"><span class="cc-slider"></span></label>'
//           + '<div class="cc-cat-info"><strong>Marketing</strong>'
//           + '<p>Not currently in use. If we run ads in future, this category will measure and improve their relevance \u2014 your earlier choice will still be respected.</p></div>'
//         + '</div>'
//       + '</div>'
//       + '<div class="cc-modal-ftr">'
//         + '<button class="cc-btn cc-btn-reject" id="cc-modal-reject">Reject All</button>'
//         + '<button class="cc-btn cc-btn-accept" id="cc-modal-save">Save Preferences</button>'
//       + '</div>'
//     + '</div>';
//   document.body.appendChild(overlay);

//   /* ---------------------------------------------------------
//      5. WIRE UP BEHAVIOR
//      --------------------------------------------------------- */
//   function showBanner(){ requestAnimationFrame(function(){ banner.classList.add('cc-show'); }); }
//   function hideBanner(){ banner.classList.remove('cc-show'); }
//   function openModal(){
//     document.getElementById('cc-toggle-analytics').checked = false;
//     document.getElementById('cc-toggle-marketing').checked = false;
//     var existing = getConsent();
//     if(existing){
//       document.getElementById('cc-toggle-analytics').checked = !!existing.analytics;
//       document.getElementById('cc-toggle-marketing').checked = !!existing.marketing;
//     }
//     overlay.classList.add('cc-show');
//   }
//   function closeModal(){ overlay.classList.remove('cc-show'); }

//   function finalize(consentObj){
//     saveConsent(consentObj);
//     hideBanner();
//     closeModal();
//     runTrackers(consentObj);
//   }

//   document.getElementById('cc-accept').addEventListener('click', function(){
//     finalize({ necessary:true, analytics:true, marketing:true });
//   });
//   document.getElementById('cc-reject').addEventListener('click', function(){
//     finalize({ necessary:true, analytics:false, marketing:false });
//   });
//   document.getElementById('cc-manage').addEventListener('click', openModal);
//   document.getElementById('cc-modal-close').addEventListener('click', closeModal);
//   overlay.addEventListener('click', function(e){ if(e.target===overlay) closeModal(); });
//   document.getElementById('cc-modal-reject').addEventListener('click', function(){
//     finalize({ necessary:true, analytics:false, marketing:false });
//   });
//   document.getElementById('cc-modal-save').addEventListener('click', function(){
//     finalize({
//       necessary:true,
//       analytics: document.getElementById('cc-toggle-analytics').checked,
//       marketing: document.getElementById('cc-toggle-marketing').checked
//     });
//   });

//   /* Public hook: add <a id="cc-settings-link"> anywhere (e.g. footer) to reopen preferences */
//   document.addEventListener('click', function(e){
//     if(e.target && e.target.id === 'cc-settings-link'){
//       e.preventDefault();
//       openModal();
//     }
//   });

//   /* ---------------------------------------------------------
//      6. INIT — decide whether to show banner or just run trackers
//      --------------------------------------------------------- */
//   var existingConsent = getConsent();
//   if(existingConsent){
//     runTrackers(existingConsent);
//   } else {
//     showBanner();
//   }

// })();