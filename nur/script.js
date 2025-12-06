document.addEventListener('DOMContentLoaded', function() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const responseMessage = document.getElementById('responseMessage');

    // Fungsi untuk tombol YA!
    yesBtn.addEventListener('click', function() {
        responseMessage.innerHTML = '🎉 **YA!** Ini adalah hari paling bahagia dalam hidupku! Terima kasih banyak! ❤️';
        responseMessage.style.color = '#28a745'; // Hijau
        
        // Nonaktifkan tombol setelah diklik
        yesBtn.disabled = true;
        noBtn.disabled = true;
    });

    // Fungsi untuk tombol TIDAK (Mencoba sedikit humor/kecepatan)
    noBtn.addEventListener('click', function() {
        // Alih-alih langsung menolak, kita bisa membuatnya sulit diklik
        // atau menampilkan pesan yang berbeda
        responseMessage.innerHTML = 'Hmm, coba pikirkan lagi sebentar... 🥺';
        responseMessage.style.color = '#dc3545'; // Merah

        // Secara acak pindahkan posisi tombol 'TIDAK' sedikit (teknik sederhana)
        const currentPos = noBtn.getBoundingClientRect();
        const newX = currentPos.left + (Math.random() - 0.5) * 50;
        const newY = currentPos.top + (Math.random() - 0.5) * 50;

        noBtn.style.position = 'relative';
        noBtn.style.left = `${(Math.random() - 0.5) * 20}px`; // Pindah horizontal max 20px
        noBtn.style.top = `${(Math.random() - 0.5) * 20}px`;   // Pindah vertikal max 20px
    });
    
    // Tambahkan animasi scrolling halus ke bagian pesan
    const messageLink = document.querySelector('a[href="#message"]');
    messageLink.addEventListener('click', function(e) {
        e.preventDefault(); // Mencegah lompatan langsung
        document.getElementById('message').scrollIntoView({
            behavior: 'smooth'
        });
    });
});