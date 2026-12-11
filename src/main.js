export function add(numberStr) {
  if (numberStr === "" ){
    return 0;
  }
  if (numberStr.length > 0){
    let numberList = numberStr.split(",").map(Number);
    let result = 0;
    numberList.forEach(element => {
        result += element
    });
    return result
  }
}