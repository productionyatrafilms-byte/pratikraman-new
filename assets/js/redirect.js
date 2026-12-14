(function () {
    var topic = parseInt(new URLSearchParams(window.location.search).get("topic"), 10);
    if (!(topic >= 1 && topic <= 7)) {
        topic = 1;
    }
    window.location.replace("define-" + topic + ".html");
})();
