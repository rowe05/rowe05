document.addEventListener('DOMContentLoaded', function() {
  if (typeof feather !== 'undefined') {
    feather.replace();
  }

  function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  }

  const navTalkBtn = document.getElementById('navTalkBtn');
  const heroWorkBtn = document.getElementById('heroWorkBtn');
  const heroContactBtn = document.getElementById('heroContactBtn');
  const dividerDownBtn = document.getElementById('dividerDownBtn');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const sendMsgBtn = document.getElementById('sendMsgBtn');

  if (navTalkBtn) navTalkBtn.addEventListener('click', () => scrollToElement('contact'));
  if (heroWorkBtn) heroWorkBtn.addEventListener('click', () => scrollToElement('projects'));
  if (heroContactBtn) heroContactBtn.addEventListener('click', () => scrollToElement('contact'));
  if (dividerDownBtn) dividerDownBtn.addEventListener('click', () => scrollToElement('projects'));
  if (backToTopBtn) backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  if (sendMsgBtn) sendMsgBtn.addEventListener('click', () => alert('✨ Message sent! (Demo — connect with me directly via email)'));

  document.querySelectorAll('.view-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Full portfolio / timeline coming soon! Stay tuned.');
    });
  });
});