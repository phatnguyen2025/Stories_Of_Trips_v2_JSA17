const form = document.getElementById('registerForm');
const message = document.getElementById('auth-message');
try {
  const saved = JSON.parse(localStorage.getItem('tripProfile') || 'null');
  if (saved) {
    form.elements.username.value = saved.username || '';
    form.elements.email.value = saved.email || '';
  }
} catch (_) {}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = form.elements.username.value.trim();
  const email = form.elements.email.value.trim();
  if (!username || !email || !form.reportValidity()) return;
  try {
    localStorage.setItem('tripProfile', JSON.stringify({ username, email }));
    message.textContent = 'Đã lưu hồ sơ trên trình duyệt này. Bạn có thể chia sẻ câu chuyện ngay.';
    form.elements.password.value = '';
  } catch (_) {
    message.textContent = 'Không thể lưu hồ sơ trên trình duyệt này.';
  }
});
