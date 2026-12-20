import type { ReactNode } from 'react';

// Native radio controls keep the two views usable before hydration and on touch devices.
export function FeeTabs({ labels, fees, payment }: {
  labels: [string, string]; fees: ReactNode; payment: ReactNode;
}) {
  return <fieldset className="fee-tabs">
    <legend className="sr-only">{labels.join(' / ')}</legend>
    <input className="fee-tab-choice sr-only" type="radio" name="fee-view" id="fee-view-rates" value="rates" defaultChecked aria-controls="fee-panel-rates"/>
    <input className="fee-tab-choice sr-only" type="radio" name="fee-view" id="fee-view-payment" value="payment" aria-controls="fee-panel-payment"/>
    <div className="fee-tab-list">
      <label id="fee-label-rates" htmlFor="fee-view-rates">{labels[0]}</label>
      <label id="fee-label-payment" htmlFor="fee-view-payment">{labels[1]}</label>
    </div>
    <div id="fee-panel-rates" role="region" aria-labelledby="fee-label-rates" tabIndex={0} className="fee-tab-panel fee-panel-rates">{fees}</div>
    <div id="fee-panel-payment" role="region" aria-labelledby="fee-label-payment" tabIndex={0} className="fee-tab-panel fee-panel-payment">{payment}</div>
  </fieldset>;
}
