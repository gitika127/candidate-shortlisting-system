import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function Analytics({ candidates }) {

  // Experience Data
  const experienceData = candidates.map(
    candidate => ({
      name: candidate.name,
      experience: candidate.experience
    })
  );

  // Skill Frequency Count
  const skillCounts = {};

  candidates.forEach(candidate => {

    candidate.skills.forEach(skill => {

      if (skillCounts[skill]) {
        skillCounts[skill]++;
      } else {
        skillCounts[skill] = 1;
      }

    });

  });

  const skillData =
    Object.keys(skillCounts).map(skill => ({
      name: skill,
      value: skillCounts[skill]
    }));

  const COLORS = [
    "#2563eb",
    "#16a34a",
    "#dc2626",
    "#ca8a04",
    "#9333ea",
    "#0891b2"
  ];

  return (
    <div className="analytics-section">

      <h2 className="analytics-title">
        Recruitment Analytics
      </h2>

      <div className="charts-grid">

        {/* Experience Chart */}
        <div className="chart-card">

          <h3>
            Candidate Experience
          </h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <BarChart data={experienceData}>

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="experience"
                fill="#2563eb"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* Skill Distribution */}
        <div className="chart-card">

          <h3>
            Skill Distribution
          </h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <PieChart>

              <Pie
                data={skillData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >

                {skillData.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index % COLORS.length
                      ]
                    }
                  />

                ))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default Analytics;