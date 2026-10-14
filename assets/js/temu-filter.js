/* Todo a Crochet — filtro de categorías de la página "Ofertas Temu".
 * Sin dependencias: muestra/oculta las <section data-temu-category>
 * según la píldora pulsada. Si la página no trae [data-temu-filter],
 * el script no hace nada (carga diferida, ~20 líneas). */
(function () {
    var nav = document.querySelector('[data-temu-filter]');
    if (!nav) {
        return;
    }
    var buttons = nav.querySelectorAll('button[data-temu-show]');
    var sections = document.querySelectorAll('[data-temu-category]');
    if (!buttons.length || !sections.length) {
        return;
    }
    function apply(value) {
        Array.prototype.forEach.call(sections, function (section) {
            section.hidden = value !== 'todas' && section.getAttribute('data-temu-category') !== value;
        });
        Array.prototype.forEach.call(buttons, function (button) {
            var active = button.getAttribute('data-temu-show') === value;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }
    Array.prototype.forEach.call(buttons, function (button) {
        button.addEventListener('click', function () {
            apply(button.getAttribute('data-temu-show'));
        });
    });
    apply('todas');
})();
