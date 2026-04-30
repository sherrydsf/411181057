document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.onclick = e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      // 電影風滾動通常稍微慢一點點，更有質感
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth"[cite: 8]
      });
    }
  };
});
