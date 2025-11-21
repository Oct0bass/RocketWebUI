const ON_ICON_URL = "/assets/on.svg";
const OFF_ICON_URL = "/assets/off.svg";

class ValveButton {
    #open: boolean
    #changePending: boolean
    element: HTMLElement
    icon: SVGSVGElement

    constructor(element: HTMLElement, initiallyOpen: boolean) {
        this.#open = initiallyOpen;
        this.#changePending = false;
        this.element = element;
        this.icon = element.querySelector(".icon");
        element.addEventListener("click", this.requestToggle.bind(this));
    }

    get open() {
        return this.#open;
    }

    update(newValue: boolean) {
        this.#open = newValue;
        this.element.getElementsByTagName("svg")[0].setAttribute("fill", newValue ? "green" : "red");
    }

    get changePending() {
        return this.#changePending;
    }

    set changePending(newValue: boolean) {
        this.#changePending = newValue;

    }

    requestChange(newState: boolean) {
        fetch(`/valves/${this.element.id}`, {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                open: newState
            })
        }).then(response => response.json())
        .then(data => this.update(data.open))
        .catch(console.error);
        this.#changePending = true;
    }

    requestToggle() {
        this.requestChange(!this.open);
    }
}