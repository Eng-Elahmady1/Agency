$(document).ready(function(){
    // nav links 
    $('.links a').on("click", function(){
        $(this).addClass("active").siblings().removeClass("active");
        $(".r-side").removeClass("back");
    })
    //Toggle Button
    $(".toggle").on("click", function(){
        $(".r-side").toggleClass("back");
    });
    // Scroll to top button
    var btn = $("#btn-top");
    $(window).on("scroll", function(){
        var scroll = $(this).scrollTop();
        if (scroll >= 500){
            btn.fadeIn(800);
        } else {
            btn.fadeOut(800);
        };
    });
    // Click btn to scroll to top 
    $("#btn-top").on("click", function(){
        $("html , body").animate({scrollTop: 0},800);
    })
});

$('.owl-carousel-1').owlCarousel({
    loop:true,
    margin:40,
    nav:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:1
        },
        1000:{
            items:4
        }
    }
})

$('.owl-carousel-2').owlCarousel({
    loop:true,
    margin:80,
    nav:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:2
        },
        1000:{
            items:4
        }
    }
})