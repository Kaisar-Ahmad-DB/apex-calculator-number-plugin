var calcNumber = (function () {

    // ---------- Parser (DOM free) ----------
    function parse(expr) {
        var s = String(expr).replace(/,/g, "").replace(/\s+/g, "");
        if (s === "" || !/^[0-9+\-*/().]+$/.test(s)) { return null; }
        var pos = 0;

        function peek() { return s.charAt(pos); }

        function number() {
            var start = pos;
            while (/[0-9.]/.test(peek())) { pos++; }
            if (start === pos) { throw new Error("number expected"); }
            var n = parseFloat(s.substring(start, pos));
            if (isNaN(n)) { throw new Error("bad number"); }
            return n;
        }
        function factor() {
            if (peek() === "-") { pos++; return -factor(); }
            if (peek() === "+") { pos++; return factor(); }
            if (peek() === "(") {
                pos++;
                var v = expression();
                if (peek() !== ")") { throw new Error("missing )"); }
                pos++;
                return v;
            }
            return number();
        }
        function term() {
            var v = factor();
            while (peek() === "*" || peek() === "/") {
                var op = s.charAt(pos++);
                var r  = factor();
                if (op === "*") { v *= r; }
                else {
                    if (r === 0) { throw new Error("divide by zero"); }
                    v /= r;
                }
            }
            return v;
        }
        function expression() {
            var v = term();
            while (peek() === "+" || peek() === "-") {
                var op = s.charAt(pos++);
                var r  = term();
                v = (op === "+") ? v + r : v - r;
            }
            return v;
        }

        try {
            var result = expression();
            if (pos !== s.length || !isFinite(result)) { return null; }
            return result;
        } catch (e) { return null; }
    }

    function round(n, d) {
        var f = Math.pow(10, d);
        return Math.round((n + Number.EPSILON) * f) / f;
    }

    // ---------- Item init ----------
    function init(itemName, opts) {
        var $el = $("#" + itemName);
        if (!$el.length) { return; }

        var lastGood = $el.val();
        var $hint = $('<span class="calc-hint" aria-live="polite"></span>');
        var $wrap = $el.closest(".t-Form-itemWrapper");
        if ($wrap.length) {
            $wrap.after($hint);      // field er thik niche, label er sathe overlap hobe na
        } else {
            $el.after($hint);        // theme e wrapper na thakle fallback
        }

        function showError(msg) {
            $el.addClass("calc-error");
            $hint.addClass("calc-error").text(msg);
        }
        function clearError() {
            $el.removeClass("calc-error");
            $hint.removeClass("calc-error").text("");
        }

        function apply() {
            var raw = $.trim($el.val());
            if (raw === "") { lastGood = ""; clearError(); return; }

            var r = parse(raw);
            if (r === null) {
                showError("Invalid expression");
                $el.val(lastGood);
                return;
            }
            clearError();
            var out = round(r, opts.decimals).toFixed(opts.decimals);
            var isExpr = /[+*/()]|.-/.test(raw.replace(/,/g, ""));
            if (isExpr && opts.hint) { $hint.text(raw + " = " + out); }

            if ($el.val() !== out) {
                $el.val(out).trigger("change");   // session state er jonno
            }
            lastGood = out;
        }

        $el.on("keydown", function (e) {
            if (e.key === "Enter" &&
                (opts.calcOn === "ENTER" || opts.calcOn === "BOTH")) {
                var raw = $el.val().replace(/,/g, "");
                if (/[+*/()]|.-/.test(raw)) {   // shudhu calculation hole Enter block
                    e.preventDefault();
                    apply();
                }
            }
        });

        $el.on("blur", function () {
            if (opts.calcOn === "BLUR" || opts.calcOn === "BOTH") { apply(); }
        });
    }

    return { init: init, parse: parse };
})();8
