(function () {

    // 
    const data = [67,84,70,123,110,111,105,115,121,95,100,111,109,95,120,115,115,125];

    function buildSecret() {
        return data.map(x => String.fromCharCode(x)).join("");
    }

    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");

    if (q) {
        document.getElementById("results").innerHTML =
            "<p>Results for: " + q + "</p>";
    }

    // منطق موجود لكنه غير مستخدم م
    // باشرة


    window.renderHidden = function () {
        const box = document.createElement("div");
        box.id = "flag";
        box.textContent = buildSecret();
        box.style.marginTop = "20px";
        box.style.fontWeight = "bold";
        document.body.appendChild(box);
    };

    window.doSearch = function () {
        const value = document.getElementById("searchBox").value;
        window.location = "?q=" + value;
    };

})();
