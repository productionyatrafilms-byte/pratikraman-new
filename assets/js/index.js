(function ($) {
    var $stage = $("#stage");
    var $header = $(".header-window");
    var $body = $("body");
    var currentState = "intro";
    var introDelay = 1600;
    var introTimer = null;

    function setState(name) {
        currentState = name;
        window.clearTimeout(introTimer);
        $body.toggleClass("is-intro", name === "intro");
        $stage.removeClass("state-intro state-home state-part1 state-part2 state-six").addClass("state-" + name);
        $header.attr("data-state", name);
        if (name === "home") {
            history.replaceState(null, "", location.pathname);
        } else {
            history.replaceState(null, "", "#" + name);
        }
    }

    $("#btnPart1").on("click", function () {
        setState("part1");
    });

    $("#btnPart2").on("click", function () {
        setState("part2");
    });

    $("#btnSix").on("click", function () {
        setState("six");
    });

    $("#btnBack").on("click", function (event) {
        if (currentState === "six") {
            event.preventDefault();
            setState("part2");
        } else if (currentState !== "home") {
            event.preventDefault();
            setState("home");
        }
    });

    var leaveDelay = 950;

    function leaveTo(target) {
        if ($stage.hasClass("state-leaving")) {
            return;
        }
        $stage.addClass("state-leaving");
        window.setTimeout(function () {
            window.location.href = target;
        }, leaveDelay);
    }

    $(".topic-button, .pointer-button").on("click", function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.which === 2) {
            return;
        }
        event.preventDefault();
        leaveTo(this.href);
    });

    $("#btnExceptions").on("click", function () {
        leaveTo("exceptions.html");
    });

    $(window).on("pageshow", function (event) {
        if (event.originalEvent && event.originalEvent.persisted) {
            $stage.removeClass("state-leaving");
        }
    });

    var startHash = window.location.hash.replace("#", "");
    if (startHash === "part1" || startHash === "part2" || startHash === "six") {
        setState(startHash);
    } else {
        introTimer = window.setTimeout(function () {
            setState("home");
        }, introDelay);
    }
})(jQuery);
