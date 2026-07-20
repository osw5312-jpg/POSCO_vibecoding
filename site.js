(() => {
  const routes = { POSCO: '../home/', Home: '../home/', About: '../about_posco/', Business: '../business/', Sustainability: '../esg/', ESG: '../esg/', Newsroom: '../newsroom/', '회사 소개': '../about_posco/', '사업 분야': '../business/', '지속가능경영': '../esg/', '뉴스룸': '../newsroom/' };
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    const target = routes[link.textContent.trim().replace(/\s+/g, ' ')];
    if (target) link.href = target;
  });
  document.querySelectorAll('form').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = form.querySelector('input[type="email"]');
    if (email?.value) { window.alert('구독 신청이 접수되었습니다. 감사합니다.'); form.reset(); }
  }));
})();
