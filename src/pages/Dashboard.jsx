import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const Dashboard = () => {
  const [totalCurrencies, setTotalCurrencies] = useState(0);
  const [exchangeRate, setExchangeRate] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    getTotalCurrencies();
    fetchExchangeRate();
    fetchRecentActivity();
  }, []);

  // Get total number of currencies
  const getTotalCurrencies = async () => {
    const { count, error } = await supabase
      .from("currencies")
      .select("*", { count: "exact", head: true });

    if (!error) {
      setTotalCurrencies(count);
    } else {
      console.error(error);
    }
  };

  // Get live USD -> INR exchange rate
  const fetchExchangeRate = async () => {
    try {
      const response = await fetch(
        "https://open.er-api.com/v6/latest/USD"
      );

      const data = await response.json();

      if (data.result === "success") {
        setExchangeRate(data.rates.INR);
      }
    } catch (error) {
      console.error("Exchange rate error:", error);
    }
  };

  // Recent currencies
  const fetchRecentActivity = async () => {
    const { data, error } = await supabase
      .from("currencies")
      .select("currency_name, currency_code, created_at")
      .order("created_at", { ascending: false })
      .limit(5);

    if (!error) {
      setRecentActivity(data);
    } else {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#060C1C] px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28">

      {/* Header */}
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2563EB] mb-2">
        Dashboard
      </h1>

      <p className="text-sm sm:text-base text-zinc-400 mb-8 sm:mb-10">
        Welcome to Currency Manager 👋
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">

        {/* Total Currencies */}
        <div className="bg-[#0D1425] rounded-xl p-4 sm:p-6 shadow-lg">
          <h2 className="text-zinc-400 text-sm sm:text-lg">
            Total Currencies
          </h2>

          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-3 sm:mt-4">
            {totalCurrencies}
          </p>
        </div>

        {/* Base Currency */}
        <div className="bg-[#0D1425] rounded-xl p-4 sm:p-6 shadow-lg">
          <h2 className="text-zinc-400 text-sm sm:text-lg">
            Base Currency
          </h2>

          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-3 sm:mt-4">
            USD
          </p>
        </div>

        {/* Exchange Rate */}
        <div className="bg-[#0D1425] rounded-xl p-4 sm:p-6 shadow-lg">
          <h2 className="text-zinc-400 text-sm sm:text-lg mb-3">
            Exchange Rate
          </h2>

          <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
            {exchangeRate
              ? `1 USD = ${exchangeRate} INR`
              : "Loading..."}
          </p>
        </div>

      </div>

      {/* Recent Activity */}
      <div className="bg-[#0D1425] rounded-xl p-4 sm:p-6 mt-6 sm:mt-10 shadow-lg">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4">
          Recent Activity
        </h2>

        <div className="space-y-3">
          {recentActivity.length === 0 ? (
            <p className="text-zinc-400 text-sm">
              No recent activity available.
            </p>
          ) : (
          recentActivity.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:justify-between bg-[#060C1C] p-3 rounded-lg border border-zinc-800"
            >
              <p className="text-white">
                ➕ Added {item.currency_name} ({item.currency_code})
              </p>

              <p className="text-zinc-400 text-sm">
                {new Date(item.created_at).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  </div>
  );
};

export default Dashboard