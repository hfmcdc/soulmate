// Register GSAP plugins
gsap.registerPlugin(TextPlugin);

// Elements
const bgm = document.getElementById('bgm');
const voiceover = document.getElementById('voiceover');

const sceneStart = document.getElementById('scene-start');
const scene1 = document.getElementById('scene-1');
const scene2 = document.getElementById('scene-2');
const scene3 = document.getElementById('scene-3');
const sceneFinal = document.getElementById('scene-final');
const sceneFarewell = document.getElementById('scene-farewell');

const btnStart = document.getElementById('btn-start');
const btnContinue1 = document.getElementById('btn-continue-1');
const btnContinue2 = document.getElementById('btn-continue-2');
const btnFinish = document.getElementById('btn-finish');

const countdownNumber = document.getElementById('countdown-number');
const speechText = document.getElementById('speech-text');

// State
let audioUnlocked = false;

// Helpers
function switchScene(fromScene, toScene, onComplete) {
    gsap.to(fromScene, {
        opacity: 0,
        duration: 1,
        onComplete: () => {
            fromScene.style.display = 'none';
            toScene.style.display = 'flex';
            toScene.style.opacity = 0;
            gsap.to(toScene, {
                opacity: 1,
                duration: 1,
                onComplete: onComplete
            });
        }
    });
}

function fireConfetti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Start Button Click
btnStart.addEventListener('click', () => {
    // Unlock Audio
    if (!audioUnlocked) {
        bgm.volume = 0.5;
        bgm.play().catch(e => console.log("Audio play blocked", e));
        audioUnlocked = true;
    }
    
    switchScene(sceneStart, scene1, runCountdown);
});

// Scene 1: Countdown
function runCountdown() {
    let count = 5;
    countdownNumber.innerText = count;
    
    const tl = gsap.timeline();
    
    for(let i = 5; i > 0; i--) {
        tl.fromTo(countdownNumber, 
            { scale: 0.5, opacity: 0 }, 
            { scale: 1.2, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
        )
        .to(countdownNumber, { scale: 1, duration: 0.1 })
        .to(countdownNumber, { opacity: 0, scale: 1.5, duration: 0.4, ease: "power1.in" }, "+=0.1")
        .call(() => {
            if(i > 1) {
                count--;
                countdownNumber.innerText = count;
            }
        });
    }
    
    tl.call(() => {
        switchScene(scene1, scene2, runReveal);
    });
}

// Scene 2: Reveal
function runReveal() {
    // Confetti
    fireConfetti();
    
    const revealText = document.querySelector('.reveal-text');
    revealText.innerHTML = ""; // Clear for typing effect or fade
    
    const tl = gsap.timeline();
    
    tl.fromTo(revealText, 
        { opacity: 0, scale: 0.8, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 2, ease: "power3.out" }
    );
    
    // Typewriter effect using TextPlugin
    tl.to(revealText, {
        text: "Happy Wedding Anniversary<br>Appa & Amma ❤️",
        duration: 3,
        ease: "none"
    }, "-=1.5");
    
    // Show continue button
    tl.to(btnContinue1, {
        autoAlpha: 1,
        y: -10,
        duration: 1,
        ease: "power2.out",
        pointerEvents: "auto"
    }, "+=2");
}

// Continue Button 1
btnContinue1.addEventListener('click', () => {
    switchScene(scene2, scene3, runEmotionalMessage);
});

// Scene 3: Emotional Message
function runEmotionalMessage() {
    // Play voiceover
    voiceover.volume = 0.8;
    voiceover.play().catch(e => console.log("Voiceover play blocked", e));
    
    // Sync slight avatar animation
    gsap.to('#anime-speaker', {
        y: -5,
        rotation: 1,
        yoyo: true,
        repeat: -1,
        duration: 2,
        ease: "sine.inOut"
    });
    
    // Heartfelt Speech Text
    const speech = "To the most wonderful parents in the world... Today is a special day. We wanted to take a moment to celebrate the beautiful love you share. Your bond has always been the light guiding our family.";
    
    gsap.to(speechText, {
        text: speech,
        duration: 8,
        ease: "none",
        onComplete: () => {
            // Stop talking animation
            gsap.killTweensOf('#anime-speaker');
            gsap.to('#anime-speaker', { y: 0, rotation: 0, duration: 1 });
            
            // Show Next Button
            gsap.to(btnContinue2, {
                autoAlpha: 1,
                y: -10,
                duration: 1,
                delay: 1,
                ease: "power2.out",
                pointerEvents: "auto"
            });
        }
    });
}

// Continue Button 2
btnContinue2.addEventListener('click', () => {
    switchScene(scene3, sceneFinal, runFinalScene);
});

// Final Scene
function runFinalScene() {
    const tl = gsap.timeline();
    
    tl.fromTo('.family-img', 
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 2, ease: "power3.out" }
    )
    .fromTo('.final-message',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.5 },
        "-=0.5"
    )
    .fromTo('.signature',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 1 },
        "+=0.5"
    )
    .to(btnFinish, {
        autoAlpha: 1,
        y: -10,
        duration: 1,
        pointerEvents: "auto"
    }, "+=1");
}

// Finish Button Click
btnFinish.addEventListener('click', () => {
    // Fade out bgm slowly
    gsap.to(bgm, { volume: 0, duration: 4 });
    
    switchScene(sceneFinal, sceneFarewell, () => {
        gsap.to('.farewell-content h2', {
            opacity: 0,
            duration: 3,
            delay: 3,
            onComplete: () => {
                // Completely black screen
                gsap.to('body', { backgroundColor: '#000', duration: 2 });
            }
        });
    });
});
