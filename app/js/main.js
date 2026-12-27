const app = document.getElementById('app');
app.innerHTML = '<h1>Istanbul</h1>';
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
window.__baklava = { ready: true };
