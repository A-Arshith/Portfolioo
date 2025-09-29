function showMessage() {
  const main = document.querySelector('main');
  const message = document.createElement('p');
  message.textContent = "Hello,! Your website is alive 🎉";
  message.style.opacity = 0;
  message.style.transition = "opacity 1s ease-in-out, transform 1s ease-in-out";
  message.style.transform = "scale(0.8)";
  message.style.fontSize = "20px";
  message.style.fontWeight = "bold";
  message.style.color = "#ff6b6b";
  message.style.textAlign = "center";
  message.style.marginTop = "20px";
  main.appendChild(message);
  setTimeout(() => {
    message.style.opacity = 1;
    message.style.transform = "scale(1)";
  }, 10);
  setTimeout(() => {
    message.style.opacity = 0;
    message.style.transform = "scale(0.8)";
    setTimeout(() => {
      main.removeChild(message);
    }, 1000);
  }, 3000);
}

function createBubbles() {
  const body = document.body;
  const numberOfBubbles = 30; // Number of bubbles to create

  for (let i = 0; i < numberOfBubbles; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');

    // Random position from left
    const leftPos = Math.random() * 100;
    bubble.style.left = leftPos + '%';

    // Random size between 10px and 30px
    const size = Math.random() * 20 + 10;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';

    // Random animation duration between 4s and 8s
    const duration = Math.random() * 4 + 4;
    bubble.style.animationDuration = duration + 's';

    // Random delay between 0 and 2s
    const delay = Math.random() * 2;
    bubble.style.animationDelay = delay + 's';

    // Slight horizontal sway using CSS custom property
    const sway = Math.random() * 20 - 10; // -10 to 10
    bubble.style.setProperty('--sway', sway + 'px');

    body.appendChild(bubble);
  }
}

// Start bubble animation when the page loads
document.addEventListener('DOMContentLoaded', createBubbles);
