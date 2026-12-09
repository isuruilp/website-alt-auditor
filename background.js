chrome.action.onClicked.addListener(tab=>chrome.tabs.create({url:chrome.runtime.getURL('audit.html')+'?tab='+tab.id+'&url='+encodeURIComponent(tab.url||'')}));
