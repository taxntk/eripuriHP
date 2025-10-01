const menu = document.querySelectorAll('.menu li a');
const contents = document.querySelectorAll('.contents li');


// console.log(menu);
// console.log(contents);


for (let i = 0; i < menu.length; i++) {
    menu[i].addEventListener('click', function (e) {
        e.preventDefault();

        for (let j = 0; j < menu.length; j++) {
            menu[j].classList.remove('active');
        }
        for (let j = 0; j < contents.length; j++) {
            contents[j].classList.remove('active');
        }

        menu[i].classList.add('active');
        contents[i].classList.add('active');
    });
}


const btn = document.getElementsByTagName('button');
const text = document.getElementsByTagName('h2');


    btn[0].addEventListener('click', function () {
    text[0].classList.add('close');
    });

    menu[1].addEventListener('click', function () {
    text[0].classList.remove('close');

    });