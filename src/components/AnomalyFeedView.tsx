import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

function getSeverityStyle(severity: number) {
  if (severity >= 0.7) return "bg-red-300 text-red-800 dark:bg-red-700 dark:text-red-200";
  if (severity >= 0.4) return "bg-yellow-300 text-yellow-800 dark:bg-yellow-600 dark:text-yellow-100";
  return "bg-blue-300 text-blue-800 dark:bg-blue-700 dark:text-blue-200";
}

export function AnomalyFeedView() {
  const [minSeverity, setMinSeverity] = useState<number | undefined>(undefined);
  const [anomalyType, setAnomalyType] = useState<string | undefined>(undefined);

  const anomalies = useQuery(api.queries.getActiveAnomalies, {
    minSeverity,
    anomalyType,
    limit: 100,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] p-6 rounded-lg dark:bg-gray-800 dark:border-black dark:shadow-[8px_8px_0px_0px_#000]">
        <p className="text-gray-600 font-medium dark:text-gray-400">
          Active anomalies detected by Nexus across prediction markets
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="dark:text-neutral-300">Severity</Label>
          <Select
            value={minSeverity !== undefined ? String(minSeverity) : "all"}
            onValueChange={(value) =>
              setMinSeverity(value === "all" ? undefined : Number(value))
            }
          >
            <SelectTrigger className="w-full border-2 border-black rounded-md px-3 py-2 text-sm shadow-[4px_4px_0px_0px_#000] dark:bg-neutral-800 dark:text-neutral-50 dark:border-black dark:shadow-[4px_4px_0px_0px_#000]">
              <SelectValue placeholder="All severities" />
            </SelectTrigger>
            <SelectContent className="dark:bg-neutral-900 dark:border-black dark:text-neutral-200">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="0.7">High (&ge; 0.7)</SelectItem>
              <SelectItem value="0.4">Medium (&ge; 0.4)</SelectItem>
              <SelectItem value="0">Low (all)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="dark:text-neutral-300">Type</Label>
          <Select
            value={anomalyType ?? "all"}
            onValueChange={(value) =>
              setAnomalyType(value === "all" ? undefined : value)
            }
          >
            <SelectTrigger className="w-full border-2 border-black rounded-md px-3 py-2 text-sm shadow-[4px_4px_0px_0px_#000] dark:bg-neutral-800 dark:text-neutral-50 dark:border-black dark:shadow-[4px_4px_0px_0px_#000]">
              <SelectValue placeholder="All types" />
            </SelectTrigger>
            <SelectContent className="dark:bg-neutral-900 dark:border-black dark:text-neutral-200">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="single_market">Single Market</SelectItem>
              <SelectItem value="cluster">Cluster</SelectItem>
              <SelectItem value="cross_platform">Cross Platform</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Anomaly Table */}
      {anomalies === undefined ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white"></div>
        </div>
      ) : anomalies.length === 0 ? (
        <div className="text-center py-12 bg-white border-4 border-black rounded-lg shadow-[8px_8px_0px_0px_#000] dark:bg-gray-800 dark:border-black dark:shadow-[8px_8px_0px_0px_#000]">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2 dark:text-white">No Anomalies Detected</h3>
          <p className="text-gray-500 font-medium dark:text-gray-400">
            Check back when Nexus identifies unusual market activity.
          </p>
        </div>
      ) : (
        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-lg overflow-hidden dark:bg-gray-800 dark:border-black dark:shadow-[8px_8px_0px_0px_#000]">
          <table className="w-full">
            <thead>
              <tr className="bg-yellow-300 border-b-4 border-black dark:bg-gray-700 dark:border-black">
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-black dark:text-white">Type</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-black dark:text-white">Severity</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-black dark:text-white">Markets</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-black dark:text-white">Cluster</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-black dark:text-white">Summary</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-black dark:text-white">Detected</th>
              </tr>
            </thead>
            <tbody className="divide-y-4 divide-black dark:divide-gray-600">
              {anomalies.map((anomaly) => (
                <tr key={anomaly._id} className="hover:bg-yellow-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded border-2 border-black text-xs font-bold uppercase shadow-[2px_2px_0px_0px_#000] bg-purple-300 text-purple-800 dark:bg-purple-700 dark:text-purple-200">
                      {anomaly.anomalyType.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded border-2 border-black text-xs font-bold shadow-[2px_2px_0px_0px_#000] ${getSeverityStyle(anomaly.severity)}`}>
                      {anomaly.severity.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{anomaly.marketCount}</td>
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{anomaly.clusterName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate">{anomaly.summary}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {new Date(anomaly.detectedAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
