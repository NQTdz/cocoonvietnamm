
// Bootstrap toast helper
const toastEl = document.getElementById('mainToast');
const toastBody = document.getElementById('mainToastBody');
const toast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2000 }) : null;
function showToast(msg){
  if(!toastEl) return;
  toastBody.textContent = msg;
  toast.show();
}

// Newsletter form (footer)
document.getElementById('nl-form-footer')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('nl-email-footer').value.trim();
  if(!/^\S+@\S+\.\S+$/.test(email)){
    showToast('Vui lòng nhập email hợp lệ.');
    return;
  }
  showToast('Đăng ký thành công! Mã ưu đãi đã gửi tới email.');
  e.target.reset();
});

// Add-to-cart buttons
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.name || 'Sản phẩm';
    const price = Number(btn.dataset.price || 0).toLocaleString('vi-VN') + '₫';
    showToast(`Đã thêm "${name}" (${price}) vào giỏ`);
  });
});

// Products page data + filtering
const productsData = [
  {id:1, name:'Toner Bí Đao', price:215000, cat:'cleanse', img:'assets/img/product1.jpg', desc:'Làm dịu & cân bằng da.'},
  {id:2, name:'Serum Hưng Quế', price:320000, cat:'treat', img:'assets/img/product2.jpg', desc:'Giảm mụn, mờ thâm.'},
  {id:3, name:'Gel Dưỡng Nghệ', price:265000, cat:'hydrate', img:'assets/img/product3.jpg', desc:'Da sáng & ẩm mượt.'},
  {id:4, name:'Dầu Gội Bưởi', price:185000, cat:'hair', img:'assets/img/product4.jpg', desc:'Da đầu sạch & bồng bềnh.'},
  {id:5, name:'Sữa Rửa Mặt Rau Má', price:175000, cat:'cleanse', img:'assets/img/product1.jpg', desc:'Làm sạch nhẹ dịu.'},
  {id:6, name:'Serum Bí Đao B5', price:295000, cat:'treat', img:'assets/img/product2.jpg', desc:'Phục hồi hàng rào ẩm.'},
  {id:7, name:'Kem Dưỡng Diếp Cá', price:245000, cat:'hydrate', img:'assets/img/product3.jpg', desc:'Giảm bóng dầu.'},
  {id:8, name:'Dầu Xả Vỏ Bưởi', price:205000, cat:'hair', img:'assets/img/product4.jpg', desc:'Mềm mượt tự nhiên.'},
];

function renderGrid(list){
  const grid = document.getElementById('grid');
  if(!grid) return;
  grid.innerHTML = list.map(p => `
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="card h-100 border-0 shadow-xs hover-raise">
        <img src="${p.img}" class="card-img-top" alt="${p.name}">
        <div class="card-body">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text text-secondary">${p.desc}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-bold">${p.price.toLocaleString('vi-VN')}₫</span>
            <button class="btn btn-fern btn-sm add-to-cart" data-name="${p.name}" data-price="${p.price}">Thêm</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Rebind add-to-cart for new items
  grid.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name || 'Sản phẩm';
      const price = Number(btn.dataset.price || 0).toLocaleString('vi-VN') + '₫';
      showToast(`Đã thêm "${name}" (${price}) vào giỏ`);
    });
  });
}

function applyFilters(){
  const q = (document.getElementById('q')?.value || '').toLowerCase();
  const cat = document.getElementById('cat')?.value || '';
  const priceMax = Number(document.getElementById('price')?.value || 0);
  let list = productsData.filter(p => {
    const matchQ = p.name.toLowerCase().includes(q);
    const matchCat = !cat || p.cat === cat;
    const matchPrice = !priceMax || p.price <= priceMax;
    return matchQ && matchCat && matchPrice;
  });
  renderGrid(list);
}

// Initialize products page
if(document.getElementById('grid')){
  renderGrid(productsData);
  document.getElementById('q').addEventListener('input', applyFilters);
  document.getElementById('cat').addEventListener('change', applyFilters);
  document.getElementById('price').addEventListener('change', applyFilters);
  document.getElementById('reset').addEventListener('click', () => {
    document.getElementById('q').value = '';
    document.getElementById('cat').value = '';
    document.getElementById('price').value = '';
    renderGrid(productsData);
  });
}

// Contact form
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const agree = document.getElementById('agree').checked;
  if(!name || !subject || !message || !/^\S+@\S+\.\S+$/.test(email) || !agree){
    showToast('Vui lòng điền đầy đủ & hợp lệ.');
    return;
  }
  showToast('Đã gửi! Chúng tôi sẽ phản hồi sớm.');
  e.target.reset();
});
