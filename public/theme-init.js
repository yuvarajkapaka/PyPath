// Apply the saved theme before first paint so there is no flash.
// A separate file (not inline) so the Content-Security-Policy can forbid inline scripts.
try {
  var s = JSON.parse(localStorage.getItem("pypath-settings") || "{}");
  var t = (s.state && s.state.theme) || "dark";
  document.documentElement.classList.toggle("dark", t === "dark");
  document.documentElement.classList.toggle("light", t === "light");
} catch (e) {}
