$(document).ready(function(){

    $(".accordion-title").click(function(){

        $(this).next(".accordion-content").slideToggle();

    });

    $(window).scroll(function(){

        let skillsTop = $("#skills").offset().top - 400;

        if($(window).scrollTop() > skillsTop){

            $(".html").animate({width:"85%"},1000);
            $(".css").animate({width:"70%"},1000);
            $(".js").animate({width:"60%"},1000);
            $(".python").animate({width:"75%"},1000);
            $(".c").animate({width:"70%"},1000);
            $(".cpp").animate({width:"60%"},1000);
            $(".mysql").animate({width:"50%"},1000);
            $(".git").animate({width:"20%"},1000);

        }

    });

    $("#darkModeToggle").click(function(){

        $("body").toggleClass("light-mode");

    });

});

const text = [

    "Étudiante en Science Informatique",

    "Passionnée par le Développement Web",

    "Future Développeuse & Cybersecurity Learner"

];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === text.length){

        count = 0;

    }

    currentText = text[count];

    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;

    if(letter.length === currentText.length){

        count++;
        index = 0;

    }

    setTimeout(type,150);

})();