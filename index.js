// const sayName = () => {
//  var name = 'Saber';
//  console.log("the name is: " + name);
// }

// sayName();

var a = 5;
function testMe() {
  var b = 10;

  var user = {
    name:'Saber',
    country: 'Bangladesh'
  }

  function  testAgain(){
    console.log("inside testAgain");

  }
  testAgain();
  console.log("the value of a is: " + a);
}
testMe();