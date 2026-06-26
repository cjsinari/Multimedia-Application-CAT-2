document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('wildlifeVideo');
    const videoWrapper = document.getElementById('videoWrapper');
    const toggleBtn = document.getElementById('videoToggleBtn');

    // Set initial button text based on video state
    toggleBtn.textContent = "Hide Video";

    // Dynamic Multi-function Button Logic (3 Marks)
    toggleBtn.addEventListener('click', () => {
        // If the video container is visible, hide it entirely
        if (!videoWrapper.classList.contains('hidden')) {
            video.pause(); // Pause the playback before hiding
            videoWrapper.classList.add('hidden');
            toggleBtn.textContent = "Show & Play Video";
        } 
        // If the video container is hidden, show it and play the video if not playing
        else {
            videoWrapper.classList.remove('hidden');
            toggleBtn.textContent = "Hide Video";
            
            // Play if it is not playing already
            if (video.paused) {
                video.play().catch(error => {
                    console.log("Autoplay blocked by browser policy. User interaction required.", error);
                });
            }
        }
    });
});