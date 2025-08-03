var crsr= document.querySelector("#cursor")
var crsr2=document.querySelector("#cursor-blur")

document.addEventListener("mousemove",function(dets){
    // console.log("dets")
    crsr.style.left= dets.x+"px",
    crsr.style.top=dets.y+"px",
    crsr2.style.left= dets.x-200+"px"
    crsr2.style.top=dets.y-200+"px"
})

var h4all=document.querySelectorAll("#nav h4");

h4all.forEach(function(elem){
    
    elem.addEventListener("mouseenter",function(){
        // crsr.style.left= dets.x+30+"px";
        elem.style.color="#95C11E";
        crsr.style.scale=3;
        crsr.style.border="1px solid rgb(255, 255, 255)";
        crsr.style.backgroundColor="transparent";
    })
    elem.addEventListener("mouseleave",function(){
        // crsr.style.left= dets.x+"px";
        elem.style.color="white";
        crsr.style.scale=1;
        crsr.style.border="0px solid  #95C11E";
        crsr.style.backgroundColor="#95C11E ";
    })
})

gsap.to("#nav",{
    backgroundColor:"black",
    height:"120 px",
    duration:.5,
    scrollTrigger:{
        trigger:"#nav",
        scroller:"body",
        // markers:true,
        start:"top -10%",
        end:"top -11%",
        scrub:true
    }
})

gsap.to("#main",{
    backgroundColor:"black",
    scrollTrigger:{
        trigger:"#main",
        scroller:"body",
        // markers:true,
        start:"top -50%",
        end:"top -70%",
        scrub:2
    }
})

gsap.from("#about-us img, #about-in-us",{
    y:90,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#about-us",
        scroller:"body",
        // markers:true,
        start:"top 60%",
        end:"top 55%",
        scrub:3

    }
})
gsap.from(".card",{
    scale:.8,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:".card",
        scroller:"body",
        // markers:true,
        start:"top 70%",
        end:"top 65%",
        scrub:2
    }
})
gsap.from("#colon1",{
    y:-70,
    x:-70,
    scrollTrigger:{
        trigger:"#colon1",
        scroller:"body",
        start:"top 55%",
        end:"top 45%",
        scrub:4
    }
})
gsap.from("#colon2",{
    y:70,
    x:70,
    scrollTrigger:{
        trigger:"#colon2",
        scroller:"body",
        start:"top 55%",
        end:"top 45%",
        scrub:4
    }
})
