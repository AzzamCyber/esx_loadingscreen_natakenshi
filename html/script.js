window.addEventListener('message', function(event) {
    const data = event.data;

    if (data.action === 'show') {
        document.getElementById('container').style.display = 'flex';
        // Request current video from server immediately upon showing
        fetch(`https://${GetParentResourceName()}/requestCurrentVideo`, {
            method: 'POST',
            body: JSON.stringify({})
        }).then(resp => resp.json()).then(resp => {
            if(resp && resp.url) {
                updateVideo(resp.url);
            }
        });
    } 
    else if (data.action === 'hide') {
        document.getElementById('container').style.display = 'none';
    }
    else if (data.action === 'setVideo') {
        updateVideo(data.url);
    }
});

function updateVideo(url) {
    const iframe = document.getElementById('bg-video');
    if (url && url.trim() !== "") {
        // Check if it's a standard YouTube watch URL and convert to embed URL for better control
        let embedUrl = url;
        
        // Basic regex to transform standard URL to embed if needed
        // e.g. https://www.youtube.com/watch?v=VIDEO_ID -> https://www.youtube.com/embed/VIDEO_ID
        if (url.includes('youtube.com/watch?v=')) {
            const videoId = url.split('v=')[1].split('&')[0];
            embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&mute=1&loop=1&playlist=${videoId}`;
        } else if (url.includes('youtu.be/')) {
            const videoId = url.split('youtu.be/')[1].split('?')[0];
            embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&mute=1&loop=1&playlist=${videoId}`;
        } else if (!url.includes('youtube.com/embed')) {
            // If it's a direct link or another format, just use it, but might not work well with restrictions
            embedUrl = url;
        }

        iframe.src = embedUrl;
        iframe.style.opacity = "0.6";
    } else {
        iframe.src = "";
        iframe.style.opacity = "0";
    }
}

// Key Listener for Admin Panel (F2)
document.onkeydown = function(e) {
    if (e.key === 'F2') { // F2 key code
        toggleAdminPanel();
    }
};

function toggleAdminPanel() {
    const panel = document.getElementById('admin-panel');
    if (panel.classList.contains('hidden')) {
        panel.classList.remove('hidden');
        document.getElementById('video-input').focus();
    } else {
        panel.classList.add('hidden');
    }
}

// Button Listeners
document.getElementById('btn-submit').addEventListener('click', function() {
    const url = document.getElementById('video-input').value;
    if (!url) return;

    const btn = this;
    const status = document.getElementById('status-msg');
    
    btn.disabled = true;
    btn.innerText = "Sending...";
    status.innerText = "Processing request...";

    fetch(`https://${GetParentResourceName()}/submitForm`, {
        method: 'POST',
        body: JSON.stringify({ videoUrl: url })
    }).then(() => {
        btn.disabled = false;
        btn.innerText = "Update Video";
        document.getElementById('video-input').value = "";
        status.innerText = "Request sent to server.";
        setTimeout(() => { status.innerText = ""; }, 2000);
    });
});

document.getElementById('btn-close').addEventListener('click', function() {
    toggleAdminPanel();
});
</parameter>
</function>