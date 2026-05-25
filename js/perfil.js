const PRESET_AVATARS = [
    "../img/avatar1.png",
    "../img/avatar2.png",
    "../img/avatar3.png",
    "../img/avatar4.png",
    "../img/avatar5.png",
    "../img/avatar6.png",
    "../img/avatar7.png",
    "../img/avatar8.png",
    "../img/avatar9.png",
    "../img/avatar10.png",
    "../img/avatar11.png",
    "../img/avatar12.png",
    "../img/avatar13.png",
    "../img/avatar14.png",
    "../img/avatar15.png",
    "../img/avatar16.png",
    "../img/avatar17.png",
    "../img/avatar18.png",
    "../img/avatar19.png",
    "../img/avatar20.png",
   

    

];

function loadProfileState() {
    const xp     = parseInt(localStorage.getItem('kaizen_xp') || '0', 10);
    const gems   = parseInt(localStorage.getItem('kaizen_gems') || '0', 10);
    const streak = parseInt(localStorage.getItem('kaizen_streak') || '0', 10);
    const units  = JSON.parse(localStorage.getItem('kaizen_units_progress') || '{}');
    const history = JSON.parse(localStorage.getItem('kaizen_history') || '[]');
    const achievements = JSON.parse(localStorage.getItem('kaizen_achievements') || '[]');
    const currentUnit = parseInt(localStorage.getItem('kaizen_current_unit') || '1', 10);
    const name = localStorage.getItem('kaizen_username') || 'Aprendiz KAIZEN';
    const avatar = localStorage.getItem('kaizen_avatar') || null;
    const memberSince = localStorage.getItem('kaizen_member_since') ||
        new Date().toLocaleDateString('es-MX', { day:'2-digit', month:'short', year:'numeric' });

    localStorage.setItem('kaizen_member_since', memberSince);

    return { xp, gems, streak, units, history, achievements, currentUnit, name, avatar, memberSince };
}

let PROFILE = loadProfileState();

// ============================================================
// RENDER
// ============================================================
function renderProfileHeader() {
    document.getElementById('p-xp').textContent     = PROFILE.xp;
    document.getElementById('p-gems').textContent   = PROFILE.gems;
    document.getElementById('p-streak').textContent = PROFILE.streak;

    const level = calcLevelFromXP(PROFILE.xp);
    document.getElementById('profile-level-badge').textContent = `Nivel ${level}`;
    document.getElementById('member-since').textContent = `Miembro desde ${PROFILE.memberSince}`;

    const nameInput = document.getElementById('profile-name');
    nameInput.value = PROFILE.name;

    const avatarDiv = document.getElementById('profile-avatar');
    if (PROFILE.avatar) {
        avatarDiv.style.backgroundImage = `url(${PROFILE.avatar})`;
    } else {
        avatarDiv.style.backgroundImage = 'linear-gradient(135deg,#8B5CF6,#EC4899)';
    }
}

function calcLevelFromXP(xp) {
    if (xp < 100) return 1;
    if (xp < 250) return 2;
    if (xp < 500) return 3;
    if (xp < 800) return 4;
    if (xp < 1200) return 5;
    return 6;
}

function renderUnitProgress() {
    const container = document.getElementById('unit-progress-list');
    container.innerHTML = '';

    const unitsConfig = [
        { id: 1, title: 'Unidad 1 - Comunicación Básica', total: 8 },
        { id: 2, title: 'Unidad 2 - Conversación Intermedia', total: 8 },
        { id: 3, title: 'Unidad 3 - Expresión Avanzada', total: 8 }
    ];

    unitsConfig.forEach(u => {
        const uState = PROFILE.units[u.id] || { completed: [], unlocked: false };
        const done = (uState.completed || []).length;
        const pct = Math.round((done / u.total) * 100);

        const item = document.createElement('div');
        item.className = 'unit-progress-item';

        const statusSpan = document.createElement('span');
        statusSpan.className = 'unit-progress-status';

        if (!uState.unlocked && u.id !== 1) {
            statusSpan.textContent = 'Bloqueada';
            statusSpan.classList.add('locked');
        } else if (done === u.total) {
            statusSpan.textContent = 'Completada';
            statusSpan.classList.add('done');
        } else {
            statusSpan.textContent = 'En progreso';
            statusSpan.classList.add('active');
        }

        const header = document.createElement('div');
        header.className = 'unit-progress-header';
        const title = document.createElement('span');
        title.className = 'unit-progress-title';
        title.textContent = u.title;

        header.appendChild(title);
        header.appendChild(statusSpan);

        const sub = document.createElement('div');
        sub.className = 'unit-progress-sub';
        sub.textContent = `${done} de ${u.total} niveles completados`;

        const barWrap = document.createElement('div');
        barWrap.className = 'unit-progress-bar-wrap';
        const barFill = document.createElement('div');
        barFill.className = 'unit-progress-bar-fill';
        barFill.style.width = pct + '%';
        barWrap.appendChild(barFill);

        item.appendChild(header);
        item.appendChild(sub);
        item.appendChild(barWrap);

        container.appendChild(item);
    });
}

function renderAchievements() {
    const container = document.getElementById('achievements-list');
    container.innerHTML = '';

    const baseAchievements = [
        { key: 'Unidad 1 Completada', icon: '📘', desc: 'Completaste todos los niveles de la Unidad 1.' },
        { key: 'Unidad 2 Desbloqueada', icon: '🔓', desc: 'Desbloqueaste la Unidad 2.' },
        { key: 'Unidad 2 Completada', icon: '📗', desc: 'Completaste todos los niveles de la Unidad 2.' },
        { key: 'Unidad 3 Desbloqueada', icon: '🚀', desc: 'Desbloqueaste la Unidad 3.' },
        { key: 'Unidad 3 Completada', icon: '📙', desc: 'Completaste todos los niveles de la Unidad 3.' },
        { key: 'Racha de 7 días', icon: '🔥', desc: 'Mantén una racha de 7 días o más.' },
        { key: 'Aprendiz Constante', icon: '💎', desc: 'Alcanza al menos 500 XP.' }
    ];

    if (!PROFILE.achievements || PROFILE.achievements.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'history-empty';
        empty.textContent = 'Aún no has desbloqueado logros. ¡Sigue avanzando en las unidades!';
        container.appendChild(empty);
        return;
    }

    baseAchievements.forEach(a => {
        if (PROFILE.achievements.includes(a.key)) {
            const item = document.createElement('div');
            item.className = 'achievement-item';
            item.innerHTML = `
                <span class="achievement-icon">${a.icon}</span>
                <div class="achievement-text">
                    <div class="achievement-name">${a.key}</div>
                    <div class="achievement-desc">${a.desc}</div>
                </div>
            `;
            container.appendChild(item);
        }
    });
}

function renderHistory() {
    const container = document.getElementById('history-list');
    container.innerHTML = '';

    if (!PROFILE.history || PROFILE.history.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'history-empty';
        empty.textContent = 'Aún no has completado ningún ejercicio.';
        container.appendChild(empty);
        return;
    }

    PROFILE.history.forEach(h => {
        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `
            <div class="history-top">
                <span class="history-lesson">${h.lesson}</span>
                <span class="history-xp">+${h.xp} XP</span>
            </div>
            <span class="history-date">${h.date}</span>
        `;
        container.appendChild(item);
    });
}

// ============================================================
// NOMBRE Y AVATAR
// ============================================================
function setupNameEdit() {
    const input = document.getElementById('profile-name');
    const btn   = document.getElementById('profile-name-save');

    btn.addEventListener('click', () => {
        const val = input.value.trim() || 'Aprendiz KAIZEN';
        PROFILE.name = val;
        localStorage.setItem('kaizen_username', val);
        btn.textContent = 'Guardado';
        setTimeout(() => btn.textContent = 'Guardar', 1200);
    });
}

function setupAvatarUpload() {
    const input = document.getElementById('avatar-input');
    const avatarDiv = document.getElementById('profile-avatar');

    input.addEventListener('change', () => {
        const file = input.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = e => {
            const dataUrl = e.target.result;
            PROFILE.avatar = dataUrl;
            localStorage.setItem('kaizen_avatar', dataUrl);
            avatarDiv.style.backgroundImage = `url(${dataUrl})`;
        };
        reader.readAsDataURL(file);
    });
}

function renderAvatarCarousel() {
    const container = document.getElementById('avatar-carousel');
    container.innerHTML = "";

    PRESET_AVATARS.forEach(url => {
        const div = document.createElement('div');
        div.className = "avatar-option";
        div.style.backgroundImage = `url(${url})`;

        if (PROFILE.avatar === url) {
            div.classList.add("selected");
        }

        div.onclick = () => {
            PROFILE.avatar = url;
            localStorage.setItem('kaizen_avatar', url);

            document.getElementById('profile-avatar').style.backgroundImage = `url(${url})`;

            document.querySelectorAll('.avatar-option').forEach(a => a.classList.remove('selected'));
            div.classList.add('selected');
        };

        container.appendChild(div);
    });
}

function setupAvatarCarouselArrows() {
    const container = document.getElementById('avatar-carousel');
    const left = document.getElementById('avatar-left');
    const right = document.getElementById('avatar-right');

    left.addEventListener('click', () => {
        container.scrollBy({ left: -120, behavior: 'smooth' });
    });

    right.addEventListener('click', () => {
        container.scrollBy({ left: 120, behavior: 'smooth' });
    });
}

// ============================================================
// NAVEGAR A NIVELES
// ============================================================
function goToLevels() {
    window.location.href = 'niveles.html';
}       

// ============================================================
// INIT
// ============================================================
function initPerfil() {
    PROFILE = loadProfileState();
    renderProfileHeader();
    renderUnitProgress();
    renderAchievements();
    renderHistory();
    setupNameEdit();
    setupAvatarUpload();
    renderAvatarCarousel();
    setupAvatarCarouselArrows();
}

document.addEventListener('DOMContentLoaded', initPerfil);
