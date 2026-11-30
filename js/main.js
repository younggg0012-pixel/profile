$(function(){
  var $h1 = $(".bounce_title");

  // PORTFOLIO(텍스트)만 감싸서 글자 단위로 쪼개기, 영어 span은 그대로
  $h1.contents().filter(function(){
    return this.nodeType === 3 && $.trim(this.nodeValue) !== "";
  }).wrap('<em class="bounce_text"></em>');

  $h1.find(".bounce_text").lettering();

  var tl = new TimelineLite();
  tl.staggerFrom(".bounce_text [class*='char']", 1, {
    opacity: 0,
    ease: Elastic.easeOut,
    y: "100%"
  }, 0.05);
});