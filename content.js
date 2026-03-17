function hideShortsShelves() {
  document.querySelectorAll("ytd-reel-shelf-renderer").forEach((el) => {
    el.closest("ytd-rich-section-renderer")
      ? (el.closest("ytd-rich-section-renderer").style.display = "none")
      : (el.style.display = "none");
  });
}

hideShortsShelves();

const observer = new MutationObserver(() => {
  hideShortsShelves();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
});
