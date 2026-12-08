// Pan the outer view without the embedded dashboard consuming touchpad gestures.
const graphViewport = document.getElementById('retail-graph');
const graphToolbar = document.getElementById('graph-toolbar');
const panButton = document.getElementById('graph-pan');
const interactButton = document.getElementById('graph-interact');
const graphHelp = document.getElementById('graph-help');
const graphFrame = graphViewport.querySelector('iframe');

function setGraphMode(panning) {
    graphViewport.classList.toggle('is-panning', panning);
    panButton.setAttribute('aria-pressed', String(panning));
    interactButton.setAttribute('aria-pressed', String(!panning));
    graphFrame.tabIndex = panning ? -1 : 0;
    graphHelp.textContent = panning
        ? 'Swipe left or right with two fingers over the graph to move the view. Choose Use graph to click its filters.'
        : 'Click the graph to explore its data and filters. To move sideways, swipe over the bar above or choose Move view.';
}

panButton.addEventListener('click', () => setGraphMode(true));
interactButton.addEventListener('click', () => setGraphMode(false));

// The top bar also pans the view while the graph is in interactive mode.
graphToolbar.addEventListener('wheel', event => {
    if (event.ctrlKey) return; // Preserve touchpad pinch-to-zoom.
    const delta = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
    if (!delta || (!event.shiftKey && Math.abs(event.deltaY) > Math.abs(event.deltaX))) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? graphViewport.clientWidth : 1;
    const before = graphViewport.scrollLeft;
    graphViewport.scrollLeft = Math.max(0, Math.min(
        graphViewport.scrollWidth - graphViewport.clientWidth,
        before + delta * unit
    ));
    if (graphViewport.scrollLeft !== before) event.preventDefault();
}, { passive: false });

setGraphMode(true);
graphToolbar.hidden = false;
