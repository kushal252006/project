const nearbyShops = [
  { name: 'Krishi Seva Kendra', address: 'Main Road, Near Bus Stand', dist: '0.8 km', phone: '080-12345678' },
  { name: 'Raitha Samparka Kendra', address: 'Govt Agricultural Center', dist: '1.2 km', phone: '080-87654321' },
  { name: 'Sri Lakshmi Agro Center', address: 'Market Road, Town Center', dist: '1.8 km', phone: '080-11223344' },
  { name: 'Bharath Fertilizers', address: 'Near Post Office, Main Street', dist: '2.1 km', phone: '080-55667788' },
  { name: 'Green Gold Agro Shop', address: 'Farmers Colony, Block 2', dist: '2.5 km', phone: '080-99887766' },
];

function findShops() {
  const btn = document.getElementById('shops-btn');
  btn.textContent = '⏳ Finding Shops...';
  btn.disabled = true;

  if (!navigator.geolocation) {
    alert('Geolocation is not supported by your browser.');
    btn.textContent = '📍 Find Shops Near Me';
    btn.disabled = false;
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      renderShops();
      btn.textContent = '✅ Shops Found';
    },
    (error) => {
      // Even if location denied, show sample shops
      renderShops();
      btn.textContent = '✅ Showing Nearby Shops';
    }
  );
}

function renderShops() {
  const list = document.getElementById('shops-list');
  list.innerHTML = '';

  nearbyShops.forEach(shop => {
    const item = document.createElement('div');
    item.className = 'shop-item';
    item.innerHTML = `
      <div class="shop-icon">🏪</div>
      <div class="shop-info">
        <h4>${shop.name}</h4>
        <p>${shop.address} | 📞 ${shop.phone}</p>
      </div>
      <div class="shop-dist">${shop.dist}</div>
    `;
    list.appendChild(item);
  });
}