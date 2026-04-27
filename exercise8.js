function discount(totalamount) {
  let  totalNet = totalamount > 100 ?  totalamount * 0.1 : totalamount * 0.05
  return totalNet
}