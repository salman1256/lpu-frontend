// const student={sid:12,sname:'sam',sfee:5500.75};

// let student_id=student.sid;
// let student_name=student.sname;
// let student_fee=student.sfee;

// console.log('Student Details');

// console.log(student_id+'->'+student_name+'->'+student_fee);
// Let us use destructuring 
//------------------------------------------
// const student={sid:12,sname:'sam',sfee:5500.75};
// const{sid,sname,sfee}=student;
// console.log('Student Details');

// console.log(sid+'->'+ sname +'->'+sfee);
//--------------------------------------------------

const student={sid:12,sname:'sam',sfee:5500.75};
const{sid:roll_number,sname:student_name,sfee:fee}=student;
console.log('Student Details after rename');

console.log(roll_number+'->'+ student_name +'->'+fee);

//------------------------------------
