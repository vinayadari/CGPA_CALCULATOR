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
