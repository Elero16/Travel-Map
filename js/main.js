// Информация о городах
const citiesData = {
    paris: {
        name: "Париж, Франция",
        description: "Мой первый настоящий визит в Старый Свет. Париж очаровал меня с первых минут - от величественной Эйфелевой башни до уютных кафе на берегу Сены. Я провел здесь неделю, исследуя Лувр, Нотр-Дам и Монмартр.",
        images: [
            "https://placehold.co/200x150/e74c3c/ffffff?text=Эйфелева+башня",
            "https://placehold.co/200x150/e74c3c/ffffff?text=Лувр",
            "https://placehold.co/200x150/e74c3c/ffffff?text=Сена"
        ],
        year: "2020",
        days: "7 дней"
    },
    tokyo: {
        name: "Токио, Япония",
        description: "Токио стал для меня открытием совершенно нового мира. Здесь я впервые почувствовал, насколько разной может быть культура. От традиционных храмов до небоскребов Шибуи - каждый день приносил новые впечатления.",
        images: [
            "https://placehold.co/200x150/3498db/ffffff?text=Токио+Скайтри",
            "https://placehold.co/200x150/3498db/ffffff?text=Храм+Сенсо-дзи",
            "https://placehold.co/200x150/3498db/ffffff?text=Рынок+Цукидзи"
        ],
        year: "2021",
        days: "10 дней"
    },
    newyork: {
        name: "Нью-Йорк, США",
        description: "Большое яблоко оправдало все мои ожидания. Это город, который никогда не спит, и я почувствовал его пульс с первых часов. Бродвейские шоу, Центральный парк, Статуя Свободы - каждый день был наполнен приключениями.",
        images: [
            "https://placehold.co/200x150/2ecc71/ffffff?text=Таймс+сквер",
            "https://placehold.co/200x150/2ecc71/ffffff?text=Центральный+парк",
            "https://placehold.co/200x150/2ecc71/ffffff?text=Статуя+Свободы"
        ],
        year: "2022",
        days: "8 дней"
    },
    sydney: {
        name: "Сидней, Австралия",
        description: "Сидней стал моей самой южной точкой путешествий. Красота оперного театра и синева Тихого океана оставили неизгладимое впечатление. Я провел здесь две недели, исследуя Большой Барьерный риф и окрестности Блю-Маунтинз.",
        images: [
            "https://placehold.co/200x150/f39c12/ffffff?text=Сиднейский+оперный+театр",
            "https://placehold.co/200x150/f39c12/ffffff?text=Харбор+Бридж",
            "https://placehold.co/200x150/f39c12/ffffff?text=Большой+Барьерный+риф"
        ],
        year: "2023",
        days: "14 дней"
    },
    cairo: {
        name: "Каир, Египет",
        description: "Каир и египетские пирамиды стали моей последней остановкой. История этой древней цивилизации потрясла меня до глубины души. Я провел здесь 5 дней, исследуя пирамиды Гизы, Египетский музей и старый Каир.",
        images: [
            "https://placehold.co/200x150/9b59b6/ffffff?text=Пирамиды+Гизы",
            "https://placehold.co/200x150/9b59b6/ffffff?text=Сфинкс",
            "https://placehold.co/200x150/9b59b6/ffffff?text=Египетский+музей"
        ],
        year: "2024",
        days: "5 дней"
    }
};

// Открытие информации о городе
function openCityInfo(cityId) {
    const city = citiesData[cityId];
    if (!city) return;
    
    const panel = document.getElementById('cityInfoPanel');
    const content = document.getElementById('cityInfoContent');
    const name = document.getElementById('cityName');
    
    name.textContent = city.name;
    content.innerHTML = `
        <p><strong>Год посещения:</strong> ${city.year}</p>
        <p><strong>Продолжительность:</strong> ${city.days}</p>
        <p>${city.description}</p>
        <div class="city-images">
            ${city.images.map(img => `<img src="${img}" alt="${city.name}" class="city-image">`).join('')}
        </div>
    `;
    
    panel.classList.add('active');
}

// Закрытие панели информации
function closeCityInfo() {
    const panel = document.getElementById('cityInfoPanel');
    panel.classList.remove('active');
}

// Добавление обработчиков событий для маркеров
document.addEventListener('DOMContentLoaded', function() {
    const markers = document.querySelectorAll('.city-marker');
    markers.forEach(marker => {
        marker.addEventListener('click', function() {
            const cityId = this.getAttribute('data-city');
            openCityInfo(cityId);
        });
    });
    
    // Закрытие панели при клике вне ее
    document.addEventListener('click', function(event) {
        const panel = document.getElementById('cityInfoPanel');
        if (panel.classList.contains('active') && 
            !panel.contains(event.target) && 
            !event.target.closest('.city-marker')) {
            closeCityInfo();
        }
    });
});

// Анимация статистики при скролле
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const startTime = Date.now();
        
        const updateNumber = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(progress * target);
            
            stat.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = target.toLocaleString();
            }
        };
        
        updateNumber();
    });
}

// Intersection Observer для анимаций
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Анимация статистики
            if (entry.target.classList.contains('stats-section')) {
                animateStats();
            }
        }
    });
}, observerOptions);

// Наблюдение за элементами
document.querySelectorAll('.animated').forEach(el => {
    observer.observe(el);
});

// Наблюдение за секцией статистики
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    observer.observe(statsSection);
}

// Плавная прокрутка для навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Анимация элементов при загрузке страницы
window.addEventListener('load', function() {
    const animatedElements = document.querySelectorAll('.animated');
    animatedElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, index * 100);
    });
});