/** Responsive widget calculations usable by desktop/tablet/phone shells. */
export function widgetColumnCount(width:number,minChildWidth=260,maxColumns=3):number {
  if(!Number.isFinite(width)||width<=0)return 1;
  return Math.max(1,Math.min(Math.max(1,Math.floor(maxColumns)),
    Math.floor(width/Math.max(160,minChildWidth))));
}
