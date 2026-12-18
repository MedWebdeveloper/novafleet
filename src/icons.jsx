import React from 'react';
const paths={
 logo:<><path d="M5 18 11.8 5l7.2 13H5Z"/><path d="m8 12 4 3 4-3M4 20h16"/></>,
 overview:<><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
 car:<><path d="m4 12 2-5h12l2 5M3 12h18v6H3zM5 18v2m14-2v2M6 15h2m8 0h2"/></>,
 map:<><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/></>,
 history:<><path d="M3 12a9 9 0 1 0 3-7M3 4v5h5M12 7v6l4 2"/></>,
 chart:<><path d="M4 19V5m0 14h16M8 15v-4m5 4V7m5 8v-6"/></>,
 settings:<><circle cx="12" cy="12" r="3"/><path d="m10 3 4 0 1 3 3 1 3 3v4l-3 1-1 3-3 3h-4l-1-3-3-1-3-3v-4l3-1 1-3z"/></>,
 search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
 refresh:<><path d="M20 11a8 8 0 0 0-14-5L3 9m0-5v5h5m-4 4a8 8 0 0 0 14 5l3-3m0 5v-5h-5"/></>,
 plus:<path d="M12 5v14M5 12h14"/>,minus:<path d="M5 12h14"/>,
 target:<><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></>,
 pin:<><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
 chevron:<path d="m9 18 6-6-6-6"/>,down:<path d="m6 9 6 6 6-6"/>,close:<path d="m6 6 12 12M18 6 6 18"/>,
 check:<path d="m5 12 4 4L19 6"/>,menu:<path d="M4 6h16M4 12h16M4 18h16"/>,download:<><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
 bolt:<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>,park:<><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M10 17V7h3a3 3 0 1 1 0 6h-3"/></>,
 wrench:<path d="M14 6a5 5 0 0 0-6 6l-5 5a2 2 0 0 0 3 3l6-6a5 5 0 0 0 6-6l-4 4-3-3z"/>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,fuel:<><rect x="4" y="3" width="10" height="18" rx="2"/><path d="M6 7h6M14 11h2a3 3 0 0 1 3 3v4a2 2 0 0 0 4 0V9l-3-3M3 21h12"/></>,
 user:<><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,route:<><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M9 6h7a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8h7"/></>,
 info:<><circle cx="12" cy="12" r="9"/><path d="M12 10v6m0-9h.01"/></>,edit:<><path d="m4 17 13-13 3 3L7 20H4zM14 7l3 3"/></>,
 shield:<><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6z"/><path d="m8 12 3 3 5-5"/></>,
 layers:<><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>
};
export default function Icon({name,size=20,...props}) {return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]??paths.car}</svg>}
