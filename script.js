const API_URL = 'http://127.0.0.1:8000'; 

// DOM Elements
const appContainer = document.getElementById('appContainer');
const tabButtons = document.querySelectorAll('.tab-btn');
const headerBrandSvg = document.getElementById('headerBrandSvg');
const brandTitle = document.getElementById('brandTitle');
const brandSubtitle = document.getElementById('brandSubtitle');
const statusPill = document.getElementById('statusPill');
const urlInput = document.getElementById('urlInput');
const clearBtn = document.getElementById('clearBtn');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const cancelBtn = document.getElementById('cancelBtn');
const folderBtn = document.getElementById('folderBtn');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const qualitySelect = document.getElementById('qualitySelect');
const formatSelect = document.getElementById('formatSelect');
const videoTitle = document.getElementById('videoTitle');
const videoAuthor = document.getElementById('videoAuthor');
const durationBadge = document.getElementById('durationBadge');
const watermarkBadge = document.getElementById('watermarkBadge');
const platformTag = document.getElementById('platformTag');
const thumbnailPlaceholder = document.getElementById('thumbnailPlaceholder');
const authorAvatar = document.getElementById('authorAvatar');

// Platform Configs
const PLATFORMS = {
    youtube: {
        name: 'YouTube',
        title: 'YouTube Saver',
        subtitle: 'Téléchargement ultra-rapide en HD',
        placeholder: 'Collez le lien YouTube ici...',
        defaultUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        svgPath: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
        qualities: [
            { value: '1080p', label: 'Vidéo MP4 (1080p HD)' },
            { value: '720p', label: 'Vidéo MP4 (720p HD)' },
            { value: '480p', label: 'Vidéo MP4 (480p SD)' },
            { value: '360p', label: 'Vidéo MP4 (360p)' }
        ],
        formats: [
            { value: 'mp4', label: 'Format : MP4' },
            { value: 'mp3', label: 'Audio : MP3 (320kbps)' },
            { value: 'webm', label: 'Format : WEBM' }
        ],
        sample: {
            title: 'lofi hip hop radio - beats to relax/study to ☕️',
            author: 'Lofi Girl',
            duration: '3:32',
            badge: 'HD 1080p',
            avatarBg: '#ff0000'
        }
    },
    tiktok: {
        name: 'TikTok',
        title: 'TikTok Downloader',
        subtitle: 'Sans filigrane en haute définition',
        placeholder: 'Collez le lien TikTok ici...',
        defaultUrl: 'https://www.tiktok.com/@zachking/video/71234567890',
        svgPath: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
        qualities: [
            { value: 'nowatermark-hd', label: 'Sans Filigrane (HD MP4)' },
            { value: 'nowatermark', label: 'Sans Filigrane (SD MP4)' },
            { value: 'watermark', label: 'Vidéo Originale (Avec Filigrane)' },
            { value: 'audio', label: 'Audio Seul (MP3 Extrait)' }
        ],
        formats: [
            { value: 'mp4', label: 'Format : MP4' },
            { value: 'mp3', label: 'Audio : MP3' }
        ],
        sample: {
            title: 'Magic illusions & creative transitions 🪄✨ #creative',
            author: '@zachking',
            duration: '0:38',
            badge: 'Sans filigrane HD',
            avatarBg: '#fe2c55'
        }
    },
    facebook: {
        name: 'Facebook',
        title: 'Facebook Saver',
        subtitle: 'Vidéos, Reels & Watch en HD',
        placeholder: 'Collez le lien Facebook ici...',
        defaultUrl: 'https://www.facebook.com/watch/?v=10158291823901234',
        svgPath: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
        qualities: [
            { value: 'hd', label: 'Vidéo HD (1080p / 720p)' },
            { value: 'sd', label: 'Vidéo SD (Standard 480p)' },
            { value: 'audio', label: 'Audio Seul (MP3)' }
        ],
        formats: [
            { value: 'mp4', label: 'Format : MP4' },
            { value: 'mp3', label: 'Audio : MP3' }
        ],
        sample: {
            title: 'Incredible Nature Documentary: Secrets of the Ocean 🌊',
            author: 'National Geographic',
            duration: '4:15',
            badge: 'HD Meta 1080p',
            avatarBg: '#1877f2'
        }
    }
};

let currentPlatform = 'youtube';
let currentTaskId = null;
let progressInterval = null;
let isPaused = false;

// Update UI according to selected platform
function setPlatform(platformKey, preserveUrl = false) {
    if (!PLATFORMS[platformKey]) return;
    currentPlatform = platformKey;
    const config = PLATFORMS[platformKey];

    // Theme Attribute
    appContainer.setAttribute('data-theme', platformKey);

    // Update Tabs
    tabButtons.forEach(btn => {
        const isActive = btn.getAttribute('data-platform') === platformKey;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    // Update Header
    headerBrandSvg.querySelector('path').setAttribute('d', config.svgPath);
    brandTitle.textContent = config.title;
    brandSubtitle.textContent = config.subtitle;

    // Update Input
    urlInput.placeholder = config.placeholder;
    if (!preserveUrl) {
        urlInput.value = config.defaultUrl;
    }
    toggleClearButton();

    // Update Options Selectors
    updateSelectOptions(qualitySelect, config.qualities);
    updateSelectOptions(formatSelect, config.formats);

    // Update Preview Sample Data
    videoTitle.textContent = config.sample.title;
    videoAuthor.textContent = config.sample.author;
    durationBadge.textContent = config.sample.duration;
    watermarkBadge.textContent = config.sample.badge;
    platformTag.textContent = config.name;
    authorAvatar.style.backgroundColor = config.sample.avatarBg;
    thumbnailPlaceholder.style.backgroundImage = 'none';
}

function updateSelectOptions(selectElement, optionsList) {
    selectElement.innerHTML = '';
    optionsList.forEach(opt => {
        const optionEl = document.createElement('option');
        optionEl.value = opt.value;
        optionEl.textContent = opt.label;
        selectElement.appendChild(optionEl);
    });
}

// Auto-detect platform from URL input
function detectPlatform(url) {
    const cleanUrl = url.toLowerCase().trim();
    if (/youtube\.com|youtu\.be/.test(cleanUrl)) {
        return 'youtube';
    } else if (/tiktok\.com|douyin\.com/.test(cleanUrl)) {
        return 'tiktok';
    } else if (/facebook\.com|fb\.watch|fb\.com/.test(cleanUrl)) {
        return 'facebook';
    }
    return null;
}

// Toggle Clear Button
function toggleClearButton() {
    clearBtn.style.display = urlInput.value.trim().length > 0 ? 'flex' : 'none';
}

// Fetch Video Information from Backend
async function fetchVideoInfo() {
    const url = urlInput.value.trim();
    if (!url) return;

    const detected = detectPlatform(url);
    if (detected && detected !== currentPlatform) {
        setPlatform(detected, true);
    }

    try {
        statusPill.textContent = 'Recherche...';
        const response = await fetch(`${API_URL}/api/video-info`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url, platform: currentPlatform })
        });

        if (!response.ok) throw new Error('Impossible de récupérer les infos');

        const data = await response.json();
        if (data.title) videoTitle.textContent = data.title;
        if (data.author) videoAuthor.textContent = data.author;
        if (data.duration) durationBadge.textContent = data.duration;
        
        if (data.thumbnail) {
            thumbnailPlaceholder.style.backgroundImage = `url(${data.thumbnail})`;
            thumbnailPlaceholder.style.backgroundSize = 'cover';
            thumbnailPlaceholder.style.backgroundPosition = 'center';
        }
        statusPill.textContent = 'Prêt';
        statusPill.className = 'status-pill';
    } catch (error) {
        console.warn('Impossible de récupérer les informations vidéo:', error.message);
        statusPill.textContent = 'Infos indisponibles';
        statusPill.className = 'status-pill';
    }
}

async function checkApiConnection() {
    try {
        const response = await fetch(`${API_URL}/api/health`);
        if (!response.ok) throw new Error('API indisponible');
        statusPill.textContent = 'API connectée';
        statusPill.className = 'status-pill';
    } catch (error) {
        console.warn('Connexion à l’API impossible:', error.message);
        statusPill.textContent = 'API hors ligne';
        statusPill.className = 'status-pill';
    }
}

// Start Download
async function startDownload() {
    if (statusPill.classList.contains('downloading')) return;
    const url = urlInput.value.trim();
    if (!url) {
        alert('Veuillez entrer une URL valide');
        urlInput.focus();
        return;
    }

    currentTaskId = null;
    if (progressInterval) clearInterval(progressInterval);
    const quality = qualitySelect.value;
    const format = formatSelect.value;

    statusPill.textContent = 'Téléchargement...';
    statusPill.className = 'status-pill downloading';
    progressText.textContent = '0%';
    progressText.style.color = 'var(--text-muted)';
    progressBar.style.width = '0%';
    isPaused = false;

    try {
        const response = await fetch(`${API_URL}/api/download`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url, quality, format, platform: currentPlatform })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.detail || 'Le serveur a refusé le téléchargement.');
        if (!data.task_id) throw new Error('Le serveur n’a pas retourné de tâche de téléchargement.');
        currentTaskId = data.task_id;
        startProgressTracking();
    } catch (error) {
        currentTaskId = null;
        if (progressInterval) clearInterval(progressInterval);
        statusPill.textContent = 'Erreur';
        statusPill.className = 'status-pill';
        progressText.textContent = 'Erreur';
        progressText.style.color = 'var(--danger)';
        alert(error.message || 'Impossible de contacter le serveur.');
    }
}

// Tracking Real Backend Progress
function startProgressTracking() {
    if (progressInterval) clearInterval(progressInterval);

    progressInterval = setInterval(async () => {
        if (!currentTaskId || isPaused) return;

        try {
            const response = await fetch(`${API_URL}/api/progress/${currentTaskId}`);
            if (!response.ok) throw new Error('Impossible de suivre le téléchargement.');
            const data = await response.json();

            progressBar.style.width = data.progress + '%';
            progressText.textContent = data.progress + '%';

            if (data.status === 'completed') {
                clearInterval(progressInterval);
                progressText.textContent = 'Terminé!';
                progressText.style.color = 'var(--success)';
                statusPill.textContent = 'Terminé !';
                statusPill.className = 'status-pill completed';
                downloadFile();
            } else if (data.status === 'error') {
                clearInterval(progressInterval);
                progressText.textContent = 'Erreur';
                progressText.style.color = 'var(--danger)';
                statusPill.textContent = 'Erreur';
                statusPill.className = 'status-pill';
                currentTaskId = null;
                alert('Erreur: ' + data.error);
            }
        } catch (error) {
            console.error('Erreur de suivi:', error);
        }
    }, 500);
}

// Download File from Server
function downloadFile() {
    if (currentTaskId) {
        window.location.href = `${API_URL}/api/download/${currentTaskId}/file`;
    } else {
        alert('Aucun fichier prêt à télécharger.');
    }
}

// Pause / Resume Download
async function togglePause() {
    if (!currentTaskId || (!isPaused && !statusPill.classList.contains('downloading'))) return;
    const shouldPause = !isPaused;

    try {
        const response = await fetch(`${API_URL}/api/download/${currentTaskId}/pause`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ paused: shouldPause })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.detail || 'Impossible de modifier la pause.');

        isPaused = shouldPause;
        if (isPaused) {
            statusPill.textContent = 'En pause';
            statusPill.className = 'status-pill';
            pauseBtn.style.color = 'var(--primary)';
            pauseBtn.style.borderColor = 'var(--primary)';
        } else {
            statusPill.textContent = 'Téléchargement...';
            statusPill.className = 'status-pill downloading';
            pauseBtn.style.color = '';
            pauseBtn.style.borderColor = '';
        }
    } catch (error) {
        alert(error.message || 'Impossible de modifier la pause.');
    }
}

// Cancel Download
async function cancelDownload() {
    if (currentTaskId && (statusPill.classList.contains('downloading') || isPaused)) {
        try {
            const response = await fetch(`${API_URL}/api/download/${currentTaskId}`, { method: 'DELETE' });
            const data = await response.json();
            if (!response.ok) throw new Error(data.detail || 'Impossible d’annuler le téléchargement.');
        } catch (error) {
            alert(error.message || 'Impossible d’annuler le téléchargement.');
            return;
        }
    }

    if (progressInterval) clearInterval(progressInterval);
    currentTaskId = null;
    isPaused = false;
    progressBar.style.width = '0%';
    progressText.textContent = '0%';
    progressText.style.color = 'var(--text-muted)';
    statusPill.textContent = 'Annulé';
    statusPill.className = 'status-pill';
    pauseBtn.style.color = '';
    pauseBtn.style.borderColor = '';

    setTimeout(() => {
        statusPill.textContent = 'Prêt';
    }, 2000);
}

// Event Listeners
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const platform = btn.getAttribute('data-platform');
        setPlatform(platform);
    });
});

urlInput.addEventListener('input', () => {
    toggleClearButton();
    const detected = detectPlatform(urlInput.value);
    if (detected && detected !== currentPlatform) {
        setPlatform(detected, true);
    }
});

urlInput.addEventListener('paste', () => {
    setTimeout(() => {
        toggleClearButton();
        const detected = detectPlatform(urlInput.value);
        if (detected && detected !== currentPlatform) {
            setPlatform(detected, true);
        }
        fetchVideoInfo();
    }, 50);
});

urlInput.addEventListener('blur', fetchVideoInfo);

clearBtn.addEventListener('click', () => {
    urlInput.value = '';
    toggleClearButton();
    urlInput.focus();
});

startBtn.addEventListener('click', startDownload);
pauseBtn.addEventListener('click', togglePause);
cancelBtn.addEventListener('click', cancelDownload);
folderBtn.addEventListener('click', downloadFile);

// Initialize with default platform
setPlatform('youtube');
toggleClearButton();
checkApiConnection();
