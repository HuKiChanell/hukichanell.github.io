// Функция копирования IP адреса сервера
function copyIP() {
    const ipAddress = "mc.campolis.ru";
    const ipTextSpan = document.getElementById("ip-text");
    
    navigator.clipboard.writeText(ipAddress).then(() => {
        // Меняем текст кнопки для обратной связи
        const originalText = ipTextSpan.innerText;
        ipTextSpan.innerText = "IP скопирован!";
        
        // Возвращаем текст обратно через 2 секунды
        setTimeout(() => {
            ipTextSpan.innerText = originalText;
        }, 2000);
    }).catch(err => {
        console.error("Не удалось скопировать текст: ", err);
    });
}

// Работа аккордеона FAQ
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        
        // Закрываем другие открытые вкладки (опционально)
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) item.classList.remove('active');
        });
        
        // Переключаем класс текущей вкладки
        faqItem.classList.toggle('active');
    });
});