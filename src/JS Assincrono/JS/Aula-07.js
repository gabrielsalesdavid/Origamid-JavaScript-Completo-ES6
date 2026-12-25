// Aula 07: History API

window.history;
window.history.back();
window.history.forward();
window.history.pushState(null, null, 'teste.html');

window.addEventListener('popstate', () => {
    fetchPage(window.location.pathname);
});

async function fetchPage(url) {
    const pageResponse = await fetch(url);
    const pageText = await pageResponse.text();
    window.history.pushState(null, null, url);
}

