'use strict';
document.documentElement.lang = chrome.i18n.getUILanguage();
document.querySelectorAll('[data-t]').forEach(e => { e.textContent = chrome.i18n.getMessage(e.dataset.t); });
const radios = [...document.querySelectorAll('input')];
chrome.storage.local.get('rol').then(({ rol }) => radios.forEach(r => { r.checked = r.value === rol; }));
radios.forEach(r => r.addEventListener('change', () => chrome.storage.local.set({ rol: r.value })));
