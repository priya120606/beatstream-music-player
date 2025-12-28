/**
 * BEATSTREAM CORE LOGIC
 * User: Priya
 */

// 1. Handle Sidebar Navigation "Pop" Effect
function showSection(sectionId) {
    // Remove active class from all items
    const navItems = document.querySelectorAll('.sidebar li');
    navItems.forEach(item => item.classList.remove('active'));

    // Add active class to the selected item
    const activeItem = document.getElementById('nav-' + sectionId);
    if (activeItem) {
        activeItem.classList.add('active');
    }
    console.log("BeatStream: Switched to " + sectionId);
}

// 2. Function to Update Player Bar and Play Song
function playSong(title, artist, imgPath) {
    // Update Text
    document.getElementById('foot-title').innerText = title;
    document.getElementById('foot-artist').innerText = artist;
    
    // Update Image
    const footerImg = document.getElementById('foot-img');
    footerImg.src = imgPath;
    
    // Fallback if image fails to load
    footerImg.onerror = () => { 
        footerImg.src = "https://via.placeholder.com/150"; 
    };

    // Change Play button to Pause
    document.getElementById('master-play').innerText = '⏸';
    
    // Simulate Progress
    document.getElementById('prog').style.width = "45%";
}

// 3. Dark/Light Mode Toggle
function toggleTheme() {
    const body = document.body;
    const themeBtn = document.getElementById('theme-toggle');
    
    if (body.getAttribute('data-theme') === 'light') {
        body.removeAttribute('data-theme');
        themeBtn.innerText = '☀️ Light Mode';
    } else {
        body.setAttribute('data-theme', 'light');
        themeBtn.innerText = '🌙 Dark Mode';
    }
}

// 4. Interactive Volume Bar Logic
const volBar = document.querySelector('.vol-bar');
const volFill = document.querySelector('.vol-fill');

if (volBar) {
    volBar.addEventListener('click', (e) => {
        const totalWidth = volBar.clientWidth;
        const clickX = e.offsetX;
        const volumePercent = (clickX / totalWidth) * 100;
        
        // Update the green fill width
        volFill.style.width = volumePercent + '%';
        console.log("Volume set to: " + Math.round(volumePercent) + "%");
    });
}
