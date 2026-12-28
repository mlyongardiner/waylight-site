(function () {
  // The iCloud share link travels in the fragment, which browsers never send to this website.
  // Only an https://www.icloud.com/share/... link is used; anything else is ignored. A one-time
  // link may carry a query and fragment of its own. Waylight applies the same rule.
  function iCloudShare(fragment) {
    if (fragment.length > 3072) return null;
    var raw;
    try { raw = decodeURIComponent(fragment); } catch (e) { return null; }
    // Printable ASCII only. The fixed prefix leaves no room for another host, scheme, user or port.
    if (raw.length > 1024 || !/^[\x21-\x7E]+$/.test(raw)) return null;
    var parts = /^https:\/\/www\.icloud\.com\/share\/([^?#]+)([?#].*)?$/i.exec(raw);
    if (!parts) return null;
    // The path may not climb out of /share/, however its dots and slashes are written.
    var path;
    try { path = decodeURIComponent(parts[1].replace(/\/$/, "")); } catch (e) { return null; }
    if (path.indexOf("\\") >= 0) return null;
    var climbs = path.split("/").some(function (s) { return s === "" || s === "." || s === ".."; });
    return climbs ? null : raw;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var share = iCloudShare(location.hash.slice(1));
    if (share) {
      var open = document.getElementById("open");
      open.href = share;
      open.hidden = false;
    } else {
      document.getElementById("broken").hidden = false;
    }
  });
  // Another link tapped while this page is open changes only the part after #.
  window.addEventListener("hashchange", function () { location.reload(); });
})();
