import styled from "styled-components";
import Heading from "../../ui/Heading";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Sector,
  Tooltip,
} from "recharts";
import { useDarkMode } from "../../context/DarkModeContext";

const ChartBox = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 2.4rem 3.2rem;
  grid-column: 3 / span 2;
  overflow: hidden;

  & > *:first-child {
    margin-bottom: 1.6rem;
  }

  & .recharts-pie-label-text {
    font-weight: 600;
  }

  /* Remove pie chart border*/
  .recharts-wrapper,
  .recharts-surface,
  .recharts-pie,
  .recharts-pie-sector,
  .recharts-pie-sector:focus,
  .recharts-pie-sector:active {
    outline: none !important;
  }

  .recharts-pie-sector:focus-visible {
    outline: none !important;
  }
`;

const startDataLight = [
  {
    duration: "1 night",
    value: 0,
    color: "#ef4444",
  },
  {
    duration: "2 nights",
    value: 0,
    color: "#f97316",
  },
  {
    duration: "3 nights",
    value: 0,
    color: "#eab308",
  },
  {
    duration: "4-5 nights",
    value: 0,
    color: "#84cc16",
  },
  {
    duration: "6-7 nights",
    value: 0,
    color: "#22c55e",
  },
  {
    duration: "8-14 nights",
    value: 0,
    color: "#14b8a6",
  },
  {
    duration: "15-21 nights",
    value: 0,
    color: "#3b82f6",
  },
  {
    duration: "21+ nights",
    value: 0,
    color: "#a855f7",
  },
];

const startDataDark = [
  {
    duration: "1 night",
    value: 0,
    color: "#b91c1c",
  },
  {
    duration: "2 nights",
    value: 0,
    color: "#c2410c",
  },
  {
    duration: "3 nights",
    value: 0,
    color: "#a16207",
  },
  {
    duration: "4-5 nights",
    value: 0,
    color: "#4d7c0f",
  },
  {
    duration: "6-7 nights",
    value: 0,
    color: "#15803d",
  },
  {
    duration: "8-14 nights",
    value: 0,
    color: "#0f766e",
  },
  {
    duration: "15-21 nights",
    value: 0,
    color: "#1d4ed8",
  },
  {
    duration: "21+ nights",
    value: 0,
    color: "#7e22ce",
  },
];

function prepareData(startData, stays) {
  // A bit ugly code, but sometimes this is what it takes when working with real data 😅

  function incArrayValue(arr, field) {
    return arr.map((obj) =>
      obj.duration === field ? { ...obj, value: obj.value + 1 } : obj,
    );
  }

  const data = stays
    .reduce((arr, cur) => {
      const num = cur.numNights;
      if (num === 1) return incArrayValue(arr, "1 night");
      if (num === 2) return incArrayValue(arr, "2 nights");
      if (num === 3) return incArrayValue(arr, "3 nights");
      if ([4, 5].includes(num)) return incArrayValue(arr, "4-5 nights");
      if ([6, 7].includes(num)) return incArrayValue(arr, "6-7 nights");
      if (num >= 8 && num <= 14) return incArrayValue(arr, "8-14 nights");
      if (num >= 15 && num <= 21) return incArrayValue(arr, "15-21 nights");
      if (num >= 21) return incArrayValue(arr, "21+ nights");
      return arr;
    }, startData)
    .filter((obj) => obj.value > 0);

  return data;
}

// Customs
function CustomPieShape(props) {
  return (
    <Sector
      {...props}
      fill={props.payload.color}
      stroke="none"
      outline="none"
    />
  );
}

function CustomLegend({ payload }) {
  return (
    <ul
      style={{
        listStyle: "none",
        padding: 0,
        margin: 0,
        display: "flex",
        flexDirection: "column",
        gap: "5px",
      }}
    >
      {payload.map((entry) => (
        <li
          key={entry.value}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "13px",
          }}
        >
          <span
            style={{
              width: "10px",
              height: "10px",
              minWidth: "10px",
              borderRadius: "50%",
              backgroundColor: entry.payload.color,
            }}
          />

          <span>{entry.value}</span>
        </li>
      ))}
    </ul>
  );
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;

  const { duration, value, color } = payload[0].payload;

  return (
    <div
      style={{
        backgroundColor: "var(--color-grey-0)",
        padding: "12px 16px",
        border: "1px solid var(--color-grey-200)",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "5px",
        }}
      >
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: color,
          }}
        />

        <span style={{ fontWeight: 600, fontSize: "13px" }}>{duration}</span>
      </div>

      <p style={{ fontSize: "12px", color: "var(--color-grey-500)" }}>
        <strong style={{ color: "var(--color-grey-700)" }}>{value}</strong>{" "}
        stays
      </p>
    </div>
  );
}

export default function DurationChart({ confirmedStays }) {
  // Hook
  const { isDarkMode } = useDarkMode();

  const startData = isDarkMode ? startDataDark : startDataLight;
  const data = prepareData(startData, confirmedStays);
  return (
    <ChartBox>
      <Heading as="h2">Stays</Heading>

      <ResponsiveContainer width="100%" height={260}>
        {/* <ResponsiveContainer width="100%" height="80%"> */}
        <PieChart>
          <Pie
            style={{ outline: "none" }}
            data={data}
            dataKey="value"
            nameKey="duration"
            innerRadius={70}
            outerRadius={110}
            // innerRadius="55%"
            // outerRadius="90%"
            cx={"50%"}
            cy={"45%"}
            paddingAngle={1}
            shape={CustomPieShape}
          />

          <Tooltip content={<CustomTooltip />} cursor={false} />

          <Legend
            style={{ marginLeft: "-200px" }}
            layout="vertical"
            position="right"
            iconSize={15}
            iconType="circle"
            // width="20%"
            // offset={10}
            content={CustomLegend}
            wrapperStyle={{
              paddingRight: "60px",
              paddingBottom: "20px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartBox>
  );
}
