document.addEventListener("DOMContentLoaded", () => {
  const introVideo = document.getElementById('introVideo');
  const bgImage = document.getElementById('backgroundImage');
  const overlay = document.querySelector('.overlay');
  const loginContainer = document.getElementById('loginContainer');

  // Setelah video selesai, sembunyikan video dan tampilkan login dengan background
  introVideo.addEventListener('ended', () => {
    introVideo.style.display = 'none';
    bgImage.style.display = 'block';
    overlay.style.display = 'block';
    loginContainer.style.display = 'block';

    // Animasi fade in
    setTimeout(() => {
      loginContainer.style.opacity = 1;
    }, 100);
  });

  // Fungsi login dengan loading spinner dan validasi
  window.doLogin = function(event) {
    event.preventDefault();

    const form = event.target;
    const username = form.username.value.trim();
    const password = form.password.value.trim();
    const errorMsg = form.querySelector('.error-msg');
    const btn = form.querySelector('button');

    if (!username || !password) {
      errorMsg.textContent = 'Username dan Password harus diisi!';
      setTimeout(() => errorMsg.textContent = '', 3000);
      return false;
    }

    btn.disabled = true;

    // Loader spinner
    const loader = document.createElement('span');
    loader.className = 'btn-loader';
    loader.style.marginLeft = '10px';
    loader.style.border = '2px solid #fff';
    loader.style.borderTop = '2px solid #264653';
    loader.style.borderRadius = '50%';
    loader.style.width = '14px';
    loader.style.height = '14px';
    loader.style.display = 'inline-block';
    loader.style.animation = 'spin 1s linear infinite';
    btn.appendChild(loader);

    // Proses submit: sesuaikan dengan hotspot Anda
    if (typeof hexMD5 === 'function' && '$(chap-id)' && '$(chap-challenge)') {
      document.sendin.username.value = username;
      document.sendin.password.value = hexMD5('$(chap-id)' + password + '$(chap-challenge)');
      document.sendin.submit();
    } else {
      form.submit();
    }

    return false;
  };

  // Animasi spin loader di button
  const styleSpin = document.createElement('style');
  styleSpin.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg);}
    100% { transform: rotate(360deg);}
  }
  .btn-loader {
    vertical-align: middle;
  }
  `;
  document.head.appendChild(styleSpin);
});