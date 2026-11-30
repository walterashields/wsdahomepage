/* WSDA Software Coach gallery: select a video, preserve existing GTM video listeners. */
(function(){
  'use strict';
  var video=document.getElementById('coach-featured-video');
  var strip=document.getElementById('coach-gallery-strip');
  if(!video||!strip)return;
  var buttons=Array.prototype.slice.call(strip.querySelectorAll('.coach-video-choice'));
  var title=document.getElementById('coach-video-title');
  var app=document.getElementById('coach-video-app');
  buttons.forEach(function(button,index){
    button.addEventListener('click',function(){
      if(button.classList.contains('is-selected'))return;
      video.pause();
      video.removeAttribute('src');
      video.querySelector('source').src='/assets/software-coach/videos/'+button.dataset.src;
      video.poster='/assets/software-coach/videos/'+button.dataset.poster;
      video.dataset.videoId=button.dataset.id;
      video.dataset.videoTitle=button.dataset.title;
      video.dataset.videoApp=button.dataset.app;
      video.load();
      buttons.forEach(function(b){b.classList.remove('is-selected');b.setAttribute('aria-pressed','false');});
      button.classList.add('is-selected');button.setAttribute('aria-pressed','true');
      title.textContent=button.dataset.title;
      app.textContent=button.dataset.app+' · '+(index+1)+' of '+buttons.length;
      /* Selection does not autoplay: visitor controls playback. */
    });
  });
  function advance(direction) {
    var current = buttons.findIndex(function(b) {
      return b.classList.contains('is-selected');
    });
    var next = (current + direction + buttons.length) % buttons.length;
    buttons[next].click();
    buttons[next].scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest'
    });
  }

  document.getElementById('coach-gallery-prev').addEventListener('click', function() {
    advance(-1);
  });

  document.getElementById('coach-gallery-next').addEventListener('click', function() {
    advance(1);
  });

  /* Correct analytics for the currently selected video, even after switching. */
  var played={},completed={};
  video.addEventListener('play',function(){
    var id=video.dataset.videoId;
    if(played[id])return;played[id]=true;
    window.dataLayer=window.dataLayer||[];
    window.dataLayer.push({event:'coach_gallery_video_play',video_id:id,video_title:video.dataset.videoTitle,video_app:video.dataset.videoApp,video_location:'gallery'});
  });
  video.addEventListener('ended',function(){
    var id=video.dataset.videoId;
    if(completed[id])return;completed[id]=true;
    window.dataLayer=window.dataLayer||[];
    window.dataLayer.push({event:'coach_gallery_video_complete',video_id:id,video_title:video.dataset.videoTitle,video_app:video.dataset.videoApp,video_location:'gallery'});
  });
})();
