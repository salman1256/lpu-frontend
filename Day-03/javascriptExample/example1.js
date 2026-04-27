function calcVolume(len,width,height)
{
    return len*width*height;
}

const cdim=[15,20,30]
// let volume=calcVolume(cdim[0],cdim[1],cdim[2]);
// console.log(volume);
/*
spread operator(...):
*/
console.log(calcVolume(...cdim))
