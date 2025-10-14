 
import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const Colors = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeData, setEmployeeData] = useState({
    name: "",
    department: "",
    manager: "",
    weeklyCalendar: "",
    presentDate: "",
  });

  
  const employeeDatabase = {
    1001:{name:"anil", department:"fullsatck", manager:"haritha"},
        1002:{name:"gopi", department:"backend", manager:"haritha"},
        1003:{name:"sandeep", department:"database", manager:"haritha"},
        1004:{name:"srinivas", department:"testing", manager:"haritha"},
  };

  const handleSearch = () => {
    const data = employeeDatabase[employeeId];
    if (data) {
      setEmployeeData({
        ...data,
        weeklyCalendar: "",
        presentDate: "",
      });
    } else {
      alert("Employee ID not found!");
      setEmployeeData({
        name: "",
        department: "",
        manager: "",
        weeklyCalendar: "",
        presentDate: "",
      });
    }
  };

  const handleChange = (e) => {
    setEmployeeData({ ...employeeData, [e.target.name]: e.target.value });
  };
   const rows = [
    "Communication Skills",
    "Multi Tasking Abilities",
    "Team Skills",
    "Technical Skills",
    "Job Knowledge",
    "Productivity",
    "Creativity",
    "Work Quality",
    "Professionalism",
    "Work Consistency",
    "Attitude",
    "Cooperation",
    "Dependability",
    "Attendance",
    "Punctuality",
  ];

  const columns = [
    "Emp ID",
   
    "Score Individual",
    "Comments/Remarks",
  ];


  return (
    <div className="container ">
      <h3 className="text-center mb-4">Employee Information Form</h3>

      
      <div className="d-flex justify-content-center mb-4">
        <input
          type="text"
          className="form-control w-50 me-1"
          placeholder="Enter Employee ID"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

       <form className="border p-4 rounded shadow-sm bg-light">
        <div className="row">
          {/* Left Column */}
          <div className="col-md-3">
             <div className="mb-3">
              <label className="form-label fw-bold">Employee Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={employeeData.name}
                onChange={handleChange}
                placeholder="Employee Name"
              />
            </div>

            

           
          </div>
          <div className="col-md-3">
            

           

           <div className="mb-3">
              <label className="form-label fw-bold">Department</label>
              <input
                type="text"
                className="form-control"
                name="department"
                value={employeeData.department}
                onChange={handleChange}
                placeholder="Department"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="col-md-3">
            <div className="mb-3">
              <label className="form-label fw-bold">Weekly Calendar</label>
              <select
                className="form-select"
                name="weeklyCalendar"
                value={employeeData.weeklyCalendar}
                onChange={handleChange}
              >
                <option value="">-- Select Week --</option>
                <option value="Week 40 (Sept 29 - Oct 5)">Week 40 (Sept 29 - Oct 5)</option>
                <option value="Week 41 (Oct 6 - Oct 12)">Week 41 (Oct 6 - Oct 12)</option>
                <option value="Week 42 (Oct 13 - Oct 19)">Week 42 (Oct 13 - Oct 19)</option>
                <option value="Week 43 (Oct 20 - Oct 26)">Week 43 (Oct 20 - Oct 26)</option>
              </select>
            </div>

           

           
          </div>
           <div className="col-md-3">
             <div className="mb-3">
              <label className="form-label fw-bold">Manager Assigned</label>
              <input
                type="text"
                className="form-control"
                name="manager"
                value={employeeData.manager}
                onChange={handleChange}
                placeholder="Manager"
              />
            </div>

            

            
          </div>
        </div>
      </form>


      <div className="container mt-4">
      <h3 className="text-center mb-4">Employee Performance Evaluation</h3>

      <div className="table-responsive">
        <table className="table table-bordered align-middle text-center">
          <thead className="table-primary">
            <tr>
              <th style={{ minWidth: "200px" }}>Measurement</th>
              {columns.map((col, index) => (
                <th key={index} style={{ minWidth: "150px" }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td className="fw-bold text-start">{row}</td>
                {columns.map((col, colIndex) => (
                  <td key={colIndex}>
                    {col === "Review/Evaluation Date" ? (
                      <input type="date" className="form-control form-control-sm" />
                    ) : col === "Score Individual" ? (
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        min="0"
                        max="100"
                        onInput={(e)=>{
                            if(e.target.value>100) e.target.value = 100;
                            if(e.target.value <0) e.target.value = 0;
                        }}
                        
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-center mt-3">
        <button className="btn btn-success px-4">Submit</button>
      </div>
    </div>
    </div>
    
  );
};

export default Colors;
