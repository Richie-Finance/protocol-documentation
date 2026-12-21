// A custom element also initializes when Material swaps pages during instant navigation.
customElements.define("locker-claim", class extends HTMLElement {
  connectedCallback() {
    const slider = this.querySelector("input");
    const format = new Intl.NumberFormat("en", { maximumFractionDigits: 4 });
    const display = (selector, value) => { this.querySelector(selector).textContent = value; };

    slider.oninput = () => {
      // Only the first claim on an isolated 100 CASH deposit, with no prize.
      const fraction = slider.valueAsNumber / Number(slider.max);
      const gross = 95 * fraction;
      const fee = gross * 0.05;
      display("[data-elapsed]", slider.value + (slider.valueAsNumber === 1 ? " day" : " days"));
      display("[data-used]", format.format(90 * fraction));
      display("[data-left]", format.format(90 * (1 - fraction)));
      display("[data-fee]", format.format(fee) + " CASH");
      display("output", format.format(gross - fee) + " CASH");
    };
    slider.oninput();
    this.parentElement.hidden = false;
  }
});
