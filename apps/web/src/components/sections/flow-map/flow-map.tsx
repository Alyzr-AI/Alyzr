import { SwimlaneChart } from "./swimlane-chart";

export function FlowMap() {
  return (
    <section className="section fm-sec" id="flow" aria-labelledby="flow-h">
      {/* On large screens the chart pins while you scroll, and switches from today to Alyzr halfway through. */}
      <div className="fm-track">
        <div className="fm-pin">
          <div className="wrap">
            <div className="section-head">
              <h2 id="flow-h">From brief to published, with four steps for people.</h2>
            </div>
            <SwimlaneChart />
          </div>
        </div>
      </div>
    </section>
  );
}
