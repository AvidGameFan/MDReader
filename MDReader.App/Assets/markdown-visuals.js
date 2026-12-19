(function () {
    var formulas = document.querySelectorAll('span.math, div.math');
    if (formulas.length && (!window.MathJax || typeof window.MathJax.typesetPromise !== 'function')) {
        var mathError = document.createElement('div');
        mathError.setAttribute('role', 'alert');
        mathError.textContent = 'Unable to render formulas: MathJax could not be loaded.';
        formulas[0].insertAdjacentElement('beforebegin', mathError);
    }

    var diagrams = document.querySelectorAll('pre.mermaid');
    if (!diagrams.length) return;

    function showError(diagram, error) {
        var message = document.createElement('div');
        message.setAttribute('role', 'alert');
        message.textContent = 'Unable to render Mermaid diagram: ' + error;
        diagram.insertAdjacentElement('afterend', message);
    }

    if (!window.mermaid) {
        diagrams.forEach(function (diagram) { showError(diagram, 'Mermaid could not be loaded.'); });
        return;
    }

    mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        suppressErrorRendering: true,
        theme: document.body.dataset.theme === 'dark' ? 'dark' : 'default'
    });

    (async function () {
        for (var i = 0; i < diagrams.length; i++) {
            var diagram = diagrams[i];
            try {
                var result = await mermaid.render('mdreader-mermaid-' + i, diagram.textContent);
                var output = document.createElement('div');
                output.className = 'mermaid-diagram';
                output.innerHTML = result.svg;
                diagram.replaceWith(output);
            } catch (error) {
                showError(diagram, error.message || String(error));
            }
        }
    })();
})();
