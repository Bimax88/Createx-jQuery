$(function () {
    var mixer = mixitup('.directions__list');

    $('.directions__filter-btn').on('click', function () {
        $('.directions__filter-btn').removeClass('directions__filter-btn--active');
        $(this).addClass('directions__filter-btn--active');
    });

    $('.team__slider').slick({
        arrows: false,
        slidesToShow: 4,
        infinite: true,
        draggable: false,
        waitForAnimate: false,
        responsive: [
            {
                breakpoint: 1100,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 750,
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 550,
                settings: {
                    slidesToShow: 1,
                    draggable: true,
                    dots: true
                }
            }
        ]
    });

    $('.team__slider-prev').on('click', function (e) {
        e.preventDefault();
        $('.team__slider').slick('slickPrev');
    });

    $('.team__slider-next').on('click', function (e) {
        e.preventDefault();
        $('.team__slider').slick('slickNext');
    });

    $('.testimonials__slider').slick({
        arrows: false,
        dots: true,
        appendDots: $('.testimonials__dots'),
        waitForAnimate: false
    });

    $('.testimonials__prev').on('click', function (e) {
        e.preventDefault();
        $('.testimonials__slider').slick('slickPrev');
    });

    $('.testimonials__next').on('click', function (e) {
        e.preventDefault();
        $('.testimonials__slider').slick('slickNext');
    });

    // Аккордеон
    $('.program__acc-link').on('click', function (e) {
        e.preventDefault();
        if ($(this).hasClass('program__acc-link--active')) {
            $(this).removeClass('program__acc-link--active');
            $(this).children('.program__acc-text').slideUp();
        } else {
            $('.program__acc-link').removeClass('program__acc-link--active');
            $('.program__acc-text').slideUp();
            $(this).addClass('program__acc-link--active');
            $(this).children('.program__acc-text').slideDown();
        }
    });

    // Плавная прокрутка к секциям
    $(".header__nav-list a, .header__top-btn, .footer__go-top").on("click", function (event) {
        event.preventDefault();
        var id = $(this).attr('href');
        if ($(id).length) {
            var top = $(id).offset().top;
            $('body,html').animate({ scrollTop: top - 200 }, 1500);
        }
        closeBurgerMenu();
    });

    // Обработчик для ВСЕХ ссылок в бургер-меню
    $(document).on('click', '.header__top a', function () {
        closeBurgerMenu();
    });

    // Функция закрытия бургер-меню
    function closeBurgerMenu() {
        $('.header__top').removeClass('header__top--open');
        $('.overlay').removeClass('overlay--show');
        $('.burger').removeClass('burger--follow');
    }

    // Отдельный обработчик для бургера и оверлея
    $('.burger, .overlay').on('click', function (e) {
        e.preventDefault();
        $('.header__top').toggleClass('header__top--open');
        $('.overlay').toggleClass('overlay--show');
        if ($('.header__top').hasClass('header__top--open')) {
            $('.burger').addClass('burger--follow');
        } else {
            $('.burger').removeClass('burger--follow');
        }
    });

    // Скролл для бургера
$(window).on('scroll', function() {
    if ($(this).scrollTop() > 0 && !$('.header__top').hasClass('header__top--open')) {
        $('.burger').addClass('burger--follow');
    } else if (!$('.header__top').hasClass('header__top--open')) {
        $('.burger').removeClass('burger--follow');
    }
});

    // Аккордеон для футера
    $('.footer__top-title--slide').on('click', function () {
        $(this).next().slideToggle()
    });

    // Инициализация EmailJS (добавь в начало обработчика)
    emailjs.init("HvS3c_Sr8B1pEJXkx");
    // Функция для показа toast-уведомлений
    function showToast(message, type = 'success') {
        const toast = $(`
        <div class="toast ${type}">
            ${message}
            <div class="toast-progress"></div>
        </div>
    `);

        $('.toast-container').append(toast);

        setTimeout(() => {
            toast.css('animation', 'slideOut 0.3s ease forwards');
            setTimeout(() => toast.remove(), 300);
        }, 5000);
    }

    // Обработка формы
    $('.questions__form').on('submit', function (e) {
        e.preventDefault();

        const btn = $(this).find('button[type="submit"]');
        const originalText = btn.text();

        btn.prop('disabled', true).text('Отправка...');

        const formData = {
            first_name: $(this).find('input[name="first_name"]').val(),
            last_name: $(this).find('input[name="last_name"]').val(),
            email: $(this).find('input[name="email"]').val(),
            phone: $(this).find('input[name="phone"]').val() || 'Не указан',
            message: $(this).find('textarea[name="message"]').val(),
            agreement: $(this).find('input[name="agreement"]').is(':checked') ? 'Да' : 'Нет'
        };

        emailjs.send('service_6a7dmut', 'template_10cqxci', formData)
            .then(function () {
                showToast('✅ Спасибо! Сообщение отправлено.', 'success');
                $('.questions__form')[0].reset();
            })
            .catch(function (error) {
                showToast('❌ Ошибка: ' + (error.text || 'Что-то пошло не так'), 'error');
            })
            .finally(function () {
                btn.prop('disabled', false).text(originalText);
            });
    });
});
