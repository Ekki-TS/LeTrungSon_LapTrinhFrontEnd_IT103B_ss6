let n = Number(prompt("Nhập số lượng phần tử của mảng:"));

if (n < 0) {
    console.log("Số lượng phần tử không được nhỏ hơn 0");
} else if (n === 0) {
    console.log("Mảng không có phần tử nào");
} else {
    let arr = [];

    for (let i = 0; i < n; i++) {
        arr.push(Number(prompt("Nhập phần tử thứ " + (i + 1) + ":")));
    }

    let max = -Infinity;
    let secondMax = -Infinity;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            secondMax = max;
            max = arr[i];
        } else if (arr[i] < max && arr[i] > secondMax) {
            secondMax = arr[i];
        }
    }

    if (secondMax === -Infinity) {
        console.log("Không tìm được số lớn thứ hai");
    } else {
        console.log(secondMax);
    }
}
