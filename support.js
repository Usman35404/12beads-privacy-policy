(() => {
  const button = document.getElementById('copy-email');
  const input = document.getElementById('support-email');
  const status = document.getElementById('copy-status');
  if (!button || !input || !status) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(input.value);
      status.textContent = 'Email address copied.';
    } catch {
      input.focus(); input.select(); input.setSelectionRange(0, input.value.length);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      status.textContent = copied ? 'Email address copied.' : 'Email selected. Press Ctrl+C or use your device’s Copy command.';
    }
  });
})();
