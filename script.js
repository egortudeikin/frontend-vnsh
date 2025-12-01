const bchange = document.getElementById('button-change');
const bsave = document.getElementById('button-save');
const iname = document.getElementById('input-name');
const pname = document.getElementById('name');
const bins = document.getElementById('bins')

let originalValue = bchange.innerText;

bchange.addEventListener('click', function() {
    bchange.style.display = 'none';
    pname.style.display = 'none';

    iname.style.display = 'inline-block';
    bsave.style.display = 'inline-block';

    iname.value = originalValue;

    iname.focus();

    iname.addEventListener('blur', function() {
    originalValue = iname.value;

    pname.innerText = originalValue;

    iname.style.display = 'none';
    bsave.style.display = 'none';

    bchange.style.display = 'inline-block';
    pname.style.display = 'inline-block';
    })
})