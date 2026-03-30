//function takes three variables and returns the largest of the three
//assuming alll three variables a,b and c
// if a is greater than b and c,then return a
// if b is greater than a and c,then return b
// if c is greater than a and b,then return c
function findthelargestofthree(a,b,c){
    if (a>b && a>c){ 
        return a;
    }
    else if (b>a && b>c){
        return b;
    }
    else {
        return c;
    }
}
console.log(findthelargestofthree(14,20,60));