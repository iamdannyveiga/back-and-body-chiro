'use client'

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
    </>
  )
}
