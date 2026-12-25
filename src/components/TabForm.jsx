import Profile from "./Profile";
import Intrests from "./Intrests";
import Settings from "./Settings";
import { useState } from "react";

function TabForm() {
  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    age: null,
    email: "",
    intrests: [
      { name: "music", checked: true },
      { name: "blogging", checked: false },
      { name: "sports", checked: false },
      { name: "dance", checked: true },
      { name: "shopping", checked: false },
      { name: "party", checked: false },
    ],
    theme: "dark",
  });

  const [error, setError] = useState({});

  const configTabs = [
    {
      name: "Profile",
      comonent: Profile,
      validate: () => {
        const err = {};
        if (!formData.name.trim()) {
          err.name = "Name is required Field";
        }
        if (formData.age < 18) {
          err.age = "Age must be atleast 18 years";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.email.trim()) {
          err.email = "Email is required";
        } else if (!emailRegex.test(formData.email.trim())) {
          err.email = "Enter a valid email address";
        }
        setError(err);
        return err.name || err.age || err.email ? false : true;
      },
    },
    {
      name: "Intrests",
      comonent: Intrests,
      validate: () => {
        const err = {};
        if (!formData.intrests.some((item) => item.checked)) {
          err.intrests = "Select at least one interest";
        }
        setError(err);
        return !err.intrests;
      },
    },
    {
      name: "Settings",
      comonent: Settings,
      validate: () => {
        return true;
      },
    },
  ];
  const ActiveTabComponent = configTabs[activeTab].comonent;
  //   onclick handlers for submit,prev and next buttons
  const handleSubmit = () => {
    console.log("submit clicked");
  };
  const handleNextClick = () => {
    if (configTabs[activeTab].validate()) {
      setActiveTab(activeTab + 1);
    }
  };
  const handlePrevClick = () => {
    setActiveTab(activeTab - 1);
  };

  return (
    <>
      <div className="tab-form">
        {configTabs.map((tab, index) => (
          <div
            className={`tabs ${activeTab === index ? "active" : ""}`}
            onClick={() => setActiveTab(index)}
            key={index}
          >
            {tab.name}
          </div>
        ))}
      </div>
      <ActiveTabComponent
        formData={formData}
        setFormData={setFormData}
        error={error}
      />
      <div className="btn-block">
        {activeTab > 0 && (
          <button className="action-btn" onClick={handlePrevClick}>
            Prev
          </button>
        )}
        {activeTab < configTabs.length - 1 && (
          <button className="action-btn" onClick={handleNextClick}>
            Next
          </button>
        )}
        {activeTab === configTabs.length - 1 && (
          <button className="submit-action-btn" onClick={handleSubmit}>
            Submit
          </button>
        )}
      </div>
    </>
  );
}

export default TabForm;
