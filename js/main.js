console.log("JavaScriptの動作確認");

// 実際の処理＝＝＝＝＝＝＝＝＝＝＝＝＝＝

// ・ハンバーガーメニューがクリックされた時の処理を設定する
// ・モバイルナビゲーションにactiveクラスを付与する

// ＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝

// ハンバーガーメニューについての情報を取得
const hamburger = document.getElementById("hamburger")
// hamburgerと出力
console.log(hamburger);
// mobileNavの情報を取得
const mobileNav = document.getElementById("mobile-nav")

hamburger.addEventListener('click', function(){
    hamburger.classList.toggle('active')
    console.log("ハンバーガーメニューが押されました！") 
    // キャメルケースの命名規則やね
    mobileNav.classList.toggle('active')
})

// モバイルメニュー内の各ナビ項目をクリックしたら、ハンバーガーとメニューを閉じるための処理
document.querySelectorAll('.nav__item').forEach(item => {
    item.addEventListener('click', function() {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
    });
});

// // gsap animation
// // ヒーローセクション
// window.addEventListener("load", () => {
//   gsap.to(".hero-container", {
//     opacity: 1,
//     duration: 3,
//     ease: "power2.out"
//   });
// });

// gsap animation
// ヒーローセクション

// gsap.timeline()を使用することで、2つ以上のアニメーションの時間差をつけての表示が可能となる
window.addEventListener("load", () => {
  const herotl = gsap.timeline();

  // 背景（hero-container）をふわっと
  herotl.to(".hero-container", {
    opacity: 1,
    duration: 3,
    ease: "power2.out",
  });

  // タイトルを「画像より少し遅れて」ふわっと（フェード + ほんの少し上に移動）
   herotl.fromTo(
    ".hero__title",
    { opacity: 0, y: 20 }, // 下に20pxから
    { opacity: 1, y: 0, duration: 2, ease: "power2.out" }, // 元の位置へ
    "-=2.5"
    // 　前の処理が終了する2.5秒前に開始する
  );
});

// 商品ラインナップのアニメーション
// fromメソッドを使用する　この部分の初期値を設定して、cssで設定した値に変化するようにアニメーションをかけますよ、ということ
gsap.from(".product-link", {
    // この中にどんなアニメーションをかけるか記載する
    scrollTrigger: {
        // この位置に侵入したらきかせてください(上から20%がproductに入ったら。)
        trigger: ".product",
        start: "top 20%",
        // 発火のタイミングをテストできる機能 本番ではfalseにしておく
        // markers: true
    },
    // ここでは、初期設定を与える（fromの状態）この状態から、cssで記載している状態に変化する
    opacity: 0,
    y: 40,
    duration: 0.8,
    // 一つずつ時間差で表示させたい時に
    stagger: 0.15,
    ease: "power2.out"
});