function add(a) {
  return function (b) {
    return a + b;
  };
}

const a=add(2)(3); 
console.log(a);