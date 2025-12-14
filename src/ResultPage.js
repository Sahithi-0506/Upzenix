import { useLocation } from "react-router-dom";

function ResultPage() {
  const location = useLocation();
  const data = location.state;

  return (
    <div>
      <h2>Submitted Details</h2>
      {Object.entries(data).map(([key, value]) => (
        <p key={key}>
          <strong>{key}:</strong> {value}
        </p>
      ))}
    </div>
  );
}

export default ResultPage;
