const hampurilainen     = document.getElementById('hampurilainen');
const navigaatioValikko = document.getElementById('navigaatioValikko');

hampurilainen.addEventListener('click', () => {
  hampurilainen.classList.toggle('auki');
  navigaatioValikko.classList.toggle('auki');
});

navigaatioValikko.querySelectorAll('a').forEach(linkki => {
  linkki.addEventListener('click', () => {
    hampurilainen.classList.remove('auki');
    navigaatioValikko.classList.remove('auki');
  });
});


const kalenteriPaivat  = document.getElementById('kalenteriPaivat');
const kalenteriOtsikko = document.getElementById('kalenteriOtsikko');

if (kalenteriPaivat) {
  let vuosi    = new Date().getFullYear();
  let kuukausi = new Date().getMonth();
  let valittuPaiva = null;

  function piirraKalenteri() {
    const tanaan           = new Date();
    const ensimmainenPaiva = new Date(vuosi, kuukausi, 1).getDay();
    const paiviaYhteensa   = new Date(vuosi, kuukausi + 1, 0).getDate();
    const siirtyma         = (ensimmainenPaiva + 6) % 7;

    kalenteriOtsikko.textContent = new Date(vuosi, kuukausi).toLocaleDateString('fi-FI', {
      month: 'long', year: 'numeric'
    });

    kalenteriPaivat.innerHTML = '';

    for (let i = 0; i < siirtyma; i++) {
      const el = document.createElement('span');
      el.classList.add('tyhja');
      kalenteriPaivat.appendChild(el);
    }

    for (let p = 1; p <= paiviaYhteensa; p++) {
      const el = document.createElement('span');
      el.textContent = p;

      if (p === tanaan.getDate() && kuukausi === tanaan.getMonth() && vuosi === tanaan.getFullYear()) {
        el.classList.add('tanaan');
      }
      if (valittuPaiva && p === valittuPaiva.p && kuukausi === valittuPaiva.k && vuosi === valittuPaiva.v) {
        el.classList.add('valittu');
      }

      el.addEventListener('click', () => {
        valittuPaiva = { p, k: kuukausi, v: vuosi };
        piirraKalenteri();
      });

      kalenteriPaivat.appendChild(el);
    }
  }

  document.getElementById('kalenteriEdellinen').addEventListener('click', () => {
    kuukausi--;
    if (kuukausi < 0) { kuukausi = 11; vuosi--; }
    piirraKalenteri();
  });

  document.getElementById('kalenteriSeuraava').addEventListener('click', () => {
    kuukausi++;
    if (kuukausi > 11) { kuukausi = 0; vuosi++; }
    piirraKalenteri();
  });

  piirraKalenteri();
}


const lisaaTehtavaNappi = document.getElementById('lisaaTehtavaNappi');
const nappiVasen        = document.getElementById('nappiVasen');
const nappiOikea        = document.getElementById('nappiOikea');
const ilmoitus          = document.getElementById('ilmoitus');

function naytaIlmoitus(teksti) {
  ilmoitus.textContent = teksti;
  ilmoitus.classList.add('nakyvissa');
  setTimeout(() => ilmoitus.classList.remove('nakyvissa'), 2500);
}

if (nappiVasen)        nappiVasen.addEventListener('click',        () => naytaIlmoitus('⚙️ Asetukset'));
if (lisaaTehtavaNappi) lisaaTehtavaNappi.addEventListener('click', () => naytaIlmoitus('Lisää tehtävä'));
if (nappiOikea)        nappiOikea.addEventListener('click',        () => naytaIlmoitus('ℹ️ Info'));