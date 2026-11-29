const iosDisabled = true;
const iosFix = false;
const androidDisabled = true;
const androidFix = false;

function parallax(layer, speed, path) {
    $('.parallax-window.layer'+layer).parallax(
        {
            imageSrc: path, 
            speed: speed, 
            androidDisabled: androidDisabled, 
            androidFix: androidFix, 
            iosDisabled: iosDisabled, 
            iosFix: iosFix
        }
    );
}
    

if (typeof screen.orientation !== 'undefined') { 
    //we are on desktop
    parallax(5, 1, "textures/parallax/city/5.webp")
    parallax(4, 0.8, "textures/parallax/city/4.webp")
    parallax(3, 0.6, "textures/parallax/city/3.webp")
    parallax(2, 0.4, "textures/parallax/city/2.webp")
    parallax(1, 0.2, "textures/parallax/city/1.webp")

    jQuery(window).trigger('resize').trigger('scroll');
    
} else { 
    //we are on mobile
    $('main').style.background = "auto";
}