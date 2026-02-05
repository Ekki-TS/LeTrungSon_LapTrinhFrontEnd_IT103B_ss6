let n = Number(prompt("Nhập số phần tử của mảng:"));

if (n < 0) {
    console.log("Số lượng phần tử không được nhỏ hơn 0");
} else {
    let arr = [];

    for (let i = 0; i < n; i++) {
        arr.push(Number(prompt("Nhập phần tử thứ " + (i + 1) + ":")));
    }

    if (n === 0) {
        console.log("Không phải dãy số fibonacci");
    } else {
        let isFibo = true;

        for (let i = 2; i < arr.length; i++) {
            if (arr[i] !== arr[i - 1] + arr[i - 2]) {
                isFibo = false;
                break;
            }
        }

        if (isFibo) {
            console.log("Là dãy số fibonacci");
        } else {
            console.log("Không phải dãy số fibonacci");
        }
    }
}
