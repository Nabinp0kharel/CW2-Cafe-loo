// Booking form validation, sessionStorage drafts, and localStorage history
// Made by Nabin Pokhrel

const MAX_NOTES = 300;

// Get today's date as YYYY-MM-DD
function getTodayDate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

// Get saved bookings from localStorage
function getBookings() {
  try {
    const data = localStorage.getItem(BOOKINGS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

// Save bookings to localStorage
function saveBookings(list) {
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));
  } catch (e) {
    // ignore storage errors
  }
}

function getBookingType() {
  return $('input[name="inquiryType"]:checked').val() || 'table';
}

// Update fields when switching between Table and Catering
function updateFormType() {
  const isTable = getBookingType() === 'table';

  $('#table-only-seating').prop('hidden', !isTable);
  $('#catering-only-org').prop('hidden', isTable);

  if (isTable) {
    $('#guests-label-text').text('Number of Guests');
    $('#party-size').attr({ min: 1, max: 12, placeholder: 'e.g. 2' });
    $('#guests-hint').text('1 to 12 people for a table.');
  } else {
    $('#guests-label-text').text('How Many People');
    $('#party-size').attr({ min: 10, max: 120, placeholder: 'e.g. 25' });
    $('#guests-hint').text('10 to 120 people for catering.');
  }
}

// Show saved Tasting Tray items inside the booking form
function showAttachedTray() {
  const tray = getTray();
  if (tray.length === 0) {
    $('#attached-tray-box').prop('hidden', true);
    return;
  }

  const names = tray.map(function (item) {
    return item.name + ' (£' + item.price.toFixed(2) + ')';
  });

  $('#attached-tray-list').text(names.join(', '));
  $('#attached-tray-box').prop('hidden', false);
}

// Show or clear an error message under a field
function showError(id, msg) {
  const $input = $('#' + id);
  const $error = $('#' + id + '-error');

  if (msg) {
    $input.addClass('input-error').removeClass('input-ok').attr('aria-invalid', 'true');
    $error.text(msg);
  } else {
    $input.removeClass('input-error').addClass('input-ok').attr('aria-invalid', 'false');
    $error.text('');
  }
}

function resetFieldStyle(id) {
  $('#' + id).removeClass('input-error input-ok').removeAttr('aria-invalid');
  $('#' + id + '-error').text('');
}

// Check one field and return true if it's valid
function checkField(id) {
  const el = document.getElementById(id);
  if (!el) return true;

  const val = el.type === 'checkbox' ? el.checked : el.value.trim();
  const type = getBookingType();

  if (id === 'full-name') {
    if (val === '') {
      showError(id, 'Please enter your name.');
      return false;
    }
    if (val.length < 2) {
      showError(id, 'Name is too short.');
      return false;
    }
    showError(id, '');
    return true;
  }

  if (id === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (val === '') {
      showError(id, 'Please enter your email.');
      return false;
    }
    if (!emailRegex.test(val)) {
      showError(id, 'Please enter a valid email address.');
      return false;
    }
    showError(id, '');
    return true;
  }

  if (id === 'phone') {
    const phoneRegex = /^[+\d][\d\s()-]{7,18}$/;
    if (val === '') {
      showError(id, 'Please enter your phone number.');
      return false;
    }
    if (!phoneRegex.test(val)) {
      showError(id, 'Please enter a valid phone number.');
      return false;
    }
    showError(id, '');
    return true;
  }

  if (id === 'party-size') {
    const num = Number(val);
    const min = type === 'table' ? 1 : 10;
    const max = type === 'table' ? 12 : 120;

    if (val === '' || isNaN(num)) {
      showError(id, 'Please enter how many guests.');
      return false;
    }
    if (num < min || num > max) {
      showError(id, 'Must be between ' + min + ' and ' + max + ' guests.');
      return false;
    }
    showError(id, '');
    return true;
  }

  if (id === 'visit-date') {
    if (val === '') {
      showError(id, 'Please pick a date.');
      return false;
    }
    if (val < getTodayDate()) {
      showError(id, 'Date cannot be in the past.');
      return false;
    }
    showError(id, '');
    return true;
  }

  if (id === 'visit-time') {
    if (val === '') {
      showError(id, 'Please pick a time.');
      return false;
    }
    showError(id, '');
    return true;
  }

  if (id === 'organisation') {
    if (type === 'catering' && val === '') {
      showError(id, 'Please enter your event or group name.');
      return false;
    }
    if (type === 'catering') {
      showError(id, '');
    } else {
      resetFieldStyle(id);
    }
    return true;
  }

  if (id === 'notes') {
    if (val.length > MAX_NOTES) {
      showError(id, 'Please keep notes under ' + MAX_NOTES + ' characters.');
      return false;
    }
    resetFieldStyle(id);
    return true;
  }

  if (id === 'consent') {
    if (!val) {
      showError(id, 'Please tick this box to continue.');
      return false;
    }
    showError(id, '');
    return true;
  }

  return true;
}

// Save unfinished form to sessionStorage
function saveDraft() {
  const draft = {
    inquiryType: getBookingType(),
    fullName: $('#full-name').val(),
    email: $('#email').val(),
    phone: $('#phone').val(),
    partySize: $('#party-size').val(),
    visitDate: $('#visit-date').val(),
    visitTime: $('#visit-time').val(),
    seating: $('#seating').val(),
    organisation: $('#organisation').val(),
    notes: $('#notes').val()
  };

  // Only save if the user actually typed something
  const hasText =
    draft.fullName || draft.email || draft.phone || draft.partySize ||
    draft.visitDate || draft.visitTime || draft.organisation || draft.notes;

  try {
    if (hasText) {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } else {
      sessionStorage.removeItem(DRAFT_KEY);
    }
  } catch (e) {
    // ignore
  }
}

// Load draft from sessionStorage if there is one
function loadDraft() {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return;

    const draft = JSON.parse(raw);
    $('input[name="inquiryType"][value="' + draft.inquiryType + '"]').prop('checked', true);
    $('#full-name').val(draft.fullName || '');
    $('#email').val(draft.email || '');
    $('#phone').val(draft.phone || '');
    $('#party-size').val(draft.partySize || '');
    $('#visit-date').val(draft.visitDate || '');
    $('#visit-time').val(draft.visitTime || '');
    if (draft.seating) $('#seating').val(draft.seating);
    $('#organisation').val(draft.organisation || '');
    $('#notes').val(draft.notes || '');

    updateFormType();
    updateNotesCount();
    $('#draft-banner').prop('hidden', false);
  } catch (e) {
    // ignore
  }
}

function updateNotesCount() {
  const len = ($('#notes').val() || '').length;
  $('#notes-counter').text(len + ' / ' + MAX_NOTES);
}

// Show past bookings in the sidebar
function showBookingHistory() {
  const list = getBookings();

  if (list.length === 0) {
    $('#booking-history-list').empty();
    $('#booking-history-empty').prop('hidden', false);
    return;
  }

  $('#booking-history-empty').prop('hidden', true);

  let html = '';
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    const typeLabel = b.inquiryType === 'catering' ? 'Catering' : 'Table';
    const trayLine = b.trayItems && b.trayItems.length
      ? '<div>Tray: ' + safeText(b.trayItems.join(', ')) + '</div>'
      : '';

    html += `
      <li class="history-card">
        <div class="history-top">
          <strong>${safeText(b.ref)} (${typeLabel})</strong>
          <button type="button" class="cancel-btn" data-ref="${safeText(b.ref)}">Cancel</button>
        </div>
        <div>${safeText(b.fullName)} — ${safeText(b.partySize)} guests</div>
        <div>${safeText(b.visitDate)} at ${safeText(b.visitTime)}</div>
        ${trayLine}
      </li>
    `;
  }

  $('#booking-history-list').html(html);
}

$(document).ready(function () {
  if (!$('#booking-form').length) return;

  const allFields = [
    'full-name', 'email', 'phone', 'party-size',
    'visit-date', 'visit-time', 'organisation', 'notes', 'consent'
  ];

  // Set min date to today
  $('#visit-date').attr('min', getTodayDate());

  updateFormType();
  loadDraft();
  showAttachedTray();
  showBookingHistory();
  updateNotesCount();

  // Switch between Table & Catering
  $('input[name="inquiryType"]').on('change', function () {
    updateFormType();
    resetFieldStyle('party-size');
    resetFieldStyle('organisation');
    saveDraft();
  });

  // Check fields as user types or leaves input
  allFields.forEach(function (id) {
    $('#' + id).on('blur change', function () {
      checkField(id);
      saveDraft();
    });

    $('#' + id).on('input', function () {
      if (id === 'notes') updateNotesCount();
      if ($(this).hasClass('input-error')) checkField(id);
      saveDraft();
    });
  });

  // Clear saved draft button
  $('#clear-draft-btn').on('click', function () {
    sessionStorage.removeItem(DRAFT_KEY);
    $('#booking-form')[0].reset();
    allFields.forEach(resetFieldStyle);
    updateFormType();
    updateNotesCount();
    $('#draft-banner').prop('hidden', true);
    showToast('Draft cleared');
  });

  // Cancel a saved booking
  $('#booking-history-list').on('click', '.cancel-btn', function () {
    const ref = $(this).data('ref');
    const updated = getBookings().filter(function (b) {
      return b.ref !== ref;
    });
    saveBookings(updated);
    showBookingHistory();
    showToast('Booking ' + ref + ' cancelled');
  });

  // Submit the booking form
  $('#booking-form').on('submit', function (e) {
    e.preventDefault();

    $('#form-error-summary').prop('hidden', true);
    $('#form-success-banner').prop('hidden', true);

    let firstBadField = null;
    for (let i = 0; i < allFields.length; i++) {
      if (!checkField(allFields[i]) && !firstBadField) {
        firstBadField = allFields[i];
      }
    }

    if (firstBadField) {
      $('#form-error-summary')
        .text('Please fix the red fields below before submitting.')
        .prop('hidden', false);
      $('#' + firstBadField).focus();
      return;
    }

    // Grab attached tray items if checkbox is ticked
    const includeTray = $('#include-tray-checkbox').is(':checked');
    const trayNames = includeTray
      ? getTray().map(function (item) { return item.name; })
      : [];

    const refCode = 'LOO-' + Math.floor(1000 + Math.random() * 9000);
    const newBooking = {
      ref: refCode,
      inquiryType: getBookingType(),
      fullName: $('#full-name').val().trim(),
      email: $('#email').val().trim(),
      phone: $('#phone').val().trim(),
      partySize: $('#party-size').val(),
      visitDate: $('#visit-date').val(),
      visitTime: $('#visit-time').val(),
      seating: $('#seating').val(),
      organisation: $('#organisation').val().trim(),
      notes: $('#notes').val().trim(),
      trayItems: trayNames
    };

    // Save to localStorage (keep latest 6)
    const bookings = getBookings();
    bookings.unshift(newBooking);
    saveBookings(bookings.slice(0, 6));

    // Remove draft and reset form
    sessionStorage.removeItem(DRAFT_KEY);
    $('#draft-banner').prop('hidden', true);
    $('#booking-form')[0].reset();
    allFields.forEach(resetFieldStyle);
    updateFormType();
    updateNotesCount();

    // Show confirmation message
    $('#form-success-banner')
      .html(
        '<strong>Booking Confirmed! Ref: ' + safeText(refCode) + '</strong><br>' +
        'Thanks ' + safeText(newBooking.fullName) + '! Your booking for ' +
        safeText(newBooking.visitDate) + ' at ' + safeText(newBooking.visitTime) +
        ' has been saved.'
      )
      .prop('hidden', false)
      .focus();

    showBookingHistory();
    showToast('Booking saved (' + refCode + ')');
  });
});
