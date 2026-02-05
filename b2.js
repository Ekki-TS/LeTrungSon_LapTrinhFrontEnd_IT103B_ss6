let input = prompt("Nhập các số nguyên, cách nhau bằng dấu phẩy:");

if (input.trim() === "") {
    console.log("Không có số lớn nhất");
} else {
    let arrStr = input.split(",");
    let arr = [];

    for (let i = 0; i < arrStr.length; i++) {
        arr.push(Number(arrStr[i]));
    }

    let max = arr[0];
    let position = 0;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
            position = i;
        }
    }

    console.log("Số lớn nhất:", max);
    console.log("Vị trí:", position);
}
