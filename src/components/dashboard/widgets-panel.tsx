import { WeatherWidget } from './weather-widget';
import { SoilHealthMonitor } from './soil-health-monitor';
import { FertilizerSuggestor } from './fertilizer-suggestor';

export function WidgetsPanel() {
  return (
    <div className="grid gap-4 md:gap-8 grid-cols-1">
      <WeatherWidget />
      <SoilHealthMonitor />
      <FertilizerSuggestor />
    </div>
  );
}
