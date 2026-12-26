let slideIndex = 1;
let remainingTime = 70000;

function setTime(){
    if(remainingTime == 0) return;
    let h = Math.floor(remainingTime/3600);
    let m = Math.floor((remainingTime%3600)/60);
    let s = Math.floor(remainingTime%3600)%60;
    document.querySelector('#hours').innerHTML = h ;
    document.querySelector('#minutes').innerHTML = m ;
    document.querySelector('#seconeds').innerHTML = s ;
}

setInterval(()=>{
    remainingTime -= 1;
    setTime()
    
} , 1000)

function setSlide(input, index) {
    slideIndex = index;

    let item = document.querySelector(`#${input}`);
    let slides = [...document.querySelector('.slides').children];

    slides.forEach((element) => {
        element.classList.remove('active');

        // حذف کلاس‌های انیمیشن قبلی
        element.classList.remove(
            'animate__animated',
            'animate__fadeIn'
        );
    });

    // نمایش اسلاید انتخاب‌شده
    item.classList.add('active');

    // آماده‌سازی برای اجرای مجدد انیمیشن
    void item.offsetWidth;

    // اجرای انیمیشن
    item.classList.add(
        'animate__animated',
        'animate__fadeIn'
    );
}

// اجرای انیمیشن اسلاید اول هنگام بارگذاری صفحه
setSlide('slide1', 1);

// تعویض خودکار اسلایدها
setInterval(() => {
    slideIndex += 1;

    if (slideIndex == 4) {
        slideIndex = 1;
    }

    setSlide(`slide${slideIndex}`, slideIndex);

}, 5000);