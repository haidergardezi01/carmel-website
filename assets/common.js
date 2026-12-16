class RadarCommon {

  static doesElementNeedRadarEventListener(element) {
    if (!element) return false;
    if (element.getAttribute('data-radar-ready') === '1') return false;
    element.setAttribute('data-radar-ready', '1');
    return true;
  }
}
