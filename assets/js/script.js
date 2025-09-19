const themejs = document.getElementById('themejs'), ajaxURL = themejs.dataset.ajax;


if( typeof jQuery !== 'undefined' ){
	jQuery(document).ready(function($) {

		//Offcanvas mmenu
		// $('.collapse-menu li').click(function (e) {
		// 	if(this != e.target) return;
		// 	e.preventDefault();
		// 	$(this).toggleClass('item-opened').find('> ul').slideToggle();
		// });

		//Jquery comes here...
	});
}
$(document).ready(function(){
 function fullkade(){
 $('.Advertising-box').fadeTo(400,0).fadeTo(300,1);
 }
 setInterval(
 function(){
 fullkade();
 }
 ,0)
});