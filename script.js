let name =  prompt('mani otim')
let age1 = prompt('mani yohsim')
let city = prompt('mani yurtim')

alert("Mening ismim " + name + ", yoshim " + age1 + ", men " + city + " shahridanman.");


alert('boshlash')
let age = prompt('yoshingizni kiriting')
if (age<=18) {
    alert('juda yosh')
}else if (age>=18) {
    let item = confirm('ishonching komili')
    alert(item)
}

alert('boshlash')
let muz = prompt('son kiriting')
let muz1 = prompt('son kiriting')
alert(muz + muz1)


let son = Math.floor(Math.random() * 101); 
alert(son);

if (son < 50) {
    alert("Past ball chiqadi");
} else if (son > 50) {
    alert("Baland ball chiqadi");
} else {
    alert("Teng chiqadi");
}