(function () {
  "use strict";

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;

    var rawHref = link.getAttribute("href") || "";
    var cleanHref = rawHref.split("#")[0].split("?")[0].toLowerCase();
    if (!/\.(pdf|pptx?|zip)$/.test(cleanHref)) return;

    if (typeof window.gtag !== "function") return;

    var parts = cleanHref.split("/");
    var fileName = parts[parts.length - 1] || cleanHref;
    var isDownload = link.hasAttribute("download");

    window.gtag("event", isDownload ? "pdf_download" : "pdf_open", {
      file_name: fileName,
      link_text: (link.textContent || "").trim(),
      link_url: link.href,
      page_path: window.location.pathname,
      transport_type: "beacon"
    });
  });
})();
