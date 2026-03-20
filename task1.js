let member = {
  fName: `Youssef Mohammed`,
  age: `23`,
  country: `Egypt`,
  fullDetails: function () {
    return `My name is ${this.fName}, My age is ${this.age}, and I live in ${this.country}`;
  },
};

console.log(member.fullDetails());
