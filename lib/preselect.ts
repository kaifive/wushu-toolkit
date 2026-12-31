/**
 * Runs before first paint (inline in <head>), like the theme script. Tabs and
 * deep links read the URL only after hydration, so without this a link to
 * ?gender=female or ?athlete=… would show the default content first and then
 * swap. It pre-selects the tab panels named in the query with a temporary
 * style (removed once the Tabs components have synced), and marks deep links
 * so the athlete/scorecard lists stay hidden until they've opened the right item.
 */
export const PRESELECT_SCRIPT = `try{var q=new URLSearchParams(location.search),c="";["gender","division","view","age","ring"].forEach(function(p){var v=q.get(p);if(!v)return;v=v.replace(/["\\\\\\]]/g,"");var t='[data-tabs="'+p+'"]';c+=t+'>[data-tab-panel]{display:none!important}'+t+'>[data-tab-panel="'+v+'"]{display:block!important}'+t+'>[role=tablist]>[data-tab="'+v+'"]{background:var(--color-primary);color:var(--color-primary-ink)}'+t+'>[role=tablist]>[aria-selected=true]:not([data-tab="'+v+'"]){background:transparent;color:var(--color-ink-muted)}'});if(q.get("athlete")||q.get("event"))document.documentElement.classList.add("wt-deeplink");if(c){var s=document.createElement("style");s.id="wt-preselect";s.textContent=c;document.head.appendChild(s)}}catch(e){}`;
