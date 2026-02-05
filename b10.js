let arr = [];
let choice;

do {
    choice = Number(prompt(
        "================== MENU ===================\n" +
        "1. Nhập số phần tử và giá trị các phần tử\n" +
        "2. In ra giá trị các phần tử đang quản lý\n" +
        "3. In ra các phần tử chẵn, tính tổng và sắp xếp giảm dần\n" +
        "4. In ra giá trị lớn nhất, nhỏ nhất và vị trí của chúng\n" +
        "5. In ra các số nguyên tố và tính tổng\n" +
        "6. Nhập một số và đếm số lần xuất hiện\n" +
        "7. Thêm một phần tử vào vị trí chỉ định\n" +
        "8. Xóa một phần tử theo giá trị\n" +
        "9. Sắp xếp mảng tăng dần hoặc giảm dần\n" +
        "0. Thoát\n" +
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
            let evenArr = [];
            let sumEven = 0;

            for (let i = 0; i < arr.length; i++) {
                if (arr[i] % 2 === 0) {
                    evenArr.push(arr[i]);
                    sumEven += arr[i];
                }
            }

            evenArr.sort((a, b) => b - a);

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
            let maxPos = 0;
            let minPos = 0;

            for (let i = 1; i < arr.length; i++) {
                if (arr[i] > max) {
                    max = arr[i];
                    maxPos = i;
                }
                if (arr[i] < min) {
                    min = arr[i];
                    minPos = i;
                }
            }

            console.log("Lớn nhất:", max, "Vị trí:", maxPos);
            console.log("Nhỏ nhất:", min, "Vị trí:", minPos);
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
            let x = Number(prompt("Nhập số cần đếm:"));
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
                console.log(arr.join(" "));
            }
            break;

        case 8:
            let delValue = Number(prompt("Nhập giá trị cần xóa:"));
            let found = false;

            for (let i = 0; i < arr.length; i++) {
                if (arr[i] === delValue) {
                    arr.splice(i, 1);
                    found = true;
                    break;
                }
            }

            if (!found) {
                console.log("Không tìm thấy phần tử cần xóa");
            } else {
                console.log(arr.join(" "));
            }
            break;

        case 9:
            let order = prompt("Nhập 'tang' hoặc 'giam':");                         

            if (order === "tang") {
                arr.sort((a, b) => a - b);
                console.log(arr.join(" "));
            } else if (order === "giam") {
                arr.sort((a, b) => b - a);
                console.log(arr.join(" "));
            } else {
                console.log("Lựa chọn không hợp lệ");
            }
            break;

        case 0:
            console.log("Thoát chương trình");
            break;

        default:
            console.log("Lựa chọn không hợp lệ");
    }

} while (choice !== 0);
