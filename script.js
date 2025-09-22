// Geri sayım (Türkiye saati GMT+3)
(function() {
  const hedef = new Date('2025-10-04T19:00:00+03:00').getTime();
  const el = document.getElementById('geriSayim');

  function pad(n){ return (n<10?'0':'') + n; }

  function tik() {
    const simdi = new Date().getTime();
    let fark = Math.max(0, hedef - simdi);

    const gun = Math.floor(fark / (1000*60*60*24));
    fark -= gun * (1000*60*60*24);
    const saat = Math.floor(fark / (1000*60*60));
    fark -= saat * (1000*60*60);
    const dk = Math.floor(fark / (1000*60));
    fark -= dk * (1000*60);
    const sn = Math.floor(fark / 1000);

    el.innerHTML = [
      `<span>${pad(gun)}<br><small>Gün</small></span>`,
      `<span>${pad(saat)}<br><small>Saat</small></span>`,
      `<span>${pad(dk)}<br><small>Dakika</small></span>`,
      `<span>${pad(sn)}<br><small>Saniye</small></span>`
    ].join('');

    if (hedef - simdi <= 0) clearInterval(timer);
  }
  tik();
  const timer = setInterval(tik, 1000);
})();

// FormSubmit ile gönder – yönlendirme olmadan kendi teşekkür bileşenini göster
document.getElementById('katilimForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const form = e.target;
  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  }).then(response => {
    if (response.ok) {
      form.style.display = 'none';
      document.getElementById('tesekkurMesaji').style.display = 'block';

      // İsterseniz ayrı dosyadaki tesekkurler.html içeriğini SPA gibi gösterebilirsiniz:
      // const tpl = document.getElementById('tesekkurler-template');
      // document.querySelector('.form-kapsul').innerHTML = tpl.innerHTML;
    } else {
      alert("Bir hata oluştu, lütfen tekrar deneyin.");
    }
  }).catch(() => alert("Bir hata oluştu, lütfen tekrar deneyin."));
});
