import React, { useEffect, useState } from "react";
import Select from "react-select";
import { supabase } from "../lib/supabase";

function AddCurrency() {
  const [currencyValue, setCurrencyValue] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState(null);
  const [currencyName, setCurrencyName] = useState("");
  const [currencies, setCurrencies] = useState([]);

  useEffect(() => {
    if (!selectedCurrency) return;

    fetch(
      `https://api.currencyfreaks.com/v2.0/rates/latest?apikey=bb0471c462c649f0b83425e1d81767ec&symbols=${selectedCurrency.value}`
    )
      .then((res) => res.json())
      .then((data) => {
        setCurrencyValue(data.rates[selectedCurrency.value]);
      })
      .catch((err) => console.log(err));
  }, [selectedCurrency]);

  useEffect(() => {
    fetch("https://api.frankfurter.dev/v1/currencies")
      .then((res) => res.json())
      .then((data) => {
        const currencyList = Object.entries(data).map(([code, name]) => ({
          code,
          name,
        }));

        setCurrencies(currencyList);
      })
      .catch((err) => console.log(err));
  }, []);

  const options = currencies.map((currency) => ({
    value: currency.code,
    label: `${currency.code} - ${currency.name}`,
  }));

  const handleAddCurrency = async () => {
    if (!currencyName || !selectedCurrency) {
      alert("Please fill all fields.");
      return;
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      alert("Please login again.");
      return;
    }

    const { error } = await supabase.from("currencies").insert([
      {
        user_id: user.id,
        currency_name: currencyName,
        currency_code: selectedCurrency.value,
        // exchange_rate: exchangeRate,
      },
    ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Currency added successfully!");

    setCurrencyName("");
    setSelectedCurrency(null);
    setCurrencyValue("");
  };

return (
  <div className="min-h-screen bg-[#060C1C] flex flex-col px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28">

    {/* Heading */}
    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-[#2563EB] mb-2 sm:mb-3">
      Add Currency
    </h1>

    <p className="text-sm sm:text-base lg:text-lg text-center text-[#9c9ea1] mb-6 sm:mb-10">
      Add a new currency to the system
    </p>

    {/* Container */}
    <div className="w-full max-w-4xl mx-auto bg-[#0D1425] rounded-xl shadow-lg p-4 sm:p-6 lg:p-10">

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">

        {/* Currency Name Input */}
        <div>
          <label className="block mb-2 font-medium text-zinc-50 text-sm sm:text-base">
            Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            placeholder="👤 Enter Currency Name"
            value={currencyName}
            onChange={(e) => {
              const value = e.target.value;
              setCurrencyName(value);

              const matched = options.find(
                (option) =>
                  option.label.toLowerCase() === value.toLowerCase() ||
                  option.label.toLowerCase().includes(value.toLowerCase())
              );

              setSelectedCurrency(matched || null);
            }}
            className="text-zinc-50 w-full md:w-80 border border-zinc-600 rounded-lg px-4 py-3 hover:border-[#2563EB] focus:border-[#2563EB] focus:outline-none transition"
          />

          <p className="text-zinc-50 pt-2 text-xs sm:text-sm">
            Enter the name of the Currency
          </p>
        </div>

        {/* Select Dropdown */}
        <div>
          <label className="block mb-2 font-medium text-zinc-50 text-sm sm:text-base">
            Currency <span className="text-red-500">*</span>
          </label>

          <Select
            options={options}
            placeholder="Select Currency"
            value={selectedCurrency}
            onChange={(option) => setSelectedCurrency(option)}
            className="w-full md:w-80"
            styles={{
              control: (base, state) => ({
                ...base,
                backgroundColor: "#0D1425",
                borderColor: state.isFocused ? "#2563EB" : "#3f3f46",
                color: "white",
                borderRadius: "7px",
                boxShadow: "none",
                "&:hover": {
                  borderColor: "#2563EB",
                },
              }),
              menu: (base) => ({
                ...base,
                backgroundColor: "#0D1425",
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isFocused
                  ? "#2563EB"
                  : "#0D1425",
                color: "white",
                cursor: "pointer",
              }),
              singleValue: (base) => ({
                ...base,
                color: "white",
              }),
              placeholder: (base) => ({
                ...base,
                color: "#9ca3af",
              }),
            }}
          />
        </div>

      </div>

      {/* Preview */}
      <div className="mt-8 sm:mt-10">

        <h1 className="text-zinc-50 font-medium mb-4 text-sm sm:text-base">
          Preview
        </h1>

        <div className="space-y-3 sm:space-y-4">

          <div className="flex flex-col sm:flex-row sm:gap-3">
            <p className="text-zinc-50 text-sm sm:text-lg">
              Currency Name :
            </p>

            <p className="text-[#2563EB] text-sm sm:text-lg">
              {selectedCurrency?.label || ""}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:gap-3">
            <p className="text-zinc-50 text-sm sm:text-lg">
              Exchange Rate : 1 USD =
            </p>

            <p className="text-[#2563EB] text-sm sm:text-lg">
              {currencyValue || ""}
            </p>
          </div>

        </div>

        {/* Button */}
        <div className="mt-6 sm:mt-8 flex justify-center sm:justify-end">

          <button
            onClick={handleAddCurrency}
            className="w-full sm:w-auto bg-[#2563EB] text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-blue-700 transition text-sm sm:text-base"
          >
            Add Currency
          </button>

        </div>

      </div>

    </div>
  </div>
);
}

export default AddCurrency;