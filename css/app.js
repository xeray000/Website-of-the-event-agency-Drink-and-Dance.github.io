// В начале файла добавьте
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Или если используете CDN, просто:
gsap.registerPlugin(ScrollTrigger);

// Ждем загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // Ваши анимации
    
    // Пример: плавное появление элементов
    gsap.utils.toArray('.fade-in').forEach(element => {
        gsap.fromTo(element, {
            opacity: 0,
            y: 50
        }, {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        });
    });
    
    // Анимация для навигации при скролле
    gsap.to("nav", {
        scrollTrigger: {
            trigger: "body",
            start: "100px top",
            end: "200px top",
            scrub: true
        },
        backgroundColor: "rgba(255,255,255,0.9)",
        padding: "1rem 0",
        duration: 0.5
    });
});