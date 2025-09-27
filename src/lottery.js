function lottery(n){
    let arr=new Array(n);
    for(let i=0;i<n;i++){
        arr[i]=Math.floor(Math.random()*10);
    }
    return arr;
}
export {lottery};

function calculateSum(ticket) {
  let sum = 0;
  for (let i = 0; i < ticket.length; i++) {
    sum += ticket[i];
  }
  return sum;
}
export {calculateSum};