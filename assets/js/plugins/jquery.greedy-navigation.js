/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

function updateNav() {

  // Recompute from scratch each time: put every hidden link back, then
  // move links out from the end only while the visible list overflows.
  $hlinks.children().appendTo($vlinks);
  $btn.addClass('hidden');
  $hlinks.addClass('hidden');
  $btn.removeClass('close');

  var count = 0;
  while ($vlinks.width() > $nav.width() - ($btn.hasClass('hidden') ? 0 : $btn.width() + 30)) {
    var $last = $vlinks.children('*:not(.masthead__menu-item--lg)').last();
    if (!$last.length) break;
    $last.prependTo($hlinks);
    $btn.removeClass('hidden');
    count++;
  }

  $btn.attr("count", count);
}

// Window listeners

$(window).resize(function() {
  updateNav();
});

$(window).on('load', function() {
  updateNav();
});

$btn.on('click', function() {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();