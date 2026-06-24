function ResultCard({ result }) {

  console.log(result);

  return (
    <>
      <div className="card">
        <h2>User Information</h2>
        <p>User ID: {result.user_id}</p>
        <p>Email: {result.email_id}</p>
        <p>Roll No: {result.college_roll_number}</p>
      </div>

      <div className="card">
        <h2>Summary</h2>
        <p>Total Trees: {result.summary.total_trees}</p>
        <p>Total Cycles: {result.summary.total_cycles}</p>
        <p>Largest Root: {result.summary.largest_tree_root}</p>
      </div>

      <div className="card">
        <h2>Hierarchies</h2>
      {result.hierarchies.map((item, index) => (
  <div key={index}>
    <h3>Root: {item.root}</h3>

    {item.has_cycle ? (
      <p>⚠️ Cycle Detected</p>
    ) : (
      <>
        <p>Depth: {item.depth}</p>
        <pre>{JSON.stringify(item.tree, null, 2)}</pre>
      </>
    )}
  </div>
))}
      </div>

      <div className="card">
        <h2>Invalid Entries</h2>
       <ul>
  {result.invalid_entries.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
</ul>
      </div>

      <div className="card">
        <h2>Duplicate Edges</h2>
      <ul>
  {result.duplicate_edges.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
</ul>
      </div>
    </>
  );
}

export default ResultCard;