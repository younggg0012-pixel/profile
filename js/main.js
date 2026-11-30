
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


  //모바일 새창에 센터에 띄우기
  function openPopupCenter(url, title, w, h) {
    // 사용자의 모니터 화면 크기를 가져옴
    const dualScreenLeft = window.screenLeft !== undefined ? window.screenLeft : window.screenX;
    const dualScreenTop = window.screenTop !== undefined ? window.screenTop : window.screenY;

    const width = window.innerWidth ? window.innerWidth : document.documentElement.clientWidth ? document.documentElement.clientWidth : screen.width;
    const height = window.innerHeight ? window.innerHeight : document.documentElement.clientHeight ? document.documentElement.clientHeight : screen.height;

    // 중앙 좌표 계산
    const systemZoom = width / window.screen.availWidth;
    const left = (width - w) / 2 / systemZoom + dualScreenLeft;
    const top = (height - h) / 2 / systemZoom + dualScreenTop;
    
    // 새 창 열기
    const newWindow = window.open(url, title, `width=${w},height=${h},top=${top},left=${left},scrollbars=yes,resizable=yes`);

    if (window.focus) newWindow.focus();
}