document.addEventListener("DOMContentLoaded", function() {
    const przycisk = document.getElementById("oblicz");
    const wynik = document.getElementById("wynik");

    przycisk.addEventListener("click", function() {
        const waga = parseFloat(document.getElementById("waga").value);
        const wzrost = parseFloat(document.getElementById("wzrost").value);

        if (isNaN(waga) || isNaN(wzrost) || waga <= 0 || wzrost < 0) {
            wynik.textContent = "Wprowadź poprawne dane!";
            wynik.style.color = "red";
            return;
        }
        
        if (wzrost === 0) {
            wynik.textContent = "Ty głuptasie ^_o!";
            wynik.style.color = "pink";
            return;
        }

        const wzrostM = wzrost / 100; 
        const bmi = (waga / (wzrostM * wzrostM)).toFixed(2);
        let klasyfikacja = "";
        let kolor = "";

        if (bmi < 18.5) {
            klasyfikacja = "Niedowaga";
            kolor = "blue";
        } else if (bmi >= 18.5 && bmi < 24.9) {
            klasyfikacja = "Waga prawidłowa";
            kolor = "green";
        } else if (bmi >= 25 && bmi < 29.9) {
            klasyfikacja = "Nadwaga";
            kolor = "orange";
        } else if (bmi >= 30) {
            klasyfikacja = "Otyłość";
            kolor = "red";
        }

        wynik.innerHTML = `Twoje BMI wynosi: ${bmi}<br>Klasyfikacja: ${klasyfikacja}`;
        wynik.style.color = kolor;
    });
});
