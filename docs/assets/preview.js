document.querySelectorAll("table").forEach(function (t) {
  var rows = Array.prototype.slice.call(t.querySelectorAll("tbody tr"));
  if (rows.length < 15) { return; }
  var box = document.createElement("input");
  box.type = "search"; box.className = "filter"; box.placeholder = "Filter these " + rows.length + " rows";
  box.setAttribute("aria-label", "Filter table rows");
  box.addEventListener("input", function () {
    var q = box.value.toLowerCase();
    rows.forEach(function (r) { r.style.display = r.textContent.toLowerCase().indexOf(q) < 0 ? "none" : ""; });
  });
  t.parentNode.insertBefore(box, t);
});
