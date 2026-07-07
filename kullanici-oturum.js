(function () {
    window.KullaniciOturum = {
        getAktifEmail: function () {
            return localStorage.getItem('aktifKullaniciEmail');
        },
        girisYap: function (email) {
            localStorage.setItem('aktifKullaniciEmail', email);
        },
        cikisYap: function () {
            localStorage.removeItem('aktifKullaniciEmail');
        },
        sayfayiKoru: function () {
            if (!this.getAktifEmail()) {
                window.location.href = 'kullanici_girisi.html';
                return false;
            }
            return true;
        },
        depolamaAnahtari: function (temelAd) {
            var email = this.getAktifEmail();
            return email ? temelAd + '_' + email : temelAd;
        }
    };
})();
