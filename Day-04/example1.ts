// function myFunction()
// {
//     if(true)
//     {
//         var mynum=25;
//     }
//     console.log(mynum);
// }

// console.log('---Function Call---')
// myFunction();

function myFunction()
{
    if(true)
    {
        let mynum=25;
        console.log('Inside block value: ',mynum)
    }
    let mynum=55;
    console.log('Outside block value :',mynum);
}

console.log('---Function Call---')
myFunction();