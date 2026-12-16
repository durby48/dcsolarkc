// Google Tag Manager, rendered in <head> by app/layout.tsx.
//
// The root layout also wraps the employee sign-in and the /operations console
// (finance, jobs, HR records), so the snippet checks the path first and never
// loads there. Links between the public site and those pages are full page
// loads (plain <a>), so the container cannot carry over from a public page.
// Google's <noscript> iframe is left out: it could not be limited by path.
const GTM_ID = "GTM-N92SGDM8";

const snippet = `(function(w,d,s,l,i){
if(/^\\/(login|operations)(\\/|$)/.test(w.location.pathname))return;
w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;

export function GoogleTagManager() {
  return <script id="google-tag-manager" dangerouslySetInnerHTML={{ __html: snippet }} />;
}
