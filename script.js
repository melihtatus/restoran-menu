// Sayfa yüklendiğinde çalışır
document.addEventListener('DOMContentLoaded', (event) => {
    // Daha önce bir dil seçilmiş mi diye kontrol et
    const savedLang = localStorage.getItem('userLanguage');
    
    if (savedLang) {
        // Eğer dil hafızada varsa, modalı gösterme ve dili ayarla
        document.body.className = savedLang;
        document.getElementById('lang-modal').classList.add('hidden');
    } else {
        // İlk ziyaretse, modalı göster
        document.getElementById('lang-modal').classList.remove('hidden');
    }
});

// Dil seçen fonksiyon
function setLanguage(lang) {
    // 1. Seçilen dili <body> etiketine sınıf olarak ekle
    document.body.className = 'lang-' + lang;
    
    // 2. Seçimi kullanıcının tarayıcısında hafızaya al (bir sonraki gelişinde hatırlar)
    localStorage.setItem('userLanguage', 'lang-' + lang);
    
    // 3. Dil seçim ekranını (modal) gizle
    document.getElementById('lang-modal').classList.add('hidden');
}