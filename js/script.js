// jq
$ (document).ready(function(){

// ex 12

  let searchShow = false;

  $('#search_btn').click(function() {
    if (searchShow) {
      $('#s_form').css('display', 'none');
    } else {
      $('#s_form').css('display', 'block');
    }
    searchShow = !searchShow;
  });

// ex 10
	$('#alert').click(function(){
		alert('Hello World!');
	});

	// ex 9
	$('#change_color').click(function(){
		$('#ch_color').css('color', 'red')
	});

	// ex 8
	$('#change_font').click(function(){
		$('#ch_font').css('fontSize', '50px')
	});

// ex 7 
  let isLarge = false;

  $('#toggleSize').click(function() {
    if (isLarge) {
      $('#myImage').css('width', '400px');
    } else {
      $('#myImage').css('width', '200px');
    }
    isLarge = !isLarge;
  });


// ex 6 (change image)
	$('#on').click(function(){
		$('#changeBulb').attr('src', 'images/on.gif');
	});
	$('#off').click(function(){
		$('#changeBulb').attr('src', 'images/off.gif');
	});

// ex 5 (toggle image)

	$(document).ready(function() {

  let toggled = false;

  $('#on_off').click(function() {
    if (toggled) {
      $('#bulb_off').attr('src', 'images/off.gif');
    } else {
      $('#bulb_off').attr('src', 'images/on.gif');
    }
    toggled = !toggled;
  });
});


	// ex 4
	$('#sdate').click(function(){
		let today = new Date()
		$('#datepicker').text('Today is ' + today);
	});

// ex 3
	$('#ch_text').click(function(){
		$('#c_text').text('Welcome to My Page!');
	});

	// ex 2
	$('#t_btn').click(function(){
		$('#s_toggle').fadeToggle(500);
	});

// ex 1
	$('#h_btn').click(function(){
		$('#sh_text').hide();
	});

	$('#s_btn').click(function(){
		$('#sh_text').show();
	});

	$('#sh_btn').click(function(){
		$('#sh_text').toggle();
	});
})