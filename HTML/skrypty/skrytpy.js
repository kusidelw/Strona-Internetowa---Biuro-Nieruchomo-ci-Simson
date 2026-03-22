
// funkcja przewijanej galerii mieszkań (na podstawie https://www.w3schools.com/howto/howto_js_slideshow.asp)

function plusSlides(przycisk, n) {
    // A. Znajdź kontener (rodzica), w którym znajduje się kliknięty przycisk
    let kontener = przycisk.parentElement;
    
    // B. Znajdź wszystkie slajdy TYLKO w tym konkretnym kontenerze
    let slajdy = kontener.getElementsByClassName("mySlides");
    
    // C. Sprawdź, który slajd jest teraz widoczny (ma klasę 'aktywny')
    let indeksAktywnego = -1;
    
    for (let i = 0; i < slajdy.length; i++) {
        if (slajdy[i].classList.contains("aktywny")) {
            indeksAktywnego = i;
            // Ukrywamy obecny slajd (zabieramy klasę)
            slajdy[i].classList.remove("aktywny");
            break; 
        }
    }

    // Zabezpieczenie: Jeśli żaden nie był aktywny, zacznij od pierwszego
    if (indeksAktywnego === -1) indeksAktywnego = 0;

    // D. Oblicz nowy indeks
    let nowyIndeks = indeksAktywnego + n;

    // E. Zapętlanie (Karuzela)
    // Jeśli poszliśmy za daleko w prawo -> wróć na początek
    if (nowyIndeks >= slajdy.length) {
        nowyIndeks = 0;
    }
    // Jeśli poszliśmy za daleko w lewo -> idź na koniec
    if (nowyIndeks < 0) {
        nowyIndeks = slajdy.length - 1;
    }

    // F. Pokaż nowy slajd (nadaj klasę)
    slajdy[nowyIndeks].classList.add("aktywny");
}