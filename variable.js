// VARIABLEx
// Syntax: var NAMAVARIABLE
var programName = "JCWD";
console.log(programName);

// Rules nama variable
// 1. nama variable tidak boleh ambigu
var streetName = "Bung Karno";

// nama variable tidak bisa ditulia dengan camelCase, PascalCase, snake_case
var studentName;
var StudentName;
var student_name;

//  student school module
var studentScoreModule01 = 100;
var StudentScoreModule01 = 90;
var student_score_module01 = 70;
console.log(studentScoreModule01);
console.log(student_score_module01);

// nama variable tidak bpleh diawali dengan angka atau special karakter (kecuali _ dan $)
// var 5tudent;
// var @student;
// var !student;
var _student; // boleh
var $tudent; //boleh

//                                  var        x         let           x   const
// nama variable boleh duplikat?     YES                  NO                  NO
var studentScore = 100;
var studentScore = 200;
console.log(studentScore);

const programName1 = `JCWD`;
const programName2 = `JCMD`;
console.log(programName1);

// Isi bisa diubah? var YES, let YES, const NO
// const examModule01Score = 100;
// examModule01Score = 80;
// console.log(examModule01Score); // 80

// punya aturan scope?

const footballName = `Timnas`;
{
  const footballName = `Malaysia`;
  console.log(footballName); // Malaysia
}
console.log(footballName); // Timnas
