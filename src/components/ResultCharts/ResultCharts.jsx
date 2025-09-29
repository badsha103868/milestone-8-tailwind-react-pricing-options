import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
  { "name": "Student 1", "physics": 78, "chemistry": 82, "math": 91 },
  { "name": "Student 2", "physics": 65, "chemistry": 74, "math": 80 },
  { "name": "Student 3", "physics": 88, "chemistry": 90, "math": 85 },
  { "name": "Student 4", "physics": 72, "chemistry": 68, "math": 75 },
  { "name": "Student 5", "physics": 95, "chemistry": 89, "math": 92 },
  { "name": "Student 6", "physics": 60, "chemistry": 70, "math": 65 },
  { "name": "Student 7", "physics": 81, "chemistry": 77, "math": 84 },
  { "name": "Student 8", "physics": 55, "chemistry": 62, "math": 59 },
  { "name": "Student 9", "physics": 90, "chemistry": 93, "math": 97 },
  { "name": "Student 10", "physics": 68, "chemistry": 72, "math": 70 }
]


const ResultCharts = () => {
  return (
    <div>
      <LineChart width={800} height ={500} data = {resultData}>
        {/* Bar ba column akare dita XAxis dita hobe */}
        <XAxis dataKey="name"></XAxis>
        <YAxis></YAxis>
         <Line dataKey="math"></Line>
         <Line dataKey = {'chemistry'} stroke="purple"></Line>
      </LineChart>
    </div>
  );
};

export default ResultCharts;