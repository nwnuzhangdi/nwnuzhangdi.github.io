(() => {
  const directory = document.querySelector('.team-directory');
  const filters = directory.querySelector('.team-years');
  const buttons = filters.querySelectorAll('button');
  const members = directory.querySelectorAll('.team-member');
  const count = directory.querySelector('.team-count');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const year = button.dataset.year;
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
      let visible = 0;
      members.forEach(member => {
        member.hidden = Boolean(year && member.dataset.year !== year);
        if (!member.hidden) visible++;
      });
      count.textContent = visible + ' 人';
    });
  });
  filters.hidden = false;
})();
