(function () {
    var theme = localStorage.getItem('theme') || 'dark';
    if (theme === 'light') {
        document.documentElement.classList.add('light-mode');
    }
})();
document.addEventListener('DOMContentLoaded', function () {
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
    }
});
document.addEventListener('DOMContentLoaded', function () {
 
    const gunButonlari = document.querySelectorAll('.gun-butonu');
    gunButonlari.forEach(buton => {
        buton.addEventListener('click', function (e) {
            e.preventDefault(); 
            this.classList.toggle('secili'); 
        });
    });

   
    const onemButonlari = document.querySelectorAll('.onem-butonu');
    onemButonlari.forEach(buton => {
        buton.addEventListener('click', function (e) {
            e.preventDefault();
            
            onemButonlari.forEach(b => b.classList.remove('secili'));
          
            this.classList.add('secili');
        });
    });
});