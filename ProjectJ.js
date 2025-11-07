function upDate(previewPic) {
    console.log("Événement déclenché !");
    console.log("Texte alternatif:", previewPic.alt);
    console.log("Source de l'image:", previewPic.src);

    document.getElementById('image').innerHTML = previewPic.alt;
    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
    document.getElementById('image').style.color = "white";
    document.getElementById('image').style.textShadow = "2px 2px 4px rgba(0,0,0,0.7)";
    
    previewPic.classList.add('active');
}

function unDo() {
    console.log("Retour à l'état initial");

    document.getElementById('image').style.backgroundImage = "url('')";
    document.getElementById('image').innerHTML = "Survolez une image ci-dessous pour l'afficher ici";
    document.getElementById('image').style.color = "#666";
    document.getElementById('image').style.textShadow = "none";
    
    var images = document.getElementsByClassName('preview');
    for (var i = 0; i < images.length; i++) {
        images[i].classList.remove('active');
    }
}

function initializeGallery() {
    console.log("Page chargée - initialisation de la galerie");
    addTabIndexAttributes();
}

function addTabIndexAttributes() {
    console.log("Ajout des attributs tabindex...");
    
    var images = document.getElementsByClassName('preview');
    
    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute('tabindex', '0');
        console.log("Tabindex ajouté à l'image " + (i + 1));
    }
    
    console.log("Tous les attributs tabindex ont été ajoutés - total: " + images.length + " images");
}

document.addEventListener('DOMContentLoaded', function () {
    console.log("Galerie photo chargée !");
});