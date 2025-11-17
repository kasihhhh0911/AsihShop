document.getElementById('login-form').addEventListener('submit', function(event) {
    // Mencegah formulir dari pengiriman default
    event.preventDefault();

    // Ambil nilai input dari form
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    // Tentukan username dan password yang benar
    const correctUsername = "kasihh";
    const correctPassword = "12345678";

    // Lakukan validasi
    if (username === correctUsername && password === correctPassword) {
        // Jika login berhasil, alihkan ke halaman lain atau tampilkan pesan sukses
        alert('Login berhasil! Selamat datang.');
        // Contoh pengalihan halaman: window.location.href = "halaman-berikutnya.html";
        window.location.href ="beranda.html";
        errorMessage.style.display = 'none';
    } else {
        // Jika login gagal, tampilkan pesan kesalahan
        errorMessage.textContent = 'Nama pengguna atau kata sandi salah.';
        errorMessage.style.display = 'block';
        
    }
});