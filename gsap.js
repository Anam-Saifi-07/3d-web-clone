gsap.to(" #page2 #scroller",{
    transform:"translateX(-215%)",
    scrollTrigger:{
        trigger:"#page2",
        scroller:"body",
        // markers:true,
        start:"top 0%",
        end:"top -100%",
        scrub:3,
        pin:true
    }

})
