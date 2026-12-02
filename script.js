// Checklist ticks are remembered per browser (if storage is available).
(function () {
  var store = null;
  try { store = window.localStorage; store.setItem("__t", "1"); store.removeItem("__t"); } catch (e) { store = null; }

  var boxes = document.querySelectorAll('li.task input[type="checkbox"]');
  boxes.forEach(function (b) {
    var k = "apbio-u3-" + b.dataset.key;
    try { if (store && store.getItem(k) === "1") b.checked = true; } catch (e) {}
    b.closest("li").classList.toggle("done", b.checked);
    b.addEventListener("change", function () {
      b.closest("li").classList.toggle("done", b.checked);
      try { if (store) { b.checked ? store.setItem(k, "1") : store.removeItem(k); } } catch (e) {}
      if (b.checked) burst(b);
    });
  });

  // tiny sparkle when you tick a box
  function burst(el) {
    var r = el.getBoundingClientRect();
    ["✨", "💖", "⭐"].forEach(function (s, i) {
      var sp = document.createElement("span");
      sp.className = "spark"; sp.textContent = s;
      sp.style.left = (r.left + window.scrollX + 8) + "px";
      sp.style.top = (r.top + window.scrollY) + "px";
      sp.style.setProperty("--dx", (i - 1) * 26 + "px");
      document.body.appendChild(sp);
      setTimeout(function () { sp.remove(); }, 900);
    });
  }

  // keep the active nav pill in view on phones
  var on = document.querySelector(".navpills a.on");
  if (on) { var nv = on.parentElement; nv.scrollLeft = on.offsetLeft - nv.clientWidth / 2 + on.clientWidth / 2; }
})();

function printCard() {
  document.body.classList.add("print-card");
  window.print();
  setTimeout(function () { document.body.classList.remove("print-card"); }, 500);
}
