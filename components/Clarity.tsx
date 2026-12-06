'use client'

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID
const TRACKING_VERSION = 'chiroflow_external_tracking_2026_06_26_v2'

export default function Clarity() {
  return (
    <>
      <script
        id="chiroflow-tracking-marker"
        dangerouslySetInnerHTML={{
          __html: `window.__chiroflowWebsiteTrackerVersion="${TRACKING_VERSION}";window.__chiroflowWebsiteTrackerInstalled=true;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:"chiroflow_tracker_loaded",tracker_version:"${TRACKING_VERSION}",tracker_mode:"native_server_crm"});`,
        }}
      />
      {CLARITY_ID ? (
        <script
          id="ms-clarity"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};function _lc(){if(c.__clLoaded)return;c.__clLoaded=1;var t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;var y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);}function _arm(){setTimeout(_lc,5000);}if(l.readyState==="complete"){_arm();}else{c.addEventListener("load",_arm,{once:true});}["pointerdown","keydown","scroll","touchstart"].forEach(function(ev){c.addEventListener(ev,_lc,{once:true,passive:true});});})(window,document,"clarity","script","${CLARITY_ID}");`,
          }}
        />
      ) : null}
    </>
  )
}
