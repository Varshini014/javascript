function calculator() {
    let weightinput = prompt("Enter your weight");
    let heightinput = prompt("Enter your height");

    let weight = parseFloat(weightinput);
    let height = parseFloat(heightinput);

    let heightinm = height / 100;

    let bmi = weight / (heightinm * heightinm);

    document.getElementById("result").innerHTML = `
    your bmi is ${bmi.toFixed(2)}`;

}