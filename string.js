function string(str){
    let string = ""
    for(let i = str.length-1;i>=0;i--){
        string=string+str[i]
    }
    console.log("Input is "+string)
    return string
}

function palindrome(str){
    let a = string(str)
    if (a == str)
        console.log("The entered value is Palindrome")
    else
        console.log("The entered value is not a Palindrome")
}
palindrome("noon")