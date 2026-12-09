$(document).ready(function(){

  //별 배경 움직임
  var posX = $(".starMove img").width()/2;
  var posY = $(".starMove img").height()/2;
  $(".starMove img").css({marginTop:"-" +posY+ "px",
                        marginLeft:"-" +posX+ "px"})
  $(window).resize(function(){
    var posX = $(".starMove img").width()/2;
    var posY = $(".starMove img").height()/2;
    $(".starMove img").css({marginTop:"-" +posY+ "px",
                          marginLeft:"-" +posX+ "px"})
  })
  $(document).mousemove(function(event){
    $(".starMove img").css({marginTop:"-" + (posY+(event.pageY/20)) + "px",
                          marginLeft:"-" + (posX+(event.pageX/20)) + "px"})
  })


  //로켓발사
  function tMinus(){
  	var timer = 0;
  	var display = document.getElementById('tMinus');
  	var counter = setInterval(function(){
  		display.innerHTML = timer --;

  		if (timer < 0) {
  			clearInterval(counter);
  			$(display).hide();
  			$(".img-responsive").animate({top:"-562px"},400,"easeInBack");
        $(".btn").hide();
  		};
  	},100);
  };
  $(".btn").click(function(){
  	$("#tMinus").css("display", "block");
    $("html, body").delay(600).animate({"scrollTop":"930px"})
  	tMinus();
  });
  $(window).scroll(function(){
    if($(window).scrollTop() >= 930){
      $(".img-responsive").css({top:450})
      $(".btn").show()
    }
  })
  //section4 스킬
  $(window).scroll(function(){
    if ($(window).scrollTop()>= 2700){
      $(".photoshop").circliful({
          animation: 1,
          animationStep: 5,
          foregroundBorderWidth: 15,
          backgroundBorderWidth: 15,
          percent: 90,
          textSize: 28,
          textStyle: 'font-size: 12px;',
          textColor: '#666',
          multiPercentage: 1,
          percentages: [10, 20, 30]
      });
      $(".illust").circliful({
          animation: 1,
          animationStep: 5,
          foregroundBorderWidth: 15,
          backgroundBorderWidth: 15,
          percent: 70,
          textSize: 28,
          textStyle: 'font-size: 12px;',
          textColor: '#666',
          multiPercentage: 1,
          percentages: [10, 20, 30]
      });
      $(".coding").circliful({
          animation: 1,
          animationStep: 5,
          foregroundBorderWidth: 15,
          backgroundBorderWidth: 15,
          percent: 85,
          textSize: 28,
          textStyle: 'font-size: 12px;',
          textColor: '#666',
          multiPercentage: 1,
          percentages: [10, 20, 30]
      });
      $(".jquery").circliful({
          animation: 1,
          animationStep: 5,
          foregroundBorderWidth: 15,
          backgroundBorderWidth: 15,
          percent: 60,
          textSize: 28,
          textStyle: 'font-size: 12px;',
          textColor: '#666',
          multiPercentage: 1,
          percentages: [10, 20, 30]
      });
      //반복실행(몇개) 안되도록..
      $(".photoshop svg:not(:eq(0))").hide();
      $(".illust svg:not(:eq(0))").hide();
      $(".coding svg:not(:eq(0))").hide();
      $(".jquery svg:not(:eq(0))").hide();
    }
  })



})
