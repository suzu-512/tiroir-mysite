console.log($.fn.on); // jQueryの on があるか
console.log($().on);   // undefined じゃないか

//ローディングページ

$(function () {
    function end_loader() {
    $('.loader').fadeOut(800);
    }
    $(window).on('load', function () {
    setTimeout(function () {
        end_loader();
    }, 2000)
    })
})




//リンク飛ぶ時
document.addEventListener('DOMContentLoaded', () => {

    // ページ内リンクをスムーズスクロール
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); // 普通のジャンプを止める
        const target = document.querySelector(this.getAttribute('href'));
        if(target){
          target.scrollIntoView({ behavior: 'smooth' }); // フワッとスクロール
        }
    });
    });

    // 別ページリンクをフェードアウト
    document.querySelectorAll('a[href]:not([href^="#"])').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // 普通の遷移を止める
        const href = this.getAttribute('href');

        // bodyを透明にする
        document.body.style.opacity = 0;

        // 0.5秒後にページ移動
        setTimeout(() => { window.location.href = href; }, 500);
    });
    });

});





// mainvisual

$(document).ready(function(){
    $('.main-slider').slick({
        autoplay: true,
        autoplaySpeed: 5000, //切り替え５秒
        arrows: false,
        dots: false,
        fade: true,
        speed: 2000, //アニメーション２秒
        pauseOnHover: false
    });
});

function checkWidth() {
    if (window.innerWidth <= 830) {
        if ($('.main-slider').hasClass('slick-initialized')) {
        $('.main-slider').slick('unslick');
    }
    } else {
        if (!$('.main-slider').hasClass('slick-initialized')) {
        $('.main-slider').slick({
            autoplay: true,
            dots: true,
            arrows: false,
            fade: true,
            speed: 1000
        });
        }
    }
    }

$(window).on('load resize', checkWidth);

//コンセプト
$(function () {
    $(window).scroll(function () {
        // fadeinクラスに対して順に処理を行う
        $(".fadein").each(function () {
        // スクロールした距離
        let scroll = $(window).scrollTop();
        // fadeinクラスの要素までの距離
        let target = $(this).offset().top;
        // 画面の高さ
        let windowHeight = $(window).height();
        // fadeinクラスの要素が画面下にきてから200px通過した
        // したタイミングで要素を表示
        if (scroll > target - windowHeight + 300) {
            $(this).css("opacity", "1");
            $(this).css("transform", "translateY(0)");
        }
        });
    });

});
// スタイルslick

$(function () {
    $(".slick-container").slick({
        autoplay: true,
        centerMode: true, 
        centerPadding: '0px',
        slidesToShow: 3,
        dots: true,
        arrows: false,
    });
});

//menu表示仕方
const targets = document.querySelectorAll("li.fade-in");

const observer = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
    if(entry.isIntersecting){
    entry.target.classList.add("visible");

    const rows = entry.target.querySelectorAll(".row");
    rows.forEach((row, index) => {
        setTimeout(() => row.classList.add("visible"), index * 200);
    });

    observer.unobserve(entry.target);
    }
});
}, {threshold: 0.2});

targets.forEach(t => observer.observe(t));


$(function () {
    const pagetop = $(".res-btn");
    const reserve = $("#reserve");

    $(window).on("scroll resize", function () {
        const scroll = $(window).scrollTop();
        const reserveTop = reserve.offset().top;
        const reserveBottom = reserveTop + reserve.outerHeight();

        // 650px以上でフワッと表示
        if (scroll > 650 && (scroll < reserveTop || scroll > reserveBottom)) {
            pagetop.addClass("show");
        } else {
            pagetop.removeClass("show");
        }

       // reserve に被ったら完全に非表示
        if (scroll + $(window).height() > reserveTop && scroll < reserveBottom) {
        pagetop.removeClass("show");
        } else if (scroll > 650) {
        pagetop.addClass("show");
        } else {
        pagetop.removeClass("show");
        }
    });

    // クリックでスクロール
    pagetop.on("click", function (e) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: reserve.offset().top }, 500);
    });
});






