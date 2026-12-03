import { StrategyBrandMotion, WebTechnologyMotion, DigitalMarketingMotion, MediaProductionMotion, OfflineMediaMotion } from './services-motion';

export function ServicesCreative(){
 return <div className="fwm-services-page">
  <section className="fwm-services-text-hero"><div className="wrap">
   <span className="eyebrow"><i/> OUR CAPABILITIES</span>
   <h1>Built to create.<br/><em>Connected to grow.</em></h1>
   <p>From the first idea to the final execution, five connected capabilities support your brand.</p>
  </div></section>
  <StrategyBrandMotion />
  <WebTechnologyMotion />
  <DigitalMarketingMotion />
  <MediaProductionMotion />
  <OfflineMediaMotion />
 </div>;
}
