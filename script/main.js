document.addEventListener('DOMContentLoaded', function() {
    // Fungsi untuk halaman index (get-started-btn)
    const getStartedBtn = document.querySelector('.get-started-btn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function() {
            // Navigasi ke halaman login menggunakan relative path
            window.location.href = 'screen/login.html';
        });
    }

    // Fungsi untuk halaman nickname
    const continueBtn = document.querySelector('.btn-continue');
    const nicknameInput = document.querySelector('.nickname-input');

    if (continueBtn && nicknameInput) {
        // Fetch data dari data.json untuk validasi atau inisialisasi
        fetch('../data/data.json')
            .then(response => response.json())
            .then(data => {
                console.log('Data fetched:', data);
                // Jika perlu, gunakan data untuk validasi, misalnya cek apakah nickname sudah ada
            })
            .catch(error => console.error('Error fetching data:', error));

        continueBtn.addEventListener('click', function() {
            const nickname = nicknameInput.value.trim();
            if (nickname === '') {
                alert('Please enter your nickname before continuing.');
                return;
            }
            // Simpan nickname ke localStorage dalam format JSON
            const userData = {
                nickname: nickname,
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('userData', JSON.stringify(userData));
            // Navigasi ke language.html
            window.location.href = 'language.html';
        });
    }

    // Fungsi untuk halaman language
    const titleElement = document.getElementById('language-title');
    if (titleElement) {
        const userDataString = localStorage.getItem('userData');
        if (userDataString) {
            const userData = JSON.parse(userDataString);
            titleElement.textContent = `What language do you want to learn, ${userData.nickname}?`;
        }
    }

    // Navigasi dari language.html ke klasifikasi.html saat klik English
    const englishCard = document.getElementById('english-card');
    if (englishCard) {
        englishCard.addEventListener('click', function() {
            window.location.href = 'english/klasifikasi.html';
        });
    }

    // Navigasi dari klasifikasi.html ke dashboard.html saat klik level Beginner
    const beginnerCard = document.querySelector('.level-card');
    if (beginnerCard) {
        beginnerCard.addEventListener('click', function() {
            window.location.href = '/screen/english/dashboard.html';
        });
    }
});
