import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

function Currencies() {
  const [currencies, setCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    fetchCurrencies();
  }, []);

  const fetchCurrencies = async () => {
    setLoading(true);

    // Get logged-in user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    // Fetch only this user's currencies
    const { data, error } = await supabase
      .from("currencies")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    if (error) {
      console.log(error);
      setLoading(false);
      return;
    }

    // Fetch exchange rates
    const updatedCurrencies = await Promise.all(
      data.map(async (currency) => {
        try {
          const res = await fetch(
            `https://api.currencyfreaks.com/v2.0/rates/latest?apikey=bb0471c462c649f0b83425e1d81767ec&symbols=${currency.currency_code}`
          );

          const result = await res.json();

          return {
            ...currency,
            exchangeRate:
              result.rates?.[currency.currency_code] ?? "N/A",
          };
        } catch {
          return {
            ...currency,
            exchangeRate: "N/A",
          };
        }
      })
    );

    setCurrencies(updatedCurrencies);
    setLoading(false);
  };

const deleteCurrency = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to remove this currency?"
  );

  if (!confirmDelete) return;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    alert("Please login first.");
    return;
  }

  const { error } = await supabase
    .from("currencies")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    console.log(error);
    alert(error.message);
    return;
  }

  alert("Currency removed successfully.");

  // Refresh the table
  fetchCurrencies();
};

return (
  <div className="min-h-screen bg-[#060C1C] flex flex-col px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28">

    {/* Heading */}
    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-[#2563EB] mb-2 sm:mb-3">
      Currencies
    </h1>

    <p className="text-sm sm:text-base lg:text-lg text-center text-[#9c9ea1] mb-6 sm:mb-8">
      View and manage all available currencies
    </p>

    {/* Container */}
    <div className="w-full max-w-6xl bg-[#0D1425] rounded-xl shadow-lg p-4 sm:p-6 lg:p-8 mx-auto">

      <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-4 sm:mb-6">
        Currency List
      </h2>

      {/* Loading / Empty state */}
      {loading ? (
        <p className="text-white text-sm sm:text-base">Loading...</p>
      ) : currencies.length === 0 ? (
        <p className="text-gray-400 text-sm sm:text-base">
          No currencies added yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-white text-sm sm:text-base">

            <thead>
              <tr className="border-b border-zinc-700">
                <th className="py-3">Name</th>
                <th className="py-3">Code</th>
                <th className="py-3">Exchange Rate</th>
                <th className="py-3">Status</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {currencies.map((currency) => (
                <tr
                  key={currency.id}
                  className="border-b border-zinc-800"
                >
                  <td className="py-3 sm:py-4">
                    {currency.currency_name}
                  </td>

                  <td>
                    {currency.currency_code}
                  </td>

                  <td>
                    {currency.exchangeRate || "-"}
                  </td>

                  <td className="text-green-500">
                    Active
                  </td>

                  <td className="py-3">
                    <button
                      onClick={() => deleteCurrency(currency.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 sm:px-4 py-2 rounded-lg transition text-xs sm:text-sm"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </div>
  </div>
);
}

export default Currencies;