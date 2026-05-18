(function ($) {
    $(document).ready(function () {

        function toggleCloseBtn(isOpen) {
            $('.btn-close span:nth-child(1)').css({ transform: isOpen ? 'rotate(45deg)' : '', marginBottom: '0' });
            $('.btn-close span:nth-child(2)').css({ transform: isOpen ? 'rotate(-45deg)' : '', marginTop: isOpen ? '-5px' : '0' });
        }
        const teamMemberModal = document.getElementById('teamMemberModal');
        const teamMemberInput = document.getElementById('teamMemberInput');

        if (teamMemberModal && teamMemberInput) {
            teamMemberModal.addEventListener('shown.bs.modal', () => {
                teamMemberInput.focus();
            });
        }
         // offcanvas humbarger
        let offcanvasElement = $('.header-offcanvas');
        offcanvasElement.on('show.bs.offcanvas', function () {
            $('.humbarger-btn').addClass('open');
            toggleCloseBtn(true)
        });
        offcanvasElement.on('hide.bs.offcanvas', function () {
            $('.humbarger-btn').removeClass('open');
            toggleCloseBtn(false)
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
        let clientSlider = new Swiper(".client-reviews-slider", {
            slidesPerView: 1, 
            spaceBetween: 10,
            breakpoints: {
                576: {
                    slidesPerView: 4,
                    spaceBetween: 15,
                },
                992: {
                    slidesPerView: 4,
                    spaceBetween: 50,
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