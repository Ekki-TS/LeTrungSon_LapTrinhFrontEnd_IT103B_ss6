let n = Number(prompt("Nhập số phần tử:"));

if (n === 0) {
    console.log("Không có ký tự số");
} else {
    let arr = [];
    
    for (let i = 0; i < n; i++) {
        let kyTu = prompt("Nhập ký tự thứ " + (i + 1) + ":");
        arr.push(kyTu);
    }

    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (!isNaN(arr[i]) && arr[i].trim() !== "") {
            result.push(arr[i]);
        }
    }

    if (result.length > 0) {
        console.log(result.join(" "));
    } else {
        console.log("Không có ký tự số");
    }
}
