// About page tabs and FAQ accordion
// Made by Nabin Pokhrel

$(document).ready(function () {
  // Coffee & tea origin tabs
  const $tabs = $('.tab-btn');

  function openTab($clickedTab) {
    $tabs.each(function () {
      const $tab = $(this);
      const panelId = $tab.attr('aria-controls');
      const isActive = $tab.is($clickedTab);

      $tab.attr('aria-selected', isActive);
      $tab.attr('tabindex', isActive ? '0' : '-1');

      if (isActive) {
        $('#' + panelId).prop('hidden', false).hide().fadeIn(150);
      } else {
        $('#' + panelId).prop('hidden', true);
      }
    });
  }

  $tabs.on('click', function () {
    openTab($(this));
  });

  // Let users switch tabs using Left and Right arrow keys
  $tabs.on('keydown', function (e) {
    const index = $tabs.index(this);
    let next = -1;

    if (e.key === 'ArrowRight') {
      next = (index + 1) % $tabs.length;
    } else if (e.key === 'ArrowLeft') {
      next = (index - 1 + $tabs.length) % $tabs.length;
    }

    if (next !== -1) {
      e.preventDefault();
      openTab($tabs.eq(next));
      $tabs.eq(next).focus();
    }
  });

  // FAQ accordion using jQuery slideToggle
  $('#faq-accordion').on('click', '.faq-question', function () {
    const $btn = $(this);
    const isOpen = $btn.attr('aria-expanded') === 'true';
    const answerId = $btn.attr('aria-controls');

    // Close any other open FAQ items first
    $('.faq-question').not($btn).each(function () {
      $(this).attr('aria-expanded', 'false');
      $(this).find('.faq-plus').text('+');
      $('#' + $(this).attr('aria-controls')).slideUp(200);
    });

    // Open or close the clicked one
    $btn.attr('aria-expanded', !isOpen);
    $btn.find('.faq-plus').text(isOpen ? '+' : '-');
    $('#' + answerId).slideToggle(200);
  });
});
