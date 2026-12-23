class MobileMenu {
  constructor() {
    this.DOM = {};
    this.DOM.btn = document.querySelector(".mobile-menu__btn");
    this.DOM.closeBtn = document.querySelector("#close-btn");
    this.DOM.container = document.querySelector("#global-container");
    this.eventType = this._getEventType();
    this._addEvent();
  }

 
  _getEventType() {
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

    const closeMenu = this._remove.bind(this);
    document.querySelectorAll(".mobile-menu__link, .mobile-menu__lang-link, .mobile-menu__logo-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
      link.addEventListener("touchstart", closeMenu, { passive: true });
    });
  }
  
}
