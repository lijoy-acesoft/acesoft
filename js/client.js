document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('logoSlider');
    const slide = slider.querySelector('.logo-slide');
  
    const logos = Array.from(slide.children);
    let scrollSpeed = 0.7;
  
    function scrollLogos() {
      slider.scrollLeft += scrollSpeed;
  

      const firstLogo = logos[0];
      if (slider.scrollLeft >= firstLogo.offsetWidth + 30) { 
        slider.scrollLeft -= firstLogo.offsetWidth + 30;
        slide.appendChild(firstLogo);
        logos.push(logos.shift()); 
      }
  
      requestAnimationFrame(scrollLogos);
    }
  
    scrollLogos();
  });
  