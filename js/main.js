// Shared JS for all Cafe-Loo pages
// Made by Nabin Pokhrel

const TRAY_KEY = 'cafeloo_tray';
const BOOKINGS_KEY = 'cafeloo_bookings';
const DRAFT_KEY = 'cafeloo_draft';

// Get saved tasting tray items from localStorage
function getTray() {
  try {
    const data = localStorage.getItem(TRAY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

// Save tasting tray items to localStorage
function saveTray(items) {
  try {
    localStorage.setItem(TRAY_KEY, JSON.stringify(items));
  } catch (e) {
    // ignore if storage is blocked
  }
  updateTrayBadge();
}

// Update the little tray number in the navbar
function updateTrayBadge() {
  const count = getTray().length;
  $('[data-tray-count]').text(count);
}

// Show a small popup message at the bottom right
let toastTimeout;
function showToast(message) {
  const $toast = $('#live-toast');
  if (!$toast.length) return;

  $toast.text(message).addClass('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(function () {
    $toast.removeClass('show');
  }, 2500);
}

// Make text safe before putting it into HTML
function safeText(text) {
  return $('<div>').text(text).html();
}

$(document).ready(function () {
  // Open and close mobile menu
  $('#nav-toggle').on('click', function () {
    const $nav = $('#primary-nav');
    const isOpen = $nav.hasClass('open');
    $nav.toggleClass('open');
    $(this).attr('aria-expanded', !isOpen);
  });

  // Close mobile menu when pressing Escape
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $('#primary-nav').hasClass('open')) {
      $('#primary-nav').removeClass('open');
      $('#nav-toggle').attr('aria-expanded', 'false').focus();
    }
  });

  // Close mobile menu if screen gets wider
  $(window).on('resize', function () {
    if (window.innerWidth > 650) {
      $('#primary-nav').removeClass('open');
      $('#nav-toggle').attr('aria-expanded', 'false');
    }
  });

  // Set current year in footer
  $('#footer-year').text(new Date().getFullYear());

  // Load tray count right away
  updateTrayBadge();
});
