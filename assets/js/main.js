(function ($) {
    $(document).ready(function () {

         // offcanvas humbarger
        let offcanvasElement = $('.header-offcanvas');
        offcanvasElement.on('show.bs.offcanvas', function () {
            $('.humbarger-btn').addClass('open');
            $('.btn-close span:nth-child(1)').css({
                transform: 'rotate(45deg)',
                marginBottom: '0'
            });
            $('.btn-close span:nth-child(2)').css({
                transform: 'rotate(-45deg)',
                marginTop: '-5px'
            });
        });
        offcanvasElement.on('hide.bs.offcanvas', function () {
            $('.humbarger-btn').removeClass('open');
            $('.btn-close span:nth-child(1)').css({
                transform: '',
                marginBottom: ''
            });
            $('.btn-close span:nth-child(2)').css({
                transform: '',
                marginTop: ''
            });
        });
        // offcanvas menu 
        function setupToggleMenu(triggerSelector, submenuClass, siblingClass) {
            $(triggerSelector).click(function (e) {
                let thisElement = $(this);
                let subMenu = thisElement.next(submenuClass);

                if (subMenu.length > 0) {
                    e.preventDefault();
                    let parentLi = thisElement.parent();
                    parentLi
                        .siblings(siblingClass)
                        .find(submenuClass)
                        .slideUp()
                        .end()
                        .find("a")
                        .removeClass("rotate active");

                    thisElement.toggleClass("rotate active");
                    subMenu.stop(true, true).slideToggle();
                }
            });
        }
        setupToggleMenu(".mobile-nav a", ".sub-menu", ".menu-item-has-children");

        // Fence Slider
        let fenceSlider = new Swiper(".fence-materials-slider", {

            slidesPerView: 1, 
            spaceBetween: 0,
            allowTouchMove: true, 

            breakpoints: {
                480: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,
                    allowTouchMove: true 
                },
                992: {
                    slidesPerView: 5,
                    allowTouchMove: false 
                }
            }
        });

        let gallerySlider = new Swiper(".gallery-inspiration-slider", {
            slidesPerView: 1, 
            spaceBetween: 26,
            breakpoints: {
                480: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,

                },
                992: {
                    slidesPerView: 4,
                }
            }, 
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });
        let testimonialSlider = new Swiper(".testimonial-slider", {
            slidesPerView: 1, 
            spaceBetween: 10,
            breakpoints: {
                576: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                992: {
                    slidesPerView: 2,
                    spaceBetween: 48,
                }
            }, 
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });






        
        // OverlayScrollbars
        const {
            OverlayScrollbars,
            ClickScrollPlugin
        } = OverlayScrollbarsGlobal;
        // Initialize the ClickScrollPlugin
        OverlayScrollbars.plugin(ClickScrollPlugin);
        $("body").each(function () {
            OverlayScrollbars(this, {
                scrollbars: {
                    clickScroll: true,
                    autoHide: "leave",
                    dragScrolling: true,
                    clickScrolling: true,
                },
                scrollBehavior: 'smooth',
            });
        });
        // lenis
        // Initialize a new Lenis instance for smooth scrolling
        const lenis = new Lenis();

        // Listen for the 'scroll' event and log the event data to the console
        // lenis.on('scroll', (e) => {
        //     console.log(e);
        // });

        // Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
        lenis.on('scroll', ScrollTrigger.update);

        // Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
        // This ensures Lenis's smooth scroll animation updates on each GSAP tick
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000); // Convert time from seconds to milliseconds
        });

        // Disable lag smoothing in GSAP to prevent any delay in scroll animations
        gsap.ticker.lagSmoothing(0);
        // lenis


    });
})(jQuery);