
var timeout;


const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

function skewCircleMouseFollower(){
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;

    window.addEventListener("mousemove", (e)=>{
        clearTimeout(timeout);

        xscale = gsap.utils.clamp(.8, 1.2, e.clientX - xprev);
        yscale = gsap.utils.clamp(.8, 1.2, e.clientY - yprev);

        xprev = e.clientX;
        yprev = e.clientY;

        circileMouseFollower(xscale, yscale);

        timeout = setTimeout(() => {
            document.querySelector("#minicircle").style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(1, 1)`;
        }, 100);
 
    });

}

function circileMouseFollower(xscale, yscale){
    window.addEventListener("mousemove", (e)=>{
        document.querySelector("#minicircle").style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(${xscale}, ${yscale})`;
    });
}

function firstPageAnim(){
    var tl = gsap.timeline();

    tl.from("#nav", {
        y:'-10',
        opacity:0,
        duration:1.5,
        ease: Expo.easeInOut
    })

    .to(".boundingelem", {
        y:0,
        duration:2,
        delay:-1,
        stagger:.2,
        ease: Expo.easeInOut
    })

    .from("#herofooter", {
        y:-10,
        opacity:0,
        duration:1.5,
        delay:-1,
        ease: Expo.easeInOut
    })
}

skewCircleMouseFollower();
circileMouseFollower();
firstPageAnim();