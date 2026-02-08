class ScrollAnimation {
    constructor(obj) {
        this.items = document.querySelectorAll(obj.items);

        this.items.forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(40px)";
            el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        });

        window.addEventListener("scroll", () => this.check());
        this.check();
    }

    check() {
        this.items.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 100) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    }
}

new ScrollAnimation({
    items: ".anim-item"
});

class SideAnimation {
    constructor(obj) {
        this.items = document.querySelectorAll(obj.items);

        this.items.forEach(el => {
            const dir = el.getAttribute("data-direction");
            el.style.opacity = "0";
            el.style.transition = "opacity 0.7s ease, transform 0.7s ease";

            if (dir === "left") el.style.transform = "translateX(-60px)";
            if (dir === "right") el.style.transform = "translateX(60px)";
        });

        window.addEventListener("scroll", () => this.check());
        this.check();
    }

    check() {
        this.items.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                el.style.opacity = "1";
                el.style.transform = "translateX(0)";
            }
        });
    }
}

new SideAnimation({
    items: ".side-anim"
});

class PlaneFlyAnimation {
    constructor(obj) {
        this.btn = document.querySelector(obj.button);
        this.plane = this.btn.querySelector("img");

        this.plane.style.transition = "transform 1.3s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 1.3s ease";
        this.plane.style.transformOrigin = "center";

        this.btn.addEventListener("click", () => this.fly());
    }

    fly() {
        this.plane.style.transform = "translate(0,0) rotate(0deg)";
        this.plane.style.opacity = "1";

        requestAnimationFrame(() => {
            this.plane.style.transform = `
        translate(120px, -180px) 
        rotate(35deg)
      `;
            this.plane.style.opacity = "0";
        });

        setTimeout(() => {
            this.plane.style.transition = "none";
            this.plane.style.transform = "translate(0,0) rotate(0deg)";
            this.plane.style.opacity = "1";

            setTimeout(() => {
                this.plane.style.transition =
                    "transform 1.3s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 1.3s ease";
            }, 50);
        }, 1500);
    }
}

new PlaneFlyAnimation({
    button: ".subscribe-btn"
});