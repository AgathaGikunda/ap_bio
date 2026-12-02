// Checklist ticks are remembered in this browser when storage is available.
(function () {
  var store = null;
  try { store = window.localStorage; store.setItem("__t", "1"); store.removeItem("__t"); } catch (e) { store = null; }
  document.querySelectorAll('li.task input[type="checkbox"]').forEach(function (b) {
    var k = "apbio-u3-" + b.dataset.key;
    try { if (store && store.getItem(k) === "1") b.checked = true; } catch (e) {}
    b.closest("li").classList.toggle("done", b.checked);
    b.addEventListener("change", function () {
      b.closest("li").classList.toggle("done", b.checked);
      try { if (store) { b.checked ? store.setItem(k, "1") : store.removeItem(k); } } catch (e) {}
    });
  });
  var on = document.querySelector(".navlinks a.on");
  if (on) { var nv = on.parentElement; nv.scrollLeft = on.offsetLeft - nv.clientWidth / 2 + on.clientWidth / 2; }
})();

function printCard() {
  document.body.classList.add("print-card");
  window.print();
  setTimeout(function () { document.body.classList.remove("print-card"); }, 500);
}
