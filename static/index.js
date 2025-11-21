var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ValveButton_open, _ValveButton_changePending;
const ON_ICON_URL = "/assets/on.svg";
const OFF_ICON_URL = "/assets/off.svg";
class ValveButton {
    constructor(element, initiallyOpen) {
        _ValveButton_open.set(this, void 0);
        _ValveButton_changePending.set(this, void 0);
        __classPrivateFieldSet(this, _ValveButton_open, initiallyOpen, "f");
        __classPrivateFieldSet(this, _ValveButton_changePending, false, "f");
        this.element = element;
        this.icon = element.querySelector(".icon");
        element.addEventListener("click", this.requestToggle.bind(this));
    }
    get open() {
        return __classPrivateFieldGet(this, _ValveButton_open, "f");
    }
    update(newValue) {
        __classPrivateFieldSet(this, _ValveButton_open, newValue, "f");
        this.element.getElementsByTagName("svg")[0].setAttribute("fill", newValue ? "green" : "red");
    }
    get changePending() {
        return __classPrivateFieldGet(this, _ValveButton_changePending, "f");
    }
    set changePending(newValue) {
        __classPrivateFieldSet(this, _ValveButton_changePending, newValue, "f");
    }
    requestChange(newState) {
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
        __classPrivateFieldSet(this, _ValveButton_changePending, true, "f");
    }
    requestToggle() {
        this.requestChange(!this.open);
    }
}
_ValveButton_open = new WeakMap(), _ValveButton_changePending = new WeakMap();
