'use client'

const PIXEL_ID = '626382299024649'

export default function MetaPixel() {
  return (
    <script
      id="meta-pixel"
      dangerouslySetInnerHTML={{
        __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];function _lf(){if(f.__fbLoaded)return;f.__fbLoaded=1;t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);}function _arm(){setTimeout(_lf,5000);}if(b.readyState==='complete'){_arm();}else{f.addEventListener('load',_arm,{once:true});}['pointerdown','keydown','scroll','touchstart'].forEach(function(ev){f.addEventListener(ev,_lf,{once:true,passive:true});});}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`,
      }}
    />
  )
}
