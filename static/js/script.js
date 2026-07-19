/* ===========================================
   ADVANCE HAPPY BIRTHDAY
   PART 1
===========================================*/


/* -------------------------------------------
   COUNTDOWN SETTINGS
--------------------------------------------*/

const birthday = new Date("August 21, 2026 00:00:00").getTime();

const quotes = [

    "❤️ Every second brings us closer to your special day.",

    "✨ A beautiful celebration is waiting for you.",

    "🎂 Happiness is counting down with every heartbeat.",

    "💜 Your smile deserves endless happiness.",

    "🌸 Stay Happy... Stay Blessed... Always."

];

let quoteIndex = 0;



/* -------------------------------------------
   SECRET LOGIN
--------------------------------------------*/

function checkSecret(){

    let name =
    document.getElementById("nameInput")
    .value
    .trim()
    .toLowerCase();

    let dob =
    document.getElementById("dobInput")
    .value
    .trim()
    .toLowerCase();


    let correctName="allA amihaM iramuK";

    let correctDOB="10028012";


    if(

        name===correctName &&

        dob===correctDOB

    ){

        unlockSuccess();

    }

    else{

        wrongAttempt();

    }

}



/* -------------------------------------------
   PAGE NAVIGATION
--------------------------------------------*/

function showPage(pageNumber){

    document.querySelectorAll(".page")

    .forEach(page=>{

        page.classList.remove("active");

    });


    document

    .getElementById("page"+pageNumber)

    .classList.add("active");

}



/* -------------------------------------------
   WRONG LOGIN
--------------------------------------------*/

function wrongAttempt(){

    let card=document.querySelector(".card");

    card.classList.add("shake");


    document.getElementById("message").innerHTML=

    "Oops 😜 Magic Door Is Locked...";


    document

    .getElementById("hintButton")

    .style.display="inline-block";


    let audio=

    document.getElementById("wrongAudio");

    audio.currentTime=0;

    audio.play();


    setTimeout(()=>{

        card.classList.remove("shake");

    },700);

}



/* -------------------------------------------
   HINT
--------------------------------------------*/

function showHint(){

    document

    .getElementById("hintBox")

    .style.display="block";

}



/* -------------------------------------------
   SUCCESS LOGIN
--------------------------------------------*/

function unlockSuccess(){

    document.getElementById("message").innerHTML=

    "✨ Magic Unlocked ❤️";


    let unlockAudio=

    document.getElementById("birthdayAudio");
    unlockAudio.currentTime=0;
    unlockAudio.play();
    unlockAudio.onended=function(){

        /* Open Page 2 */

        showPage(2);
        /* Show Loading */
        document
        .getElementById("loadingBox")
        .style.display="block";
        document
        .getElementById("birthdayContent")
        .style.display="none";
        /* Play Happy Birthday Song */
        let happySong=
        document.getElementById("happySong");
        happySong.currentTime=0;
        happySong.volume=0;
        happySong.loop = true;
happySong.play();

        /* Smooth Volume */

        let fade=

        setInterval(function(){

            if(happySong.volume<1){

                happySong.volume+=0.05;

            }

            else{

                clearInterval(fade);

            }

        },200);


        /* Reveal Birthday Card */

        setTimeout(function(){

            document

            .getElementById("loadingBox")

            .style.display="none";


            document

            .getElementById("birthdayContent")

            .style.display="block";

        },3000);

    };

}


/* ===========================================
   ADVANCE HAPPY BIRTHDAY
   PART 2
===========================================*/


/* -------------------------------------------
   CHANGE QUOTES
--------------------------------------------*/

function changeQuote(){

    document.getElementById("quoteBox").innerHTML=

    quotes[quoteIndex];

    quoteIndex++;

    if(quoteIndex>=quotes.length){

        quoteIndex=0;

    }

}


/* -------------------------------------------
   LIVE COUNTDOWN
--------------------------------------------*/

function updateCountdown(){

    let now=new Date().getTime();

    let distance=birthday-now;


    if(distance<=0){

        document.getElementById("days").innerHTML=0;

        document.getElementById("hours").innerHTML=0;

        document.getElementById("minutes").innerHTML=0;

        document.getElementById("seconds").innerHTML=0;

        document.getElementById("quoteBox").innerHTML=

        "🎉 Happy Birthday Pattuma ❤️";

        return;

    }


    let days=Math.floor(distance/(1000*60*60*24));

    let hours=Math.floor(

        (distance%(1000*60*60*24))

        /(1000*60*60)

    );

    let minutes=Math.floor(

        (distance%(1000*60*60))

        /(1000*60)

    );

    let seconds=Math.floor(

        (distance%(1000*60))

        /1000

    );


    document.getElementById("days").innerHTML=days;

    document.getElementById("hours").innerHTML=hours;

    document.getElementById("minutes").innerHTML=minutes;

    document.getElementById("seconds").innerHTML=seconds;

}



/* -------------------------------------------
   LIVE CLOCK
--------------------------------------------*/

function updateClock(){

    let now=new Date();

    document.getElementById("liveClock").innerHTML=

    now.toLocaleTimeString("en-IN",{

        hour:"2-digit",

        minute:"2-digit",

        second:"2-digit",

        hour12:true

    });


    document.getElementById("todayDate").innerHTML=

    now.toDateString();

}



/* -------------------------------------------
   START COUNTDOWN PAGE
--------------------------------------------*/

function startCountdown(){

    showPage(3);

}

/* -------------------------------------------
   LOGOUT
--------------------------------------------*/

function logoutUser(){

    let song=document.getElementById("happySong");

    if(song){
    song.loop = false;
    song.pause();
    song.currentTime = 0;
    song.load();
}


    let unlock=document.getElementById("birthdayAudio");

    if(unlock){

        unlock.pause();

        unlock.currentTime=0;

    }


    document.getElementById("loadingBox").style.display="block";

    document.getElementById("birthdayContent").style.display="none";


    document.getElementById("nameInput").value="";

    document.getElementById("dobInput").value="";

    document.getElementById("message").innerHTML="";


    document.getElementById("hintButton").style.display="none";

    document.getElementById("hintBox").style.display="none";


    showPage(1);

}



/* -------------------------------------------
   END JOURNEY
--------------------------------------------*/

function endJourney(){

    let song=document.getElementById("happySong");

if(song){
    song.loop = false;
    song.pause();
    song.currentTime = 0;
    song.load();
}

    document.body.innerHTML=`

    <div class="goodByeScreen">

        <h1>👋 Bye Pattuma 💜</h1>

        <h2>See You On</h2>

        <h1>🎂 21 August 🎂</h1>

        <p>

            Until then...Keep Smiling 😊
            Stay Happy ❤️
        </p>

        <div class="creatorSection">

    <h3>
        Made with ❤️
    </h3>

    <h2>
        Your Lovely Brother
    </h2>

    <h2>
        ~Lil_Vignesh~
    </h2>

    <img
        src="/static/images/vignesh.jpg"
        class="creatorImage">

    <p class="creatorQuote">
        "I'll see you on
        21 August 2026..." ❤️
    </p>

</div>

    </div>

    `;

}



/* -------------------------------------------
   PAGE 2 CARD ANIMATION
--------------------------------------------*/

document.addEventListener("DOMContentLoaded",function(){

    const card=document.querySelector(".birthdayCard");

    if(card){

        card.style.opacity="0";

        card.style.transform="translateY(40px)";

        setTimeout(()=>{

            card.style.transition="1s";

            card.style.opacity="1";

            card.style.transform="translateY(0px)";

        },300);

    }

});



/* -------------------------------------------
   START TIMERS
--------------------------------------------*/

setInterval(updateCountdown,1000);

setInterval(updateClock,1000);

setInterval(changeQuote,8000);


/* -------------------------------------------
   INITIAL LOAD
--------------------------------------------*/

updateCountdown();

updateClock();

changeQuote();
