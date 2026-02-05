let arr = [];
let choice;

do {
    choice = Number(prompt(
        "================== MENU ===================\n" +
        "1. Nhập số phần tử và giá trị các phần tử\n" +
        "2. In ra giá trị các phần tử đang quản lý\n" +
        "3. In ra các phần tử chẵn và tính tổng\n" +
        "4. In ra giá trị lớn nhất và nhỏ nhất\n" +
        "5. In ra các số nguyên tố và tính tổng\n" +
        "6. Nhập một số và thống kê số lần xuất hiện\n" +
        "7. Thêm một phần tử vào vị trí chỉ định\n" +
        "8. Thoát\n" +
        "============================================\n" +
        "Lựa chọn của bạn:"
    ));

    switch (choice) {
        case 1:
            let n = Number(prompt("Nhập số phần tử:"));
            if (n <= 0) {
                console.log("Số lượng phần tử không hợp lệ");
                break;
            }
            arr = [];
            for (let i = 0; i < n; i++) {
                arr.push(Number(prompt("Nhập phần tử thứ " + (i + 1) + ":")));
            }
            break;

        case 2:
            if (arr.length === 0) {
                console.log("Mảng đang rỗng");
            } else {
                console.log(arr.join(" "));
            }
            break;

        case 3:
            let sumEven = 0;
            let evenArr = [];

            for (let i = 0; i < arr.length; i++) {
                if (arr[i] % 2 === 0) {
                    evenArr.push(arr[i]);
                    sumEven += arr[i];
                }
            }

            if (evenArr.length === 0) {
                console.log("Không có số chẵn");
            } else {
                console.log("Số chẵn:", evenArr.join(" "));
                console.log("Tổng:", sumEven);
            }
            break;

        case 4:
            if (arr.length === 0) {
                console.log("Mảng đang rỗng");
                break;
            }

            let max = arr[0];
            let min = arr[0];

            for (let i = 1; i < arr.length; i++) {
                if (arr[i] > max) max = arr[i];
                if (arr[i] < min) min = arr[i];
            }

            console.log("Lớn nhất:", max);
            console.log("Nhỏ nhất:", min);
            break;

        case 5:
            let primes = [];
            let sumPrime = 0;

            for (let i = 0; i < arr.length; i++) {
                let num = arr[i];
                let isPrime = num > 1;

                for (let j = 2; j <= Math.sqrt(num); j++) {
                    if (num % j === 0) {
                        isPrime = false;
                        break;
                    }
                }

                if (isPrime) {
                    primes.push(num);
                    sumPrime += num;
                }
            }

            if (primes.length === 0) {
                console.log("Không có số nguyên tố");
            } else {
                console.log("Số nguyên tố:", primes.join(" "));
                console.log("Tổng:", sumPrime);
            }
            break;

        case 6:
            let x = Number(prompt("Nhập số cần tìm:"));
            let count = 0;

            for (let i = 0; i < arr.length; i++) {
                if (arr[i] === x) {
                    count++;
                }
            }

            console.log("Số lần xuất hiện:", count);
            break;

        case 7:
            let value = Number(prompt("Nhập giá trị cần thêm:"));
            let index = Number(prompt("Nhập vị trí cần thêm (0 → " + arr.length + "):"));

            if (index < 0 || index > arr.length) {
                console.log("Vị trí không hợp lệ");
            } else {
                arr.splice(index, 0, value);
                console.log("Mảng sau khi thêm:", arr.join(" "));
            }
            break;

        case 8:
            console.log("Thoát chương trình");
            break;

        default:
            console.log("Lựa chọn không hợp lệ");
    }

} while (choice !== 8);
