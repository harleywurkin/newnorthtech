document.addEventListener('DOMContentLoaded', function () {
  var toggleBtn = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggleBtn && links) {
    toggleBtn.addEventListener('click', function () {
      links.classList.toggle('open');
    });
  }

  var monthlyBtn = document.getElementById('toggle-monthly');
  var annualBtn = document.getElementById('toggle-annual');
  var amounts = document.querySelectorAll('[data-monthly]');
  if (monthlyBtn && annualBtn) {
    monthlyBtn.addEventListener('click', function () {
      monthlyBtn.classList.add('active');
      annualBtn.classList.remove('active');
      amounts.forEach(function (el) {
        el.innerHTML = '$' + el.dataset.monthly + '<span>/mo per user</span>';
      });
      document.querySelectorAll('.save-note').forEach(function (n) { n.style.visibility = 'hidden'; });
    });
    annualBtn.addEventListener('click', function () {
      annualBtn.classList.add('active');
      monthlyBtn.classList.remove('active');
      amounts.forEach(function (el) {
        el.innerHTML = '$' + el.dataset.annual + '<span>/mo per user</span>';
      });
      document.querySelectorAll('.save-note').forEach(function (n) { n.style.visibility = 'visible'; });
    });
  }
});
