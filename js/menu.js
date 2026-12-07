// Menu filtering and Tasting Tray script
// Made by Nabin Pokhrel

const menuItems = [
  {
    id: 'flat-white',
    name: 'House Flat White',
    category: 'espresso',
    categoryName: 'Espresso',
    price: 3.60,
    desc: 'Double espresso of our Colombian blend with smooth steamed milk.',
    tags: ['Oat milk available'],
    diet: ['gluten-free']
  },
  {
    id: 'cortado',
    name: 'Cortado',
    category: 'espresso',
    categoryName: 'Espresso',
    price: 3.40,
    desc: 'Equal parts rich espresso and warm milk in a small glass.',
    tags: ['Balanced', 'Oat milk available'],
    diet: ['gluten-free']
  },
  {
    id: 'v60-filter',
    name: 'V60 Pour-Over',
    category: 'filter',
    categoryName: 'Filter Coffee',
    price: 4.50,
    desc: 'Light Ethiopian filter coffee poured by hand. Fruity and smooth.',
    tags: ['Single Origin', 'Vegan'],
    diet: ['vegan', 'gluten-free']
  },
  {
    id: 'batch-brew',
    name: 'Morning Batch Brew',
    category: 'filter',
    categoryName: 'Filter Coffee',
    price: 3.20,
    desc: 'Fresh black filter coffee brewed every hour. Nutty and chocolatey.',
    tags: ['Vegan', '£1.50 Refill'],
    diet: ['vegan', 'gluten-free']
  },
  {
    id: 'matcha-latte',
    name: 'Uji Matcha Latte',
    category: 'tea',
    categoryName: 'Tea & Matcha',
    price: 4.40,
    desc: 'Japanese green tea whisked fresh, served hot or iced with oat milk.',
    tags: ['Vegan', 'Hot or Iced'],
    diet: ['vegan', 'gluten-free']
  },
  {
    id: 'hojicha-latte',
    name: 'Roasted Hojicha Latte',
    category: 'tea',
    categoryName: 'Tea & Matcha',
    price: 4.20,
    desc: 'Roasted Japanese green tea with a toasty caramel flavor and low caffeine.',
    tags: ['Vegan', 'Low Caffeine'],
    diet: ['vegan', 'gluten-free']
  },
  {
    id: 'chamomile-tea',
    name: 'Chamomile & Verbena Tea',
    category: 'tea',
    categoryName: 'Tea & Matcha',
    price: 3.50,
    desc: 'Relaxing herbal tea served in a pot with light citrus and honey notes.',
    tags: ['Caffeine-Free', 'Vegan'],
    diet: ['vegan', 'gluten-free', 'caffeine-free']
  },
  {
    id: 'masala-chai',
    name: 'Spiced Masala Chai',
    category: 'tea',
    categoryName: 'Tea & Matcha',
    price: 4.10,
    desc: 'Warm black tea brewed with fresh ginger, cinnamon, and cardamom.',
    tags: ['Oat milk available'],
    diet: ['gluten-free']
  },
  {
    id: 'cardamom-bun',
    name: 'Swedish Cardamom Bun',
    category: 'bakery',
    categoryName: 'Bakery',
    price: 3.80,
    desc: 'Soft twisted pastry topped with ground green cardamom and crunchy sugar.',
    tags: ['Baked at 7am', 'Vegetarian'],
    diet: ['caffeine-free']
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    category: 'bakery',
    categoryName: 'Bakery',
    price: 3.50,
    desc: 'Warm, flaky sourdough croissant made with real butter.',
    tags: ['Fresh Daily', 'Vegetarian'],
    diet: ['caffeine-free']
  },
  {
    id: 'polenta-cake',
    name: 'Orange & Almond Cake',
    category: 'bakery',
    categoryName: 'Bakery',
    price: 4.20,
    desc: 'Soft gluten-free cake with fresh orange zest and toasted almonds.',
    tags: ['Gluten-Free', 'Vegetarian'],
    diet: ['gluten-free', 'caffeine-free']
  },
  {
    id: 'banana-loaf',
    name: 'Sesame Banana Loaf',
    category: 'bakery',
    categoryName: 'Bakery',
    price: 3.90,
    desc: 'Vegan spiced banana bread with toasted sesame seeds on top.',
    tags: ['Vegan'],
    diet: ['vegan', 'caffeine-free']
  }
];

let currentCategory = 'all';

// Display filtered menu items
function showMenu() {
  const veganChecked = $('#filter-vegan').is(':checked');
  const gfChecked = $('#filter-gf').is(':checked');
  const cfChecked = $('#filter-cf').is(':checked');
  const searchText = $('#menu-search').val().trim().toLowerCase();

  const tray = getTray();
  const savedIds = tray.map(function (item) {
    return item.id;
  });

  const filtered = menuItems.filter(function (item) {
    if (currentCategory !== 'all' && item.category !== currentCategory) return false;
    if (veganChecked && !item.diet.includes('vegan')) return false;
    if (gfChecked && !item.diet.includes('gluten-free')) return false;
    if (cfChecked && !item.diet.includes('caffeine-free')) return false;

    if (searchText !== '') {
      const fullText = (item.name + ' ' + item.desc + ' ' + item.tags.join(' ')).toLowerCase();
      if (!fullText.includes(searchText)) return false;
    }
    return true;
  });

  $('#menu-results-meta').text('Showing ' + filtered.length + ' of ' + menuItems.length + ' items');

  if (filtered.length === 0) {
    $('#menu-grid').html('<div class="empty-box">No items found. Try changing your filters or search!</div>');
    return;
  }

  let html = '';
  for (let i = 0; i < filtered.length; i++) {
    const item = filtered[i];
    const isSaved = savedIds.includes(item.id);

    let tagsHtml = '';
    for (let j = 0; j < item.tags.length; j++) {
      tagsHtml += '<span class="tag">' + item.tags[j] + '</span>';
    }

    html += `
      <article class="menu-card">
        <div>
          <div class="card-top">
            <h2>${item.name}</h2>
            <span class="price">£${item.price.toFixed(2)}</span>
          </div>
          <p class="muted-text" style="margin-top: 6px;">${item.desc}</p>
          <div class="tags">${tagsHtml}</div>
        </div>
        <div class="menu-card-bottom">
          <span>${item.categoryName}</span>
          <button type="button" class="save-btn ${isSaved ? 'saved' : ''}" data-id="${item.id}" aria-pressed="${isSaved}">
            ${isSaved ? 'Added' : '+ Add to tray'}
          </button>
        </div>
      </article>
    `;
  }

  $('#menu-grid').hide().html(html).fadeIn(150);
}

// Display the Tasting Tray sidebar
function showTray() {
  const tray = getTray();
  const countText = tray.length === 1 ? '1 item' : tray.length + ' items';
  $('#tray-count-label').text(countText);

  if (tray.length === 0) {
    $('#tray-list').empty();
    $('#tray-empty').prop('hidden', false);
    $('#tray-summary').prop('hidden', true);
    return;
  }

  $('#tray-empty').prop('hidden', true);
  $('#tray-summary').prop('hidden', false);

  let total = 0;
  let listHtml = '';

  for (let i = 0; i < tray.length; i++) {
    const item = tray[i];
    total += item.price;
    listHtml += `
      <li class="tray-item">
        <div>
          <strong>${safeText(item.name)}</strong><br>
          <span class="muted-text">£${item.price.toFixed(2)}</span>
        </div>
        <button type="button" class="remove-btn" data-remove="${item.id}">Remove</button>
      </li>
    `;
  }

  $('#tray-list').html(listHtml);
  $('#tray-total-amount').text('£' + total.toFixed(2));
}

// Add or remove an item in the tray
function toggleTrayItem(itemId) {
  const item = menuItems.find(function (x) {
    return x.id === itemId;
  });
  if (!item) return;

  const tray = getTray();
  const index = tray.findIndex(function (x) {
    return x.id === itemId;
  });

  if (index !== -1) {
    tray.splice(index, 1);
    saveTray(tray);
    showToast('Removed ' + item.name + ' from tray');
  } else {
    tray.push({ id: item.id, name: item.name, price: item.price });
    saveTray(tray);
    showToast('Added ' + item.name + ' to tray');
  }

  showTray();

  // Update the clicked button right away
  const isNowSaved = index === -1;
  const $btn = $('.save-btn[data-id="' + itemId + '"]');
  $btn.toggleClass('saved', isNowSaved);
  $btn.attr('aria-pressed', isNowSaved);
  $btn.text(isNowSaved ? 'Added' : '+ Add to tray');
}

$(document).ready(function () {
  if (!$('#menu-grid').length) return;

  showMenu();
  showTray();

  // Category buttons
  $('.filter-btn').on('click', function () {
    $('.filter-btn').removeClass('active').attr('aria-pressed', 'false');
    $(this).addClass('active').attr('aria-pressed', 'true');
    currentCategory = $(this).data('category');
    showMenu();
  });

  // Checkboxes and search input
  $('#filter-vegan, #filter-gf, #filter-cf').on('change', showMenu);
  $('#menu-search').on('input', showMenu);

  // Add/remove buttons (delegated events for dynamic cards)
  $('#menu-grid').on('click', '.save-btn', function () {
    toggleTrayItem($(this).data('id'));
  });

  $('#tray-list').on('click', '.remove-btn', function () {
    toggleTrayItem($(this).data('remove'));
  });

  // Clear whole tray
  $('#clear-tray-btn').on('click', function () {
    saveTray([]);
    showTray();
    showMenu();
    showToast('Tasting tray cleared');
  });
});
