import { useMemo, useState } from "react";

import {
  ArrowLeft,
  Download,
  Thermometer,
  Droplets,
  Flame,
  Zap,
  Activity,
  Gauge,
  Radio,
  Users,
  Volume2,
  ShieldAlert,
  CalendarClock,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";


// ==========================================
// SENSOR CONFIGURATION
// ==========================================

const SENSOR_CONFIG = {
  temperature: {
    title: "Temperature",
    unit: "°C",
    icon: Thermometer,
    color: "#38bdf8",
    decimals: 1,
  },

  humidity: {
    title: "Humidity",
    unit: "%",
    icon: Droplets,
    color: "#60a5fa",
    decimals: 1,
  },

  mq2_adc: {
    title: "MQ-2 ADC",
    unit: "",
    icon: Flame,
    color: "#f59e0b",
    decimals: 0,
  },

  mq2_voltage: {
    title: "MQ-2 Voltage",
    unit: "V",
    icon: Zap,
    color: "#facc15",
    decimals: 2,
  },

  mq2_digital: {
    title: "MQ-2 Digital Output",
    unit: "",
    icon: Activity,
    color: "#c084fc",
    decimals: 0,
  },

  gas_triggered: {
    title: "Gas Detection Status",
    unit: "",
    icon: Flame,
    color: "#fb923c",
    decimals: 0,
  },

  voltage: {
    title: "Voltage",
    unit: "V",
    icon: Zap,
    color: "#facc15",
    decimals: 2,
  },

  current: {
    title: "Current",
    unit: "A",
    icon: Activity,
    color: "#c084fc",
    decimals: 3,
  },

  power: {
    title: "Power",
    unit: "W",
    icon: Gauge,
    color: "#4ade80",
    decimals: 2,
  },

  energy: {
    title: "Energy",
    unit: "kWh",
    icon: Zap,
    color: "#fb923c",
    decimals: 3,
  },

  frequency: {
    title: "Frequency",
    unit: "Hz",
    icon: Radio,
    color: "#38bdf8",
    decimals: 2,
  },

  power_factor: {
    title: "Power Factor",
    unit: "",
    icon: Gauge,
    color: "#60a5fa",
    decimals: 2,
  },

  mmwave_person_detected: {
    title: "Human Presence",
    unit: "",
    icon: Users,
    color: "#38bdf8",
    decimals: 0,
  },

  temperature_warning: {
    title: "Temperature Warning",
    unit: "",
    icon: ShieldAlert,
    color: "#fb923c",
    decimals: 0,
  },

  buzzer_on: {
    title: "Buzzer Status",
    unit: "",
    icon: Volume2,
    color: "#fb923c",
    decimals: 0,
  },
};


// ==========================================
// DATE RANGE OPTIONS
// ==========================================

const RANGE_OPTIONS = [
  {
    label: "1 Hour",
    value: "1h",
    ms: 60 * 60 * 1000,
  },
  {
    label: "24 Hours",
    value: "24h",
    ms: 24 * 60 * 60 * 1000,
  },
  {
    label: "7 Days",
    value: "7d",
    ms: 7 * 24 * 60 * 60 * 1000,
  },
  {
    label: "30 Days",
    value: "30d",
    ms: 30 * 24 * 60 * 60 * 1000,
  },
  {
    label: "All",
    value: "all",
    ms: Infinity,
  },
];


// ==========================================
// HELPER FUNCTIONS
// ==========================================

function getDate(record) {
  if (!record?.timestamp) return null;

  const date = new Date(record.timestamp);

  return Number.isNaN(date.getTime()) ? null : date;
}


function getNumericValue(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}


// ==========================================
// BOOLEAN SENSOR DETECTION
// ==========================================

const BOOLEAN_SENSORS = [
  "mq2_digital",
  "gas_triggered",
  "mmwave_person_detected",
  "temperature_warning",
  "buzzer_on",
];


// ==========================================
// SENSOR VALUE FORMATTING
// ==========================================

function formatReading(value, config) {
  if (value === null || value === undefined || value === "") {
    return "No data";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "No data";
  }

  switch (config.key) {
    case "mmwave_person_detected":
      return number === 1 ? "Detected" : "Not detected";

    case "gas_triggered":
      return number === 1 ? "ALERT" : "NORMAL";

    case "temperature_warning":
      return number === 1 ? "WARNING" : "NORMAL";

    case "buzzer_on":
      return number === 1 ? "ON" : "OFF";

    case "mq2_digital":
      return number === 1 ? "HIGH" : "LOW";

    default:
      return `${number.toFixed(config.decimals)} ${config.unit}`.trim();
  }
}


// ==========================================
// CHART LABEL FORMATTING
// ==========================================

function formatChartValue(value, sensorKey) {
  if (value === null || value === undefined) {
    return "No data";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "No data";
  }

  switch (sensorKey) {
    case "mq2_digital":
      return number === 1 ? "HIGH" : "LOW";

    case "gas_triggered":
      return number === 1 ? "ALERT" : "NORMAL";

    case "mmwave_person_detected":
      return number === 1 ? "DETECTED" : "NOT DETECTED";

    case "temperature_warning":
      return number === 1 ? "WARNING" : "NORMAL";

    case "buzzer_on":
      return number === 1 ? "ON" : "OFF";

    default:
      return number;
  }
}


// ==========================================
// CSV EXPORT
// ==========================================

function exportCSV(records, config) {
  const rows = [
    ["Timestamp", config.title, "Unit"],

    ...records.map((record) => [
      record.timestamp ?? "",
      record[config.key] ?? "",
      config.unit,
    ]),
  ];

  const csv = rows
    .map((row) =>
      row
        .map((cell) =>
          `"${String(cell).replaceAll('"', '""')}"`
        )
        .join(",")
    )
    .join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = `${config.key}-history.csv`;

  document.body.appendChild(link);

  link.click();

  link.remove();

  URL.revokeObjectURL(url);
}


// ==========================================
// MAIN SENSOR HISTORY COMPONENT
// ==========================================

export default function SensorHistory({
  sensorKey,
  records = [],
  onBack,
}) {
  const [range, setRange] = useState("24h");

  const config = SENSOR_CONFIG[sensorKey];

  const isBooleanSensor = BOOLEAN_SENSORS.includes(sensorKey);


  // ========================================
  // FILTER RECORDS
  // ========================================

  const filteredRecords = useMemo(() => {
    const now = Date.now();

    const selectedRange = RANGE_OPTIONS.find(
      (option) => option.value === range
    );

    return records
      .filter((record) => {
        const date = getDate(record);

        if (!date) return false;

        if (!selectedRange || selectedRange.ms === Infinity) {
          return true;
        }

        return (
          now - date.getTime() <= selectedRange.ms
        );
      })

      .filter(
        (record) =>
          getNumericValue(record[sensorKey]) !== null
      )

      .sort(
        (a, b) =>
          getDate(a).getTime() - getDate(b).getTime()
      );
  }, [records, range, sensorKey]);


  // ========================================
  // PREPARE CHART DATA
  // ========================================

  const chartData = filteredRecords.map((record) => ({
    time: getDate(record).toLocaleString(),

    value: Number(record[sensorKey]),
  }));


  // ========================================
  // CALCULATE STATISTICS
  // ========================================

  const values = filteredRecords.map((record) =>
    Number(record[sensorKey])
  );

  const minimum = values.length
    ? Math.min(...values)
    : null;

  const maximum = values.length
    ? Math.max(...values)
    : null;

  const average = values.length
    ? values.reduce((sum, value) => sum + value, 0) /
      values.length
    : null;

  const activeRecords = values.filter(
    (value) => value === 1
  ).length;


  // ========================================
  // HANDLE UNKNOWN SENSOR
  // ========================================

  if (!config) {
    return (
      <div className="history-empty">

        This sensor history is not available.

        <button
          className="back-button"
          onClick={onBack}
        >
          <ArrowLeft size={16} />
          Back to Overview
        </button>

      </div>
    );
  }


  // ========================================
  // LATEST READING
  // ========================================

  const Icon = config.icon;

  const latestRecord = filteredRecords.at(-1);

  const latestValue = latestRecord
    ? formatReading(latestRecord[sensorKey], {
        ...config,
        key: sensorKey,
      })
    : "No data";


  // ========================================
  // BOOLEAN CHART CONFIGURATION
  // ========================================

  const booleanTickFormatter = (value) => {
    return formatChartValue(value, sensorKey);
  };


  // ========================================
  // UI
  // ========================================

  return (
    <div className="history-panel">


      {/* ================================== */}
      {/* PAGE HEADER */}
      {/* ================================== */}

      <div className="view-heading">

        <button
          className="back-button"
          onClick={onBack}
        >
          <ArrowLeft size={17} />
          Back to Overview
        </button>

        <div>

          <p className="eyebrow">
            SENSOR ANALYTICS
          </p>

          <h1>
            {config.title} History
          </h1>

          <p className="header-description">
            Historical records from ESP32 Lab Controller 01
          </p>

        </div>

      </div>


      {/* ================================== */}
      {/* SUMMARY CARDS */}
      {/* ================================== */}

      <div className="history-summary-grid">

        <div className="history-summary-card">

          <p>Latest Reading</p>

          <h3>{latestValue}</h3>

        </div>


        <div className="history-summary-card">

          <p>
            {isBooleanSensor
              ? "Active Records"
              : "Minimum"}
          </p>

          <h3>
            {isBooleanSensor
              ? activeRecords
              : minimum === null
                ? "--"
                : `${minimum.toFixed(config.decimals)} ${config.unit}`}
          </h3>

        </div>


        <div className="history-summary-card">

          <p>
            {isBooleanSensor
              ? "Total Records"
              : "Maximum"}
          </p>

          <h3>
            {isBooleanSensor
              ? values.length
              : maximum === null
                ? "--"
                : `${maximum.toFixed(config.decimals)} ${config.unit}`}
          </h3>

        </div>

      </div>


      {/* ================================== */}
      {/* HISTORY CHART */}
      {/* ================================== */}

      <div className="history-chart-card">

        <div className="history-toolbar">

          <div className="chart-heading">

            <div>

              <h3>
                {config.title} Trend
              </h3>

              <p>
                {filteredRecords.length} matching database records
              </p>

            </div>

            <Icon
              size={22}
              color={config.color}
            />

          </div>


          {/* DATE RANGE FILTER */}

          <div className="history-range">

            {RANGE_OPTIONS.map((option) => (

              <button
                key={option.value}
                className={
                  range === option.value ? "active" : ""
                }
                onClick={() => setRange(option.value)}
              >
                {option.label}
              </button>

            ))}

          </div>

        </div>


        {/* ================================== */}
        {/* CHART */}
        {/* ================================== */}

        {chartData.length > 0 ? (

          <>

            <ResponsiveContainer
              width="100%"
              height={310}
            >

              <LineChart data={chartData}>

                <CartesianGrid
                  stroke="#263548"
                  strokeDasharray="4 4"
                />


                <XAxis
                  dataKey="time"
                  stroke="#8291a5"
                  tick={{ fontSize: 10 }}
                  minTickGap={35}
                />


                <YAxis
                  stroke="#8291a5"
                  tick={{ fontSize: 11 }}

                  domain={
                    isBooleanSensor
                      ? [0, 1]
                      : ["auto", "auto"]
                  }

                  ticks={
                    isBooleanSensor
                      ? [0, 1]
                      : undefined
                  }

                  allowDecimals={!isBooleanSensor}

                  tickFormatter={
                    isBooleanSensor
                      ? booleanTickFormatter
                      : undefined
                  }
                />


                <Tooltip
                  contentStyle={{
                    background: "#111c2b",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    color: "#e5edf7",
                  }}

                  formatter={(value) => [
                    formatChartValue(value, sensorKey),
                    config.title,
                  ]}
                />


                <Line
                  type={
                    isBooleanSensor
                      ? "stepAfter"
                      : "monotone"
                  }

                  dataKey="value"

                  name={config.title}

                  stroke={config.color}

                  strokeWidth={2.5}

                  dot={
                    isBooleanSensor
                      ? { r: 3 }
                      : false
                  }

                  activeDot={{ r: 5 }}

                  connectNulls={false}
                />

              </LineChart>

            </ResponsiveContainer>


            {/* AVERAGE FOR ANALOG SENSORS */}

            {!isBooleanSensor && (

              <div className="history-summary-grid">

                <div className="history-summary-card">

                  <p>Average</p>

                  <h3>
                    {average?.toFixed(config.decimals)}{" "}
                    {config.unit}
                  </h3>

                </div>

              </div>

            )}


            {/* BOOLEAN SENSOR EXPLANATION */}

            {isBooleanSensor && (

              <div className="history-empty">

                <p>
                  <strong>State explanation:</strong>
                </p>

                {sensorKey === "mq2_digital" && (
                  <span>
                    HIGH = 1 | LOW = 0
                  </span>
                )}

                {sensorKey === "gas_triggered" && (
                  <span>
                    ALERT = 1 | NORMAL = 0
                  </span>
                )}

                {sensorKey === "mmwave_person_detected" && (
                  <span>
                    DETECTED = 1 | NOT DETECTED = 0
                  </span>
                )}

                {sensorKey === "temperature_warning" && (
                  <span>
                    WARNING = 1 | NORMAL = 0
                  </span>
                )}

                {sensorKey === "buzzer_on" && (
                  <span>
                    ON = 1 | OFF = 0
                  </span>
                )}

              </div>

            )}

          </>

        ) : (

          <div className="history-empty">

            <CalendarClock size={28} />

            <p>
              No historical readings available for this period.
            </p>

            <span>
              The chart will appear when matching sensor records exist.
            </span>

          </div>

        )}

      </div>


      {/* ================================== */}
      {/* HISTORICAL RECORDS TABLE */}
      {/* ================================== */}

      <div className="history-chart-card">

        <div className="history-toolbar">

          <div>

            <h3>Historical Records</h3>

            <p>
              Actual records retrieved from the database
            </p>

          </div>


          {/* CSV EXPORT */}

          <button
            className="history-action"

            onClick={() =>
              exportCSV(filteredRecords, {
                ...config,
                key: sensorKey,
              })
            }

            disabled={filteredRecords.length === 0}
          >

            <Download size={16} />

            Export CSV

          </button>

        </div>


        {/* ================================== */}
        {/* TABLE */}
        {/* ================================== */}

        {filteredRecords.length > 0 ? (

          <div className="history-table-wrapper">

            <table className="history-table">

              <thead>

                <tr>
                  <th>Timestamp</th>
                  <th>{config.title}</th>
                </tr>

              </thead>


              <tbody>

                {[...filteredRecords]
                  .reverse()
                  .map((record) => (

                    <tr
                      key={record.id ?? record.timestamp}
                    >

                      <td>
                        {getDate(record)?.toLocaleString() ?? "--"}
                      </td>

                      <td>
                        {formatReading(record[sensorKey], {
                          ...config,
                          key: sensorKey,
                        })}
                      </td>

                    </tr>

                  ))}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="history-empty">
            No records to display.
          </div>

        )}

      </div>

    </div>
  );
}