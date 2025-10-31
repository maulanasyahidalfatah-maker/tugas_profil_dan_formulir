document.addEventListener('DOMContentLoaded', () => {
    const phoenixLogo = document.getElementById('phoenix-animated-logo');
    const sportsCarImg = document.getElementById('sports-car-visual');

    if (phoenixLogo && sportsCarImg) {
        const styleSheet = document.createElement('style');
        styleSheet.type = 'text/css';
        styleSheet.innerText = `
            @keyframes phoenixOrbit {
                0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); opacity: 1; }
                25% { transform: translate(-100%, -70%) rotate(90deg) scale(1.1); opacity: 1; }
                50% { transform: translate(-50%, 0%) rotate(180deg) scale(0.9); opacity: 1; }
                75% { transform: translate(0%, -70%) rotate(270deg) scale(1.1); opacity: 1; }
                100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(styleSheet);

        phoenixLogo.style.animation = 'phoenixOrbit 15s linear infinite forwards';

        let animationCount = 0;
        const maxAnimationLoops = 2;

        phoenixLogo.addEventListener('animationiteration', () => {
            animationCount++;
            if (animationCount >= maxAnimationLoops) {
                phoenixLogo.style.animation = 'phoenixOrbit 15s linear forwards';
                phoenixLogo.style.opacity = '0';
                phoenixLogo.style.transition = 'opacity 1s ease-out';

                setTimeout(() => {
                    phoenixLogo.classList.add('hidden');
                    sportsCarImg.classList.remove('hidden');
                    sportsCarImg.classList.add('visible');
                }, 1000);
            }
        });
    }
});
