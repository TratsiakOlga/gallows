/* Пример1 создания функции:
function summ(a, b){
    return a + b;
}*/

/*Пример2.
let summ = function(a,b){
    return a + b;
}*/
/*Пример3
let summ = (a, b) => {
    return a + b;
}*/

//Если функция принимает один параметр, то можно без скобок (т.е. если принимает только а). Всегда возвращает только одно значение.
//let summ = (a, b) => a + b;

//чтобы из функции сделать генератор нужно добавить после слова function*. И вместо return
//такая функция создаст генератор (function* generate ()). Нужно задать переменную, чтобы она функционировала
 function* generate() {
    for(let i = 0; i < 10; i++){
        yield i;             //было return i;
    }
}

let gen = generate();

for(let m of gen){
    console.log(m);
}


console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());

function* show() {
    console.log('Step 1');
    yield; //получили результат и затормозили (вывели)

    console.log('Step 2');
    yield;

    console.log('Step 3');
    yield;
}

let s = show();

s.next();
s.next();

//let r = summ(1, 2);