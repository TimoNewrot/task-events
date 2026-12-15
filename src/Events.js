/*
   1. Создайте функцию createButton()...
*/
export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';
    button.addEventListener('click', () => {
        button.remove();
    });
    document.body.appendChild(button);
}

/*
   2. Создайте функцию createArrList(arr)...
*/
export function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        li.setAttribute('title', item);

        li.addEventListener('mouseenter', () => {
            li.setAttribute('title', li.textContent);
        });

        ul.appendChild(li);
    });

    document.body.appendChild(ul);
}

/*
   3. Создайте функцию createLink()...
*/
export function createLink() {
    const link = document.createElement('a');
    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';

    let clicked = false;

    link.addEventListener('click', (event) => {
        if (!clicked) {
            event.preventDefault();
            link.textContent = link.textContent + ' ' + link.href;
            clicked = true;
        }
    });

    document.body.appendChild(link);
}

/*
   4. Создайте функцию createList()...
*/
export function createList() {
    const ul = document.createElement('ul');
    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    function addLi() {
        const li = document.createElement('li');
        li.textContent = 'Пункт';

        li.addEventListener('click', () => {
            li.textContent += '!';
        });

        ul.appendChild(li);
    }

    addLi();

    button.addEventListener('click', addLi);

    document.body.appendChild(ul);
    document.body.appendChild(button);
}