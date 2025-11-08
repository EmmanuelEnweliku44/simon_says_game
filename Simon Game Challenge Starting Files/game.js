var buttonColours = ["red", "blue", "green", "yellow"];

var gamePattern = [];

var userClickedPattern = [];

// This keeps track of whether if the game has started or not, so you only call nextSequence() on the first keypress.
var started = false;

// Create a new variable called level and start at level 0.
var level = 0;

// Use document cause youre tryna target the entire keyboard to detect for which key was pressed.
$(document).keypress(function() {
    if(!started) {

        // Targets the h1's id and changes its text using .text( )
        // Then calls the nextSequence() function and changes the started variable to true
        $("#level-title").text("Level " + level);
        nextSequence();
        started = true;
    }
})

function nextSequence() {

    //Ensures the user's input is cleared after each level. Without it inputs stack across levels, which breaks logic.
    userClickedPattern = [];

    // Inside nextSequence(), increase the level by 1 every time nextSequence() is called.
    level++;

    // Inside nextSequence(), update the h1 with this change in the value of level.
    $("#level-title").text("Level " + level);

    /*
        (Math.random() * 4) this generates a random number from 0 to 2.9999.... and putting the function in Math.floor() makes it so the func generates a number from 0 to 3.
        Then, adding 1 generates a number from 1 to 4.
        var randomNumber = Math.floor(Math.random() * 4) + 1;
    */
   // Tryna generate 0 to 3
    var randomNumber = Math.floor(Math.random() * 4);

    var randomChosenColour = buttonColours[randomNumber];

    gamePattern.push(randomChosenColour);

    //Since they're both strings u can add em together
    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);

    playSound(randomChosenColour);
    /*
    // create a var that stores the sound of the random colour chosen, then plays it
    var audio = new Audio("sounds/" + randomChosenColour + ".mp3");
    audio.play();
    */
}

function checkAnswer(currentLevel) {
    // Write if statement inside checkAnswer() function to check if the most recent user answer is the same as the game pattern. If so then log "success", otherwise log "wrong".
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {

      console.log("success");

      // If the user got the most recent answer right in step 3, then check that they have finished their sequence with another if statement.
      if (userClickedPattern.length === gamePattern.length){

        // Call nextSequence() after a 1000 millisecond delay.
        setTimeout(function () {
          nextSequence();
        }, 1000);
      }

    } 
    else {
      console.log("wrong");
      
      // In the sounds folder, there is a sound called wrong.mp3, play this sound if the user got one of the answers wrong.
      playSound("wrong");
      
      // Apply the "game-over" class to the body of the website when the user gets one of the answers wrong and then remove it after 200 milliseconds.
      $("body").addClass("game-over");

      setTimeout(function() {
        $("body").removeClass("game-over");
      }, 200);
      
      // Change the h1 title to say "Game Over, Press Any Key to Restart" if the user got the answer wrong.
      $("#level-title").text("Game Over, Press Any Key to Restart");
      
      // Calls the startOver() function at the end if the user gets the sequence wrong.
      startOver();
    }
}

function startOver() {
    // Create a new variable called level and start at level 0.
    level = 0;

    gamePattern = [];

    // This keeps track of whether if the game has started or not, so you only call nextSequence() on the first keypress.
    started = false;
}

$(".btn").on("click", function() {

    var userChosenColour = $(this).attr("id");

    userClickedPattern.push(userChosenColour);

    playSound(userChosenColour);
    
    animatePress(userChosenColour);

    checkAnswer(userClickedPattern.length - 1);
});

function playSound(name) {

    // create a var that stores the sound of colour chosen via button click, then plays it
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

function animatePress(currentColour) {

    var activeBtn = $("#" + currentColour);

    activeBtn.addClass("pressed");

    setTimeout(function() {
        activeBtn.removeClass("pressed");
    }, 100);
}

/*
function makeSound(key) {

    switch(key) {
        case"red":
            var red = new Audio('./sounds/red.mp3');
            red.play();
            break;
        case"blue":
            var blue = new Audio('./sounds/blue.mp3');
            blue.play();
            break;
        case"green":
            var green = new Audio('./sounds/green.mp3');
            green.play();
            break;
        case"yellow":
            var yellow = new Audio('./sounds/yellow.mp3');
            yellow.play();
            break;

        default: console.log(key);
    }   
}
*/