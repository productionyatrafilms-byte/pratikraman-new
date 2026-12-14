(function ($) {
    var $stage = $("#stage");
    var slideCount = parseInt($stage.attr("data-slides"), 10) || 0;
    var $info = $(".info-window");

    void document.body.offsetWidth;
    window.setTimeout(function () {
        $("body").removeClass("is-entering");
    }, 60);

    // exceptions.html: the arrow to the Pranam page appears on the last slide only
    var $pranamLink = $(".pranam-link");

    function showPranamLink(swiper) {
        $pranamLink.toggleClass("is-visible", swiper.isEnd);
    }

    if (slideCount > 0) {
        var slider = new Swiper(".slider-swiper", {
            direction: "horizontal",
            slidesPerView: "auto",
            centeredSlides: true,
            spaceBetween: 0,
            speed: 600,
            effect: "slide",
            grabCursor: true,
            keyboard: {
                enabled: true,
                onlyInViewport: true
            },
            touchRatio: 1,
            resistance: true,
            resistanceRatio: 0.85,
            navigation: {
                nextEl: ".slider-arrow-next",
                prevEl: ".slider-arrow-prev"
            },
            on: {
                slideChange: function () {
                    playSound(swiperAudio);
                    showPranamLink(this);
                    $info.attr("data-current", this.activeIndex + 1);
                }
            }
        });
        showPranamLink(slider);
    }

})(jQuery);
