import { useState, useEffect } from "react";

const subjects = {
  "Full Stack Technologies": 3,
  "Full Stack Technologies Lab": 1,
  "Software Testing": 3,
  "Software Testing Lab": 1,
  "Generative AI": 3,
  "Project Phase-II": 10,
  "SAP Signavio": 3,
};

const previousSemesterCredits = [20, 20, 19, 21, 19, 21];

export default function App() {
  const [grades, setGrades] = useState(() => {
    const saved = localStorage.getItem("grades");
    return saved ? JSON.parse(saved) : {};
  });

  // Always maintain exactly 6 previous semesters
  const [previousCgpas, setPreviousCgpas] = useState(() => {
    const saved = localStorage.getItem("previousCgpas");

    if (saved) {
      const parsed = JSON.parse(saved);

      return Array.from(
        { length: 6 },
        (_, i) => Number(parsed[i] || 0)
      );
    }

    return [0, 0, 0, 0, 0, 0];
  });

  const [result, setResult] = useState(() => {
    const saved = localStorage.getItem("result");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem(
      "grades",
      JSON.stringify(grades)
    );
  }, [grades]);

  useEffect(() => {
    localStorage.setItem(
      "previousCgpas",
      JSON.stringify(previousCgpas)
    );
  }, [previousCgpas]);

  useEffect(() => {
    localStorage.setItem(
      "result",
      JSON.stringify(result)
    );
  }, [result]);

  // CREDIT-WEIGHTED CGPA CALCULATION
  const calculateCGPA = () => {
    let totalCredits = 0;
    let weightedSum = 0;

    Object.entries(subjects).forEach(([subject, credits]) => {
      const grade = grades[subject] || 0;

      totalCredits += credits;
      weightedSum += credits * grade;
    });

    const semesterCgpa = weightedSum / totalCredits;

    let previousWeightedSum = 0;
    let previousTotalCredits = 0;

    previousCgpas.forEach((cgpa, index) => {
      const credits = previousSemesterCredits[index];

      previousWeightedSum += Number(cgpa || 0) * credits;
      previousTotalCredits += credits;
    });

    const cumulativeCgpa =
      (previousWeightedSum + weightedSum) /
      (previousTotalCredits + totalCredits);

    setResult({
      totalCredits,
      semesterCgpa,
      cumulativeCgpa,
    });
  };

  useEffect(() => {
    const hasGrades =
      Object.keys(grades).length > 0;

    const hasCgpas =
      previousCgpas.some(
        (cgpa) => Number(cgpa) > 0
      );

    if (hasGrades || hasCgpas) {
      calculateCGPA();
    }
  }, [grades, previousCgpas]);

  return (
    <>
      <style>{`
        
/* ================================
   GLOBAL STYLES
================================ */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  color-scheme: dark;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #0f172a;
  color: #e5e7eb;
  min-height: 100vh;
}

/* ================================
   MAIN CONTAINER
================================ */

.container {
  max-width: 1000px;
  margin: auto;
  padding: 30px 24px;
}

/* ================================
   HEADER
================================ */

h1 {
  text-align: center;
  margin-bottom: 8px;
  font-size: 34px;
  font-weight: 750;
  color: #f8fafc;
}

.subtitle {
  text-align: center;
  color: #94a3b8;
  margin-bottom: 28px;
  font-size: 16px;
}

/* ================================
   CARDS
================================ */

.card {
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: 14px;
  padding: 22px;
  margin-bottom: 20px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  transition: border-color 0.2s ease;
}

.card:hover {
  border-color: #334155;
}

.card h2 {
  font-size: 24px;
  margin-bottom: 14px;
  color: #f1f5f9;
}

/* ================================
   SUBJECT ROWS
================================ */

.row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
  min-height: 42px;
}

.subject {
  flex: 1;
  font-size: 16px;
  font-weight: 500;
  color: #e2e8f0;
}

.credits {
  width: 70px;
  min-width: 70px;
  text-align: center;
  color: #94a3b8;
  font-size: 14px;
}

/* ================================
   SELECT DROPDOWN - DARK FIX
================================ */

select {
  appearance: auto;
  -webkit-appearance: auto;

  background-color: #020617 !important;
  color: #f8fafc !important;

  border: 1px solid #334155;
  border-radius: 8px;

  padding: 10px 12px;
  font-size: 15px;
  font-weight: 600;

  cursor: pointer;
  outline: none;

  color-scheme: dark;

  transition: border-color 0.2s ease,
              box-shadow 0.2s ease;
}

select:hover {
  border-color: #6366f1;
}

select:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}

/* Dropdown options */

select option {
  background-color: #020617 !important;
  color: #f8fafc !important;
  padding: 10px;
}

/* Selected option */

select option:checked {
  background-color: #312e81 !important;
  color: #ffffff !important;
}

/* Grade dropdown */

.grade-select {
  width: 110px;
  min-width: 110px;
  flex-shrink: 0;
  text-align: center;
  background-color: #020617 !important;
  color: #ffffff !important;
}

/* ================================
   INPUT FIELDS
================================ */

input {
  width: 100%;
  box-sizing: border-box;

  background-color: #020617;
  color: #f8fafc;

  border: 1px solid #334155;
  border-radius: 8px;

  padding: 10px 12px;
  font-size: 15px;

  outline: none;
  color-scheme: dark;

  transition: border-color 0.2s ease,
              box-shadow 0.2s ease;
}

input:hover {
  border-color: #475569;
}

input:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}

input::placeholder {
  color: #64748b;
  opacity: 1;
}

/* Remove number input arrows */

input::-webkit-inner-spin-button,
input::-webkit-outer-spin-button {
  opacity: 1;
}

/* ================================
   PREVIOUS CGPA GRID
================================ */

.cgpa-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
}

/* ================================
   TOTAL CREDITS
================================ */

.total {
  border-top: 1px solid #334155;
  margin-top: 18px;
  padding-top: 18px;
  color: #94a3b8;
  font-size: 15px;
}

.total strong {
  color: #60a5fa;
  font-weight: 700;
}

/* ================================
   CALCULATE BUTTON
================================ */

button {
  width: 100%;
  padding: 14px;

  border: none;
  border-radius: 10px;

  background: #2563eb;
  color: #ffffff;

  font-size: 16px;
  font-weight: 650;

  cursor: pointer;

  transition: background 0.2s ease,
              transform 0.2s ease,
              box-shadow 0.2s ease;
}

button:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.25);
}

button:active {
  transform: translateY(0);
}

/* ================================
   RESULT CARD
================================ */

.result {
  margin-top: 22px;
  border: 1px solid #334155;
}

.result h2 {
  margin-bottom: 18px;
}

.result p {
  margin: 12px 0;
  font-size: 16px;
  color: #cbd5e1;
}

.result strong {
  color: #60a5fa;
  font-size: 17px;
  font-weight: 700;
}

.result-note {
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.6;
  margin-top: 16px;
}

/* ================================
   ERROR MESSAGE
================================ */

.error {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid #ef4444;
  color: #fca5a5;

  padding: 13px 16px;
  border-radius: 8px;

  margin-bottom: 16px;
  font-size: 14px;
}

/* ================================
   RESPONSIVE DESIGN
================================ */

@media (max-width: 750px) {
  .container {
    padding: 20px 16px;
  }

  .cgpa-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  h1 {
    font-size: 28px;
  }
}

@media (max-width: 500px) {
  .container {
    padding: 16px 12px;
  }

  .card {
    padding: 16px;
  }

  .card h2 {
    font-size: 20px;
  }

  h1 {
    font-size: 25px;
  }

  .row {
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 16px;
  }

  .subject {
    flex-basis: 100%;
  }

  .credits {
    text-align: left;
    flex: 1;
  }

  .grade-select {
    width: 100px;
    min-width: 100px;
  }

  .cgpa-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
}

/* ================================
   SCROLLBAR
================================ */

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #0f172a;
}

::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 8px;
}

::-webkit-scrollbar-thumb:hover {
  background: #6366f1;
}

/* ================================
   SELECTION
================================ */

::selection {
  background: #6366f1;
  color: white;
}

      `}</style>

      <div className="container">

        <h1>VII Semester CGPA Calculator</h1>

        <div className="subtitle">
          B.E. Computer Science & Engineering
        </div>

        {/* VII SEMESTER SUBJECTS */}

        <div className="card">
          <h2>VII Semester Subjects</h2>

          {Object.entries(subjects).map(
            ([subject, credits]) => (
              <div
                className="row"
                key={subject}
              >
                <div className="subject">
                  {subject}
                </div>

                <div className="credits">
                  {credits} Cr
                </div>

                <select
                  className="grade-select"
                  value={
                    grades[subject] || ""
                  }
                  onChange={(e) =>
                    setGrades({
                      ...grades,
                      [subject]:
                        e.target.value === ""
                          ? 0
                          : Number(
                              e.target.value
                            ),
                    })
                  }
                >
                  <option value="">
                    Grade
                  </option>

                  {/* 10 → 1 */}
                  {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(
                    (grade) => (
                      <option
                        key={grade}
                        value={grade}
                      >
                        {grade}
                      </option>
                    )
                  )}
                </select>
              </div>
            )
          )}

          <div className="total">
            Total Semester Credits:{" "}
            <strong>24</strong>
          </div>
        </div>

        {/* PREVIOUS SEMESTER CGPAS */}

        <div className="card">
          <h2>Previous Semester CGPAs</h2>

          <div className="cgpa-grid">
            {previousCgpas.map(
              (_, i) => (
                <input
                  key={i}
                  type="number"
                  min="0"
                  max="10"
                  step="0.01"
                  value={
                    previousCgpas[i] || ""
                  }
                  placeholder={`Sem ${i + 1}`}
                  onChange={(e) => {
                    const updated = [
                      ...previousCgpas,
                    ];

                    updated[i] =
                      e.target.value === ""
                        ? 0
                        : Number(
                            e.target.value
                          );

                    setPreviousCgpas(
                      updated
                    );
                  }}
                />
              )
            )}
          </div>
        </div>

        {/* CALCULATE */}

        <button onClick={calculateCGPA}>
          Calculate CGPA
        </button>

        {/* RESULT */}

        {result && (
          <div className="card result">
            <h2>Result</h2>

            <p>
              Total Credits:{" "}
              <strong>
                {result.totalCredits}
              </strong>
            </p>

            <p>
              VII Semester CGPA:{" "}
              <strong>
                {result.semesterCgpa.toFixed(2)}
              </strong>
            </p>

            <p>
              Cumulative CGPA:{" "}
              <strong>
                {result.cumulativeCgpa.toFixed(2)}
              </strong>
            </p>
          </div>
        )}
      </div>
    </>
  );
}
