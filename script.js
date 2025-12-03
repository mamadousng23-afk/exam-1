document.addEventListener('DOMContentLoaded', function () {
  // Footer year
  const yearSpan = document.getElementById('footer-year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Cookie banner
  const cookieBanner = document.getElementById('cookie-banner');
  if (cookieBanner && !localStorage.getItem('cookiesAccepted')) {
    cookieBanner.hidden = false;
  }
  const acceptBtn = document.getElementById('accept-cookies');
  if (acceptBtn) {
    acceptBtn.addEventListener('click', function () {
      localStorage.setItem('cookiesAccepted', 'true');
      cookieBanner.hidden = true;
    });
  }

  // Lead form - fake backend : send info, store, confirm, analytics, redirect
  const leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!leadForm.checkValidity()) {
        alert("Merci de remplir tous les champs correctement.");
        return;
      }
      let data = {
        name: document.getElementById('lead-name').value,
        email: document.getElementById('lead-email').value,
        budget: document.getElementById('lead-budget').value,
        type: document.getElementById('lead-type').value,
        phone: document.getElementById('lead-phone').value,
      };
      // Simulation "API" -> stockage en localStorage/session ou console log
      localStorage.setItem('lastLead', JSON.stringify(data));
      document.getElementById('leadFormConfirmation').hidden = false;
      leadForm.querySelector('button[type="submit"]').disabled = true;
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'lead_form_submitted', {
          event_category: 'lead',
          event_label: 'bespoke_property_shortlist'
        });
      }
      setTimeout(function() { window.location = "thank-you.html"; }, 2100);
    });
  }

  // Map : "backend" des propriétés
  if (document.getElementById('properties-map')) {
    document.getElementById('map-loader').style.display = 'block';
    var map = L.map('properties-map').setView([9.5370, -13.6768], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    // "backend": propriétés en JSON
    var props = [
      {
        name: "Villa bord de mer",
        lat: 9.5425, lng: -13.6981, price: "€1 200 000", desc: "5 ch · Dixinn · Piscine · Plage privée"
      },
      {
        name: "Penthouse Centre-ville",
        lat: 9.5172, lng: -13.7018, price: "€850 000", desc: "3 ch · Kaloum · Rooftop"
      },
      {
        name: "Terrain île de Loos",
        lat: 9.4789, lng: -13.7497, price: "€540 000", desc: "Terrain 3 000m² · accès plage"
      }
    ];
    props.forEach(function (p, i) {
      let marker = L.marker([p.lat, p.lng]).addTo(map);
      marker.bindPopup(`<b>${p.name}</b><br>${p.price}<br>${p.desc}<br>
        <button onclick="buyProperty(${i})" style='margin-top:5px;border:none;background:#ffd700;padding:4px 12px;border-radius:5px;cursor:pointer;'>Acheter / Réserver</button>
      `);
      marker.on('mouseover', function () { this.openPopup(); });
      marker.on('mouseout', function () { this.closePopup(); });
    });
    setTimeout(function(){document.getElementById('map-loader').style.display='none';},800);
    window.buyProperty = function(idx){
      localStorage.setItem('selectedProperty', JSON.stringify(props[idx]));
      window.location = 'payment.html';
    };
  }

  // Properties cards en veille : "backend"
  if(document.getElementById('featured-list')){
    let featured = [
      {
        name:"Villa bord de mer",loc:"Dixinn, Conakry",price:"€1 200 000",desc:"Villa contemporaine de 5 chambres avec piscine.",img:"https://images.unsplash.com/photo-1465101178521-c5245f6206c0?auto=format&fit=crop&w=800&q=80"
      },
      {
        name:"Penthouse Centre-ville",loc:"Kaloum, Conakry",price:"€850 000",desc:"Penthouse premium, vue panoramique.",img:"https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80"
      }
    ];
    document.getElementById('featured-list').innerHTML = featured.map((p,i)=>`
      <div class="property-card fade-in">
        <img src="${p.img}" alt="${p.name} Conakry luxe">
        <div class="property-info">
          <h3>${p.name}</h3><p><b>${p.loc}</b></p>
          <span class="price-range">${p.price}</span>
          <p>${p.desc}</p>
          <button class="property-cta-btn" onclick="localStorage.setItem('selectedProperty',JSON.stringify(${JSON.stringify(featured[i])}));window.location='payment.html';">Acheter / Réserver</button>
        </div>
      </div>
    `).join('');
  }
});