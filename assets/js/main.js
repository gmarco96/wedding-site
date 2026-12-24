/*
	Spectral by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body'),
		$wrapper = $('#page-wrapper'),
		$banner = $('#banner'),
		$header = $('#header');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1281px',  '1680px' ],
			large:    [ '981px',   '1280px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ null,      '480px'  ]
		});

	// Play initial animations on page load.
		// Start the intro animation as soon as the DOM is ready instead of
		// waiting for every image/font to finish loading (window "load").
		$(function() {
			Utils.initSlideShow('#gallery-one');
			Utils.initSlideShow('#gallery-two');
			Utils.initSlideShow('#trip-slider');
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 50);
		});

	// Mobile?
		if (browser.mobile)
			$body.addClass('is-mobile');
		else {

			breakpoints.on('>medium', function() {
				$body.removeClass('is-mobile');
			});

			breakpoints.on('<=medium', function() {
				$body.addClass('is-mobile');
			});

		}

	// Scrolly.
		$('.scrolly')
			.scrolly({
				speed: 1500,
				offset: $header.outerHeight()
			});

	// Menu.
		/*$('#menu')
			.append('<a href="#menu" class="close"></a>')
			.appendTo($body)
			.panel({
				delay: 500,
				hideOnClick: true,
				hideOnSwipe: true,
				resetScroll: true,
				resetForms: true,
				side: 'right',
				target: $body,
				visibleClass: 'is-menu-visible'
			});*/

	// Header.
		if ($banner.length > 0
		&&	$header.hasClass('alt')) {

			$window.on('resize', function() { $window.trigger('scroll'); });

			$banner.scrollex({
				bottom:		$header.outerHeight() + 1,
				terminate:	function() { $header.removeClass('alt'); },
				enter:		function() { $header.addClass('alt'); },
				leave:		function() { $header.removeClass('alt'); }
			});

		}

	
	// Add to calendar: Android gets the Google Calendar link (it handles .ics files poorly),
	// everyone else keeps the default .ics file (iPhone, Mac, Outlook...).
		if (/Android/i.test(navigator.userAgent))
			$('.add-to-calendar').each(function() {
				$(this)
					.attr('href', $(this).data('google'))
					.attr({ target: '_blank', rel: 'noopener' })
					.removeAttr('type');
			});

	// Modals: each .open-modal button opens the modal named in its data-modal attribute.
		var $activeModal = null,
			modalOpener = null;

		function openModal($modal, opener) {
			// Load the embedded form and the photos lazily, only on first open.
			$modal.find('[data-src]').each(function() {
				if (!$(this).attr('src'))
					$(this).attr('src', $(this).data('src'));
			});

			$activeModal = $modal;
			modalOpener = opener;
			$modal.addClass('is-visible').attr('aria-hidden', 'false');
			$body.addClass('modal-open');
			$modal.find('.modal-close').trigger('focus');
		}

		function closeModal() {
			if (!$activeModal)
				return;

			// Give focus back to the button that opened the modal, without scrolling the page.
			if (modalOpener)
				modalOpener.focus({ preventScroll: true });

			$activeModal.removeClass('is-visible').attr('aria-hidden', 'true');
			$body.removeClass('modal-open');
			$activeModal = modalOpener = null;
		}

		$('.open-modal').on('click', function(event) {
			event.preventDefault();
			openModal($($(this).data('modal')), this);
		});

		$('.modal').on('click', '[data-close-modal]', closeModal);

		$window.on('keydown', function(event) {
			if (event.key === 'Escape')
				closeModal();
		});

	// Viaggio di nozze: the bottom button switches between the stops and the gift details (IBAN).
		var $trip = $('#trip-modal'),
			$tripToggle = $trip.find('.trip-toggle'),
			$giftStatus = $trip.find('.gift-status'),
			tripToggleLabel = $tripToggle.text();

		function showGift(show) {
			$trip.find('.trip-carousel').prop('hidden', show);
			$trip.find('.trip-gift').prop('hidden', !show);
			$tripToggle.text(show ? $tripToggle.data('back') : tripToggleLabel);
			$giftStatus.text('');
		}

		$tripToggle.on('click', function() {
			var show = $trip.find('.trip-gift').prop('hidden');
			showGift(show);
			$trip.find(show ? '.trip-gift' : '.trip-carousel').trigger('focus');
		});

		// Each opening starts from the stops, or from the gift details if the button has data-gift.
		$('[data-modal="#trip-modal"]').on('click', function() { showGift(!!$(this).data('gift')); });

		$trip.find('.gift-copy').on('click', function() {
			var iban = document.getElementById('gift-iban');

			// No clipboard access: select the IBAN so it can be copied by hand.
			function selectIban() {
				window.getSelection().selectAllChildren(iban);
				$giftStatus.text('IBAN selezionato: ora puoi copiarlo.');
			}

			if (!navigator.clipboard)
				return selectIban();

			navigator.clipboard.writeText(iban.textContent.replace(/\s+/g, '')).then(function() {
				$giftStatus.text('IBAN copiato!');
			}, selectIban);
		});

	// Easter egg: a heart and a countdown for whoever opens DevTools.
		(function() {
			if (!window.console || !console.log)
				return;

			var today = new Date(),
				start = new Date(today.getFullYear(), today.getMonth(), today.getDate()),
				wedding = new Date(2027, 5, 5),
				days = Math.round((wedding - start) / 86400000),
				countdown;

			if (days > 1)
				countdown = 'Mancano ' + days + ' giorni al 5 giugno 2027!';
			else if (days === 1)
				countdown = 'Manca 1 giorno: domani ci sposiamo!';
			else if (days === 0)
				countdown = 'È OGGI! Che ci fai qui? Corri alla festa!';
			else
				countdown = 'Sposati da ' + (-days) + ' giorni. Grazie per aver festeggiato con noi!';

			var heart = [
				'   ****     ****   ',
				' ******** ******** ',
				'*******************',
				' ***************** ',
				'   *************   ',
				'     *********     ',
				'       *****       ',
				'         *         '
			].join('\n');

			console.log('%c' + heart, 'color: #e25d6a; font-family: monospace; font-size: 14px; line-height: 1.1;');
			console.log('%cClaudia & Marco', 'color: #e25d6a; font-size: 20px; font-weight: bold;');
			console.log('%c' + countdown, 'font-size: 14px; font-weight: bold;');
			console.log('%cSei curioso come Marco. Ci vediamo alla festa! 💛', 'font-size: 13px; font-style: italic;');
		})();

		// Shared photo album: from the wedding day (5 June 2027, local time) show the upload button
		// instead of the "coming soon" line. Add ?album=1 to the URL to preview it earlier.
		(function() {
			var section = document.getElementById('photos');
			if (!section) return;

			var open = new Date() >= new Date(2027, 5, 5) || /[?&]album=1(&|$)/.test(location.search);
			if (!open) return;

			section.querySelector('.photos-actions').hidden = false;
			section.querySelector('.photos-soon').hidden = true;
		})();

})(jQuery);