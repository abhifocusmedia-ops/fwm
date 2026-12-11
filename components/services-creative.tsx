import { StrategyBrandMotion, WebTechnologyMotion, DigitalMarketingMotion, MediaProductionMotion, OfflineMediaMotion } from './services-motion';

export function ServicesCreative(){
 return <div className="fwm-services-page">
  <section className="fwm-services-text-hero"><div className="wrap">
   <span className="eyebrow"><i/> OUR CAPABILITIES</span>
   <h1>Built to create.<br/><em>Connected to grow.</em></h1>
   <p>From the first spark of an idea to its final execution, five integrated capabilities come together to shape your brand and move it forward.</p>
  </div></section>
  <StrategyBrandMotion />
  <WebTechnologyMotion />
  <DigitalMarketingMotion />
  <MediaProductionMotion />
  <OfflineMediaMotion />
 </div>;
}
