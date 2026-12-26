//reading.js-  a week of reading

let sum = 0;
let bigDays = 0;

for (let day =1; day <=7; day++){
    const pages = 10 + day;
    if (day ===4){
        continue;
    }
    sum += pages;

    if (pages >13) {
        bigDays++;
    }
}
let average = sum / 6;
 let bookPages = 0;
 let bookDays = 0;
while (bookPages <= 200) {
    bookPages +=15;
    bookDays++;
}
console.log(sum);
console.log(average);
console.log(bigDays);
console.log(`Day : ${bookDays}, Pages: ${bookPages}, Sum: ${sum}`)