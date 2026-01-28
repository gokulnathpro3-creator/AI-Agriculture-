import { WeatherWidget } from './weather-widget';
import { SoilHealthMonitor } from './soil-health-monitor';
import { FertilizerSuggestor } from './fertilizer-suggestor';
import { TransactionHistory } from './transaction-history';

export function WidgetsPanel() {
  return (
    <div className="grid gap-4 md:gap-8 grid-cols-1">
      <WeatherWidget />
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
        <SoilHealthMonitor />
        <FertilizerSuggestor />
      </div>
      <TransactionHistory />
    </div>
  );
}
