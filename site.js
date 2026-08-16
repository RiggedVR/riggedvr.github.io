/* Adds a "Read more" toggle to any game blurb that overflows its three-line
   clamp. Whether it overflows depends on card width, so this re-checks on
   resize - a blurb that fits in three lines on a wide screen may need four
   in a single-column layout. */
(function () {
    'use strict';

    var blurbs = Array.prototype.slice.call(document.querySelectorAll('.game .blurb'));
    if (!blurbs.length) return;

    function clear(blurb) {
        var existing = blurb.nextElementSibling;
        if (existing && existing.classList.contains('more')) existing.remove();
        blurb.classList.remove('open');
    }

    function overflows(blurb) {
        return blurb.scrollHeight > blurb.clientHeight + 1;
    }

    function addToggle(blurb) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'more';
        button.textContent = 'Read more';
        button.setAttribute('aria-expanded', 'false');

        button.addEventListener('click', function () {
            var open = blurb.classList.toggle('open');
            button.textContent = open ? 'Read less' : 'Read more';
            button.setAttribute('aria-expanded', String(open));
        });

        blurb.insertAdjacentElement('afterend', button);
    }

    function refresh() {
        blurbs.forEach(function (blurb) {
            var wasOpen = blurb.classList.contains('open');
            clear(blurb);
            if (overflows(blurb)) {
                addToggle(blurb);
                if (wasOpen) blurb.nextElementSibling.click();
            }
        });
    }

    refresh();

    var timer;
    window.addEventListener('resize', function () {
        clearTimeout(timer);
        timer = setTimeout(refresh, 150);
    });
}());
