define(["jquery", "knockout", "config/config", "service", "underscore"], function ($, ko, config, service, _) {
    // Stesso comando dello script da console: SET_LTE_BAND_LOCK con maschera = somma di 2^(banda-1).
    var ALL = "0x20080800C5", BANDS = [1, 3, 7, 8, 20, 28, 38], FDD = [1, 3, 7, 8, 20, 28];
    var LIVE = ["network_type", "lte_ca_pcell_band", "lte_ca_pcell_bandwidth", "lte_ca_scell_info", "lte_rsrp", "Z_rsrq", "Z_SINR"];

    function t(k) { return $.i18n.prop(k); }
    function mask(list) { return _.reduce(list, function (s, b) { return s + Math.pow(2, b - 1); }, 0); }
    function hex(n) { var h = n.toString(16).toUpperCase(); return "0x" + h; }
    function decode(n) {
        var out = [];
        for (var b = 1; b <= 52 && n > 0; b++) { if (n % 2 === 1) { out.push(b); } n = Math.floor(n / 2); }
        return out;
    }
    function label(list) { return _.map(list, function (b) { return "B" + b; }).join(" + "); }
    function combos(src, k) {
        if (k === 0) { return [[]]; }
        var out = [];
        _.each(src, function (b, i) { _.each(combos(src.slice(i + 1), k - 1), function (r) { out.push([b].concat(r)); }); });
        return out;
    }
    function nameOf(n) { return n === Number(ALL) || !n ? t("cg_auto") : label(decode(n)); }

    function fillSelect(current) {
        var sel = $("#cgBandSelect").empty(), found = false;
        function opt(parent, n, text) {
            if (n === current) { found = true; }
            parent.append($("<option/>").val(hex(n)).text(text));
        }
        opt(sel, Number(ALL), t("cg_auto"));
        _.each([["cg_g1", combos(BANDS, 1)], ["cg_g2", combos(BANDS, 2)], ["cg_g3", combos(FDD, 3)]], function (g) {
            var og = $("<optgroup/>").attr("label", t(g[0])).appendTo(sel);
            _.each(g[1], function (c) { opt(og, mask(c), label(c)); });
        });
        if (!found && current) { sel.append($("<option/>").val(hex(current)).text(t("cg_custom") + ": " + label(decode(current)))); }
        sel.val(hex(current || Number(ALL)));
    }
    function readLock() {
        var r = service.getLockBandType();
        return Number((r && r.lte_band_lock) || ALL) || Number(ALL);
    }

    function ViewModel() {
        var self = this, lang = $("body").attr("lang");
        self.main = ko.observable("—"); self.added = ko.observable("—"); self.state = ko.observable("");
        self.count = ko.observable(0); self.signal = ko.observableArray(["—"]); self.active = ko.observable("");

        self.refresh = function () {
            if ($("body").attr("lang") !== lang) { lang = $("body").attr("lang"); var v = Number($("#cgBandSelect").val()); fillSelect(v); self.active(nameOf(readLock())); }
            service.getParams({ nv: LIVE }, function (d) {
                if (!d || d.network_type === undefined) { return; }
                var lte = /lte/i.test(d.network_type) && d.lte_ca_pcell_band, cells = [];
                // formato: indice,pci,banda,arfcn,larghezza;
                _.each(String(d.lte_ca_scell_info || "").split(";"), function (row) {
                    var c = row.split(",");
                    if (c.length >= 5 && c[2]) { cells.push("B" + c[2] + " (" + parseFloat(c[4]) + " MHz)"); }
                });
                self.count(lte ? cells.length + 1 : 0);
                self.main(lte ? "B" + d.lte_ca_pcell_band + (d.lte_ca_pcell_bandwidth ? " (" + parseFloat(d.lte_ca_pcell_bandwidth) + " MHz)" : "") : "—");
                self.added(cells.length && lte ? cells.join(" + ") : t("cg_none"));
                self.state(t("cg_s" + Math.min(self.count(), 4)));
                self.signal(lte ? ["RSRP " + d.lte_rsrp + " dBm", "RSRQ " + d.Z_rsrq + " dB", "SINR " + d.Z_SINR + " dB"] : ["—"]);
            });
        };
        self.apply = function () {
            var want = Number($("#cgBandSelect").val());
            showLoading();
            service.setLockBandType({ lockBandType: hex(want) }, function (r) {
                if (!r || r.result !== "success") { errorOverlay(); return; }
                var left = 5;
                (function verify() {            // rilegge il valore dal modem prima di dire "fatto"
                    if (readLock() === want) { self.active(nameOf(want)); successOverlay(); return; }
                    if (--left > 0) { setTimeout(verify, 1000); return; }
                    var now = readLock(); self.active(nameOf(now)); fillSelect(now); errorOverlay("cg_unconfirmed");
                })();
            });
        };
        var cur = readLock(); fillSelect(cur); self.active(nameOf(cur));
    }
    function init() {
        var c = $("#container")[0]; ko.cleanNode(c);
        var vm = new ViewModel(); ko.applyBindings(vm, c);
        vm.refresh(); addInterval(vm.refresh, 2500);
    }
    return { init: init };
});
