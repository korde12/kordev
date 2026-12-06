(() => {
  const API = 'https://tienda-kordev.corderojuradomarco.workers.dev/api/crear-sesion'

  document.querySelectorAll('.producto__btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const ebook = btn.dataset.ebook
      btn.disabled = true
      const textoOriginal = btn.textContent
      btn.textContent = 'Abriendo pago…'
      try {
        const r = await fetch(API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ebook }),
        })
        const data = await r.json()
        if (!r.ok || !data.url) throw new Error(data.error || 'Error desconocido')
        window.location.href = data.url
      } catch (e) {
        btn.disabled = false
        btn.textContent = textoOriginal
        alert('No se pudo abrir el pago. Inténtalo de nuevo en un momento.')
      }
    })
  })
})()
