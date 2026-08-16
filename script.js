window.addEventListener('load', (event) => {
  function renderBars() {
    // Possible Colors For The Single Bar
    singleBarColors = ['#8b8b8b', '#5e5e5e'];

    // We Created Ou Bar Element
    singleBarElement = document.createElement('div');
    singleBarElementStyle = singleBarElement.style;
    singleBarElementStyle.height = '50px';
    singleBarElementStyle.width = '5px';
    singleBarElementStyle.display = 'inline-block';
    // In this version only one value for the border is allowed, otherwise you may have intended behavior!
    singleBarElementStyle.border = '1px solid #000';

    barsContainer = document.getElementsByClassName('bars')[0];

    barsContainer.innerHTML = '';

    // We Get The Width Of Our Single Bar Element
    const singleBarWidth = parseInt(
      singleBarElementStyle.width.split('px').join()
    );

    const singleBarWidthWithBorders =
      singleBarWidth +
      parseInt(singleBarElementStyle.border.split('px')[0]) * 2;
    const viewPortWidthWithoutScrollBar = document.body.clientWidth;
    const barsNumber =
      Math.floor(viewPortWidthWithoutScrollBar / singleBarWidthWithBorders) - 3;

    // We Get The Height Of Our Single Bar Element
    const singleBarHeight = parseInt(
      singleBarElementStyle.height.split('px').join()
    );

    for (let i = 1; i < barsNumber; i++) {
      let singleClonedBarElement = singleBarElement.cloneNode(true);
      let randomHeight = Math.floor(singleBarHeight * Math.random());
      let variableSingleBarHeight =
        randomHeight >= 5 ? randomHeight + 'px' : randomHeight + 5;
      singleClonedBarElement.style.height = variableSingleBarHeight;
      singleClonedBarElement.style.backgroundColor =
        singleBarColors[Math.floor(Math.random() * 2)];
      barsContainer.append(singleClonedBarElement);
    }
  }
  renderBars();
  window.addEventListener('resize', renderBars);
});
