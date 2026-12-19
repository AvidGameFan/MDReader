(function () {
    window.mdreaderPrepareEditorSource = function (editor) {
        editor.querySelectorAll('pre.mermaid').forEach(function (pre) {
            var code = document.createElement('code');
            code.className = 'language-mermaid';
            code.textContent = pre.textContent;
            pre.replaceChildren(code);
            pre.classList.remove('mermaid');
        });

        editor.querySelectorAll('span.math, div.math').forEach(function (node) {
            var block = node.tagName === 'DIV';
            var match = block
                ? node.textContent.match(/^\s*\\\[([\s\S]*)\\\]\s*$/)
                : node.textContent.match(/^\\\(([\s\S]*)\\\)$/);
            if (!match) throw new Error('Unrecognized math markup from Markdown.');
            var source = document.createElement(block ? 'pre' : 'code');
            source.className = 'math';
            source.textContent = block ? '$$' + match[1] + '$$' : '$' + match[1] + '$';
            node.replaceWith(source);
        });
    };

    window.mdreaderMathRule = {
        filter: function (node) {
            return (node.nodeName === 'CODE' || node.nodeName === 'PRE') && node.classList.contains('math');
        },
        replacement: function (content, node) {
            return node.nodeName === 'PRE' ? '\n\n' + node.textContent + '\n\n' : node.textContent;
        }
    };
})();
