document.querySelector(".A").addEventListener("click", function() {
    let audio = new Audio("./Sounds/Bird.mp3");
    audio.play();
});
document.querySelector(".B").addEventListener("click", function() {
    let audio = new Audio("./Sounds/Cat.mp3");
    audio.play();
});
document.querySelector(".C").addEventListener("click", function() {
    let audio = new Audio("./Sounds/Lion.mp3");
    audio.play();
});
document.addEventListener("keydown", function(e) {
    switch (e.key) {
        case "a":
            let audioA = new Audio("./Sounds/Bird.mp3"); 
            audioA.play();
            break;
        case "b":
            let audioB = new Audio("./Sounds/Cat.mp3");
            audioB.play();
            break;
        case "c":
            let audioC = new Audio("/Sounds/Lion.mp3");
            audioC.play();
            break;
    }   
});

for (let i = 0; i < document.querySelectorAll("button").length; i++) {
    document.querySelectorAll("button")[i].addEventListener("keypress", function(e) {
        console.log(e);
    });
}

document.querySelector(".click").addEventListener("click", function() {
    document.querySelector("h1").style.color = "red";
});

document.addEventListener("keydown", function(event) {
    if (event.key === "h") {
        document.querySelector("h1").style.color = "red";
    }
}); 