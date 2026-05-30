function numberType(a){
    let no = ""
    if (a<0)
        no = a+ " is Negative number"
    else if (a>0)
        no = a+ " is Positive Number"
    else
        no = a+ " is the number entered"
    return no
}
console.log(numberType(-12))