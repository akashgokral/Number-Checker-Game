const input = document.getElementById("inpt");
const button = document.getElementById("btn");
const output = document.getElementById("output_div");
// To get input value

const validateNo = (randomNo, number) => {
  if (randomNo == number) {
    output.innerHTML = `${number} and ${randomNo} are same numbers 😮`;
  } else {
    output.innerHTML = `${number} and ${randomNo} are different numbers 🤣`;
  }
  console.log(randomNo, number);
};

const genNo = () => {
  let randomNo = Math.floor(Math.random() * 10);
  let number = input.value;
  //   console.log(randomNo);

  validateNo(randomNo, number);
};

button.addEventListener("click", () => {
  if (input.value === "") {
    output.innerHTML = "Please enter a number!";
  } else if (isNaN(input.value)) {
    output.innerHTML = `${input.value} is not a number!`;
  } else {
    genNo();
  }
  input.value = "";
});
