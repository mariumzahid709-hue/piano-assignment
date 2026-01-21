      const keys = document.querySelectorAll('.key');

        keys.forEach(key => {
            key.addEventListener('click', () => {
                playSample(key);
            });
        });

        function playSample(key) {
            const soundPath = key.getAttribute('data-sound');
            const audio = new Audio(soundPath);
            
           
            audio.currentTime = 0;
            audio.play();

           
        
        }