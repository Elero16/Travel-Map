// Инициализация диаграммы навыков
document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('skillsChart').getContext('2d');
    
    // Данные для диаграммы
    const data = {
        labels: [
            'Планирование маршрутов',
            'Знание языков',
            'Фотография',
            'Культурная адаптация',
            'Выживание в дикой природе'
        ],
        datasets: [{
            label: 'Уровень навыков (%)',
            data: [95, 85, 90, 88, 75],
            backgroundColor: [
                'rgba(52, 152, 219, 0.7)',
                'rgba(231, 76, 60, 0.7)',
                'rgba(46, 204, 113, 0.7)',
                'rgba(243, 156, 18, 0.7)',
                'rgba(155, 89, 182, 0.7)'
            ],
            borderColor: [
                'rgba(52, 152, 219, 1)',
                'rgba(231, 76, 60, 1)',
                'rgba(46, 204, 113, 1)',
                'rgba(243, 156, 18, 1)',
                'rgba(155, 89, 182, 1)'
            ],
            borderWidth: 2
        }]
    };

    // Опции диаграммы
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            r: {
                angleLines: {
                    display: true,
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                pointLabels: {
                    color: '#ecf0f1',
                    font: {
                        size: 12,
                        weight: 'bold'
                    }
                },
                ticks: {
                    backdropColor: 'transparent',
                    color: '#95a5a6',
                    stepSize: 20
                },
                min: 0,
                max: 100
            }
        },
        plugins: {
            legend: {
                display: false
            }
        },
        animation: {
            duration: 2000,
            easing: 'easeOutQuart'
        }
    };

    // Создание диаграммы
    const skillsChart = new Chart(ctx, {
        type: 'radar',
        data: data,
        options: options
    });

    // Анимация диаграммы при скролле
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Анимируем диаграмму
                skillsChart.update();
                
                // Анимируем полосы прогресса
                const progressBars = document.querySelectorAll('.skill-progress');
                progressBars.forEach((bar, index) => {
                    setTimeout(() => {
                        const width = bar.parentElement.previousElementSibling.querySelector('.skill-percent').textContent;
                        bar.style.width = width;
                    }, index * 200);
                });
            }
        });
    }, { threshold: 0.5 });

    const skillsSection = document.querySelector('.skills-section');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
});