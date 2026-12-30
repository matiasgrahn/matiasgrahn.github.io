
/* ==========================================
   GLOBAAALIT MUUTTUJAT & ELEMENTIT
   ========================================== */
const openBtn = document.getElementById("open-powershell");
const modal = document.getElementById("powershell-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.querySelector(".close-modal");

const openThesisBtn = document.getElementById("open-thesis");
const thesisModal = document.getElementById("thesis-modal");
const closeThesisBtn = document.querySelector(".close-thesis-modal");
const thesisModalBody = document.getElementById("thesis-modal-body");

/* ==========================================
   FUNKTIO POWERSHELL.HTML MODAALI
   ========================================== */
// Etsi tämä kohta modaalit.js tiedostosta
openBtn.addEventListener("click", function(e) {
    e.preventDefault();
    
    fetch('powershell.html')
        .then(response => response.text())
        .then(html => {
            modalBody.innerHTML = html;
            modal.style.display = "block";
            document.body.style.overflow = "hidden";

            fetch('IT-diagnostiikka.ps1')
    .then(res => res.text())
    .then(code => {
        const codeDisplay = document.getElementById('powershell-code-display');
        if (codeDisplay) {
            codeDisplay.textContent = code;
            // Lisätään luokka, jotta Prisma tietää kielen
            codeDisplay.className = "language-powershell"; 
            // Käsketään Prismaa värittämään koodi
            Prism.highlightElement(codeDisplay);
        }
    });
        });
});

// Sulje klikkaamalla ruksia
closeModalBtn.onclick = function() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

// Sulje klikkaamalla ikkunan ulkopuolelle
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

function copyCode(buttonElement) {
    // Haetaan teksti uudella ID:llä
    const codeDisplay = document.getElementById('powershell-code-display');
    
    if (!codeDisplay || codeDisplay.innerText === "Ladataan koodia...") {
        console.warn("Koodia ei ole vielä ladattu tai elementtiä ei löydy.");
        return;
    }

    const codeText = codeDisplay.innerText;

    navigator.clipboard.writeText(codeText).then(() => {
        // Visuaalinen palaute napille
        const originalText = buttonElement.innerText;
        buttonElement.innerText = "Kopioitu!";
        buttonElement.style.backgroundColor = "#28a745"; // Vihreä

        setTimeout(() => {
            buttonElement.innerText = originalText;
            buttonElement.style.backgroundColor = ""; // Palauttaa alkuperäisen CSS:stä
        }, 2000);
    }).catch(err => {
        console.error('Kopiointi epäonnistui: ', err);
    });
}
/* ==========================================
   FUNKTIO THESIS_CONTENT.HTML MODAALI
   ========================================== */

openThesisBtn.addEventListener("click", function(e) {
    e.preventDefault();
    fetch('thesis_content.html') // Luodaan tämä tiedosto seuraavaksi
        .then(response => response.text())
        .then(data => {
            thesisModalBody.innerHTML = data;
            thesisModal.style.display = "block";
            document.body.style.overflow = "hidden";
        });
});

closeThesisBtn.onclick = function() {
    thesisModal.style.display = "none";
    document.body.style.overflow = "auto";
}
