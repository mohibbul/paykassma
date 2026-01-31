$(function(){

 $('.country_logo').slick({
      infinite: true,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 0,
      speed: 3000,
      pauseOnHover:false,
      slidesToShow:6,
      cssEase: 'linear',
 });
$('.payment_slide_first').slick({
     vertical: true,
     arrows: false,
     slidesToShow:3,
     autoplay: true,
     autoplaySpeed: 0,
     speed:3000,
     pauseOnHover:false,
     infinite: true,
     cssEase: 'linear',
});

$('.payment_slide_second').slick({
     vertical: true,
     arrows: false,
     slidesToShow:4,
     autoplay: true,
     autoplaySpeed: 0,
     speed:3000,
     pauseOnHover:false,
     infinite: true,
     cssEase: 'linear',  
})

$('.payment_slide_third').slick({
     vertical: true,
     arrows: false,
     slidesToShow:3,
     autoplay: true,
     autoplaySpeed: 0,
     speed:3000,
     pauseOnHover:false,
     infinite: true,
     cssEase: 'linear',  
})

// online payment animate section start 

$('.animate_items').on('mouseenter', function () {
  const x = Math.floor(Math.random() * 70);
  const y = Math.floor(Math.random() * 70);

  $(this).css('transform', `translate(${x}px, ${y}px)`);
});


// Online Payment Services start
$('.Payment_Services_slide_first').slick({
     arrows: false,
     slidesToShow:3,
     autoplay: true,
     autoplaySpeed: 0,
     speed:6000,
     pauseOnHover:false,
     infinite: true,
     cssEase: 'linear',  
})
$('.Payment_Services_slide_second').slick({
     arrows: false,
     slidesToShow:3,
     autoplay: true,
     autoplaySpeed: 0,
     speed:5000,
     pauseOnHover:false,
     infinite: true,
     cssEase: 'linear',  
})

$(".open_btn").on('click', function () {
  $('.responsive_nav').addClass('show');
});
$('.close_btn').on('click',function(){
     $('.responsive_nav').removeClass('show')
});

// nav Animation js
    $(window).scroll(function(){
      let scrollwin = $(window).scrollTop();
      if(scrollwin > 1000){
        $('.main_menu').addClass('menu_class')
      }else{
        $('.main_menu').removeClass('menu_class')
      }
    })


// BACK TO TOP
    $(window).scroll(function(){
      let scrollTop = $(window).scrollTop();
      let navbarTopValue = $('#nav').offset().top
      
      if(scrollTop > 1500){
        $('#scroll_btn').addClass('active')
        
      } else{
        
        $('#scroll_btn').removeClass('active')
      }
    })

    $('#scroll_btn').click(function(){
      $('html,body').animate({
        scrollTop: 0
      },400)
    })

    // BACK TO TOP END

// Integrate_slide  js start


$(".Integrate_slide").slick({
      prevArrow:'<i class="fa-solid fa-long-arrow-left Integrate_slider_arrow"></i>',
      nextArrow:'<i class="fa-solid fa-long-arrow-right Integrate_slider_arrow"></i>',
      slidesToShow:3,
       swipe: false,
       responsive:[
        {
          breakpoint:1200,
          settings:{
            slidesToShow:3,
          }
        },
        {
          breakpoint:992,
          settings:{
            slidesToShow:2,
          }
        },
        {
          breakpoint:576,
          settings:{
            slidesToShow:1,
          }
        }
      ]
});


// Integrate_slide  js End






});
