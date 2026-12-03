class MobileMenu {
  constructor() {
    this.DOM = {};
    this.DOM.btn = document.querySelector(".mobile-menu__btn");
    this.DOM.closeBtn = document.querySelector("#close-btn");
    // this.DOM.cover = document.querySelector(".mobile-menu__cover");
    this.DOM.container = document.querySelector("#global-container");
    this.eventType = this._getEventType();
    this._addEvent();
  }

  // 2023/10/02更新: _getEventTypeの内容に動画との差異がありますが、こちらの内容で進めてください。
  _getEventType() {
    // 2023/10/02時点ではwindowにontouchstartがあれば大丈夫です。
    const isTouchCapable = "ontouchstart" in window;

    return isTouchCapable ? "touchstart" : "click";
  }
  _add() {
    this.DOM.container.classList.add("menu-open");
  }
  _remove() {
    this.DOM.container.classList.remove("menu-open");
  }

  _addEvent() {
    this.DOM.btn.addEventListener(this.eventType, this._add.bind(this));
    this.DOM.closeBtn.addEventListener(this.eventType, this._remove.bind(this));

  }
  
}

// window.addEventListener('scroll', function () {
//   const scrollPosition = window.scrollY; // スクロール位置を取得
//   const bgInside = document.querySelector('.aboutMv__bg-inside');
  
//   // 背景を動かす速度を調整（スクロール量の0.5倍で遅くする）
//   const speed = 0.5;
//   const offset = scrollPosition * speed;

//   // transformで背景の位置を変更
 
// });
