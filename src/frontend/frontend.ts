
/* ----------TOGGLE SWITCH LIGHT/DARK MODE CODE BELOW-----------------
<button id="theme-toggle">Toggle Theme</button>

<script>
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  // Manual toggle click
  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // Live OS change listener (only applies if user hasn't manually overridden)
  mediaQuery.addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
</script>

*/