
// language change js
let currentLang = sessionStorage.getItem("lang");
if (!currentLang) {
    val("English");
} else {
    val(currentLang);
}

function val(selectedLang) {
    sessionStorage.setItem("lang", selectedLang);

    let English = document.getElementById("en");
    let Hindi = document.getElementById("hi");
    let Gujrati = document.getElementById("gu");

    if (selectedLang === "English") {

        document.getElementById("body");
        $(".english").show();
        $(".hindi, .gujrati").hide();

        English.checked = true;
        Hindi.checked = false;
        Gujrati.checked = false;
    }

    if (selectedLang === "Hindi") {
        document.getElementById("body");
        $(".hindi").show();
        $(".english, .gujrati").hide();
        English.checked = false;
        Hindi.checked = true;
        Gujrati.checked = false;
    }

    if (selectedLang === "Gujrati") {
        document.getElementById("body");
        $(".gujrati").show();
        $(".english, .hindi").hide();
        English.checked = false;
        Hindi.checked = false;
        Gujrati.checked = true;
    }
}

// ---------------------------------------------------------------------------
// Sounds
//   swiper.mp3  slide change (define.js)     pop.mp3    home / back button
//   pranam.mp3  plays on the Pranam page (pranam.js)
//   topic.mp3   topics, points and menu tabs   Eng / Hin / Guj .mpeg  language toggle
// ---------------------------------------------------------------------------

// One Audio object per sound, restarted on every play.
function playSound(audio) {
    try {
        audio.currentTime = 0;
        var attempt = audio.play();
        if (attempt !== undefined) {
            attempt.catch(function () { });
        }
    } catch (error) { }
}

// Leaving the page on the click would cut the sound off, so navigation waits a moment.
function playSoundThenNavigate(audio, href, delayMs) {
    playSound(audio);
    setTimeout(function () {
        window.location.href = href;
    }, delayMs || 150);
}

var topicAudio = new Audio("./assets/audio/topic.mp3");
var popAudio = new Audio("./assets/audio/pop.mp3");
var swiperAudio = new Audio("./assets/audio/swiper.mp3");

// Language toggle: only on a real click of E / H / G.
var langAudio = {
    English: new Audio("./assets/audio/Eng.mpeg"),
    Hindi: new Audio("./assets/audio/Hin.mpeg"),
    Gujrati: new Audio("./assets/audio/Guj.mpeg")
};
document.querySelectorAll('#language input[type="radio"]').forEach(function (input) {
    input.addEventListener("click", function () {
        playSound(langAudio[input.value]);
    });
});

// Home / back button. Delegated, so it runs after the page's own handler: when index.js has
// already handled the click (changed state, preventDefault) the sound only plays; a plain link
// to another page plays pop first and then follows the link.
$(document).on("click", ".back-btn, .home-pill", function (event) {
    var href = this.getAttribute("href");
    if (event.isDefaultPrevented() || !href || event.ctrlKey || event.metaKey || event.shiftKey) {
        playSound(popAudio);
        return;
    }
    event.preventDefault();
    playSoundThenNavigate(popAudio, href);
});

// index.html opens topics / points with its own exit animation (index.js): sound only.
$(document).on("click", ".topic-button, .pointer-button, .menu-button", function () {
    playSound(topicAudio);
});

// Topic tabs on the define / essential pages: topic sound, then open the page.
$(document).on("click", ".menu-item", function (event) {
    var href = this.getAttribute("href");
    if (event.isDefaultPrevented() || !href || event.ctrlKey || event.metaKey || event.shiftKey) { return; }
    event.preventDefault();
    if (this.classList.contains("is-current")) {
        playSound(topicAudio);
        return;
    }
    playSoundThenNavigate(topicAudio, href, 850);
});

// Arrow to the Pranam page: topic sound, then open the page.
$(document).on("click", ".pranam-link, .slide-link", function (event) {
    var href = this.getAttribute("href");
    if (event.isDefaultPrevented() || !href || event.ctrlKey || event.metaKey || event.shiftKey) { return; }
    event.preventDefault();
    playSoundThenNavigate(topicAudio, href, 600);
});
