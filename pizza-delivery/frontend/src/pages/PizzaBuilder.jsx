import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import SliceProgress from "../components/SliceProgress";

const BASE_PRICE = 150;
const VEG_PRICE = 20;
const STEP_LABELS = ["Choose a Base", "Choose a Sauce", "Choose a Cheese", "Add Vegetables"];

const PizzaBuilder = () => {
  const [step, setStep] = useState(1);
  const [options, setOptions] = useState({ base: [], sauce: [], cheese: [], vegetable: [] });
  const [selection, setSelection] = useState({ base: "", sauce: "", cheese: "", vegetables: [] });
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/pizza/options").then((res) => setOptions(res.data));
  }, []);

  const toggleVeg = (name) => {
    setSelection((prev) => ({
      ...prev,
      vegetables: prev.vegetables.includes(name)
        ? prev.vegetables.filter((v) => v !== name)
        : [...prev.vegetables, name],
    }));
  };

  const price = BASE_PRICE + selection.vegetables.length * VEG_PRICE;

  const next = () => setStep((s) => Math.min(s + 1, 4));
  const back = () => setStep((s) => Math.max(s - 1, 1));
  const goToSummary = () => navigate("/order-summary", { state: { ...selection, price } });

  const renderRadioGroup = (category, field) =>
    options[category].map((opt) => (
      <label key={opt._id} className={`option-row ${selection[field] === opt.name ? "selected" : ""}`}>
        <input
          type="radio"
          name={field}
          checked={selection[field] === opt.name}
          onChange={() => setSelection({ ...selection, [field]: opt.name })}
        />
        {opt.name}
      </label>
    ));

  return (
    <div className="page">
      <div className="card">
        <SliceProgress step={step} total={4} labels={STEP_LABELS} />

        {step === 1 && <div className="option-list">{renderRadioGroup("base", "base")}</div>}
        {step === 2 && <div className="option-list">{renderRadioGroup("sauce", "sauce")}</div>}
        {step === 3 && <div className="option-list">{renderRadioGroup("cheese", "cheese")}</div>}

        {step === 4 && (
          <div className="option-list">
            {options.vegetable.map((opt) => (
              <label
                key={opt._id}
                className={`option-row ${selection.vegetables.includes(opt.name) ? "selected" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={selection.vegetables.includes(opt.name)}
                  onChange={() => toggleVeg(opt.name)}
                />
                {opt.name}
              </label>
            ))}
          </div>
        )}

        <div style={{ display: "flex", gap: "0.75rem" }}>
          {step > 1 && <button className="btn-outline" onClick={back}>Back</button>}
          {step < 4 && (
            <button
              onClick={next}
              disabled={
                (step === 1 && !selection.base) ||
                (step === 2 && !selection.sauce) ||
                (step === 3 && !selection.cheese)
              }
            >
              Next
            </button>
          )}
          {step === 4 && <button className="btn-basil" onClick={goToSummary}>Review Order</button>}
        </div>
      </div>
    </div>
  );
};

export default PizzaBuilder;
