function Settings({ formData, setFormData }) {

  const handleThemeChange = (e) => {
    setFormData(prev => ({
      ...prev,
      theme: e.target.value
    }))
  }

  return (
    <div className ={`tab-block ${formData.theme ==='dark' ? "dark-theme" : "light-theme"}`}>
      <div >
        <label>
          <input
            type="radio"
            value="dark"
            checked={formData.theme === "dark"}
            onChange={handleThemeChange}
          />
          Dark
        </label>
      </div>

      <div>
        <label>
          <input
            type="radio"
            value="light"
            checked={formData.theme === "light"}
            onChange={handleThemeChange}
          />
          Light
        </label>
      </div>
    </div>
  )
}

export default Settings