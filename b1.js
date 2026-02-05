let input = prompt("Nhập 10 số nguyên: ");
let arrStr = input.split(",");
let arr = [];

for (let i = 0; i < arrStr.length; i++) {
    arr.push(Number(arrStr[i]));
}

let result = [];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] >= 10) {
        result.push(arr[i]);
    }
}

if (result.length > 0) {
    console.log(result.join(" "));
} else {
    console.log("Không có số nào lớn hơn 10");
}
