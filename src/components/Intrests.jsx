function Intrests({ formData, setFormData ,error }) {
  const intrests = formData.intrests;

  const handleCheckChange = (e, interest) => {
  const checked = e.target.checked;
    setFormData((prev) => ({
      ...prev,
      intrests: prev.intrests.map((item) =>
        item.name === interest ? { ...item, checked } : item,
      ),
    }));
  };
  
  return (
    <div className="tab-block">
      <div className="field-block">
        {intrests.map((item) => (
          <div key={item.name}>
            <label>{item.name}</label>
            <input
              type="checkbox"
              checked={item.checked}
              onChange={(e) => handleCheckChange(e, item.name)}
            />
          </div>
        ))}
       {error.intrests && (
  <span className="error">{error.intrests}</span>
)}
      </div>
    </div>
  );
}

export default Intrests; 
