import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MegaMillionsCalculator() {
  const [jackpot, setJackpot] = useState(500000000);
  const [option, setOption] = useState("annuity");
  const [taxRate, setTaxRate] = useState(37);
  const [stateTaxRate, setStateTaxRate] = useState(5);
  const [prizeTier, setPrizeTier] = useState("5 + Mega Ball");
  const [megaplier, setMegaplier] = useState(1);
  const ticketCost = 2;

  const prizeTable = {
    "5 + Mega Ball": { prize: jackpot, odds: 302575350 },
    "5 only": { prize: 1000000, odds: 12607306 },
    "4 + Mega Ball": { prize: 10000, odds: 931001 },
    "4 only": { prize: 500, odds: 38792 },
    "3 + Mega Ball": { prize: 200, odds: 14547 },
    "3 only": { prize: 10, odds: 606 },
    "2 + Mega Ball": { prize: 10, odds: 693 },
    "1 + Mega Ball": { prize: 4, odds: 89 },
    "0 + Mega Ball": { prize: 2, odds: 37 },
  };

  const basePrize = prizeTable[prizeTier].prize;
  const odds = prizeTable[prizeTier].odds;

  const grossPrize =
    prizeTier === "5 + Mega Ball"
      ? option === "annuity"
        ? jackpot
        : jackpot * 0.55
      : basePrize * megaplier;

  const tax = grossPrize * ((taxRate + stateTaxRate) / 100);
  const netPrize = grossPrize - tax;

  // Expected Value (EV) per ticket
  const expectedValue = (grossPrize / odds) - ticketCost;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Mega Millions Win Calculator</h1>
      <Card className="mb-4">
        <CardContent>
          <label className="block mb-2">Jackpot Amount ($)</label>
          <input
            type="number"
            value={jackpot}
            onChange={(e) => setJackpot(Number(e.target.value))}
            className="border p-2 rounded w-full mb-4"
          />

          <label className="block mb-2">Payout Option</label>
          <select
            value={option}
            onChange={(e) => setOption(e.target.value)}
            className="border p-2 rounded w-full mb-4"
          >
            <option value="annuity">Annuity</option>
            <option value="cash">Cash</option>
          </select>

          <label className="block mb-2">Prize Tier</label>
          <select
            value={prizeTier}
            onChange={(e) => setPrizeTier(e.target.value)}
            className="border p-2 rounded w-full mb-4"
          >
            {Object.keys(prizeTable).map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>

          {prizeTier !== "5 + Mega Ball" && (
            <>
              <label className="block mb-2">Megaplier</label>
              <input
                type="number"
                min="1"
                max="5"
                value={megaplier}
                onChange={(e) => setMegaplier(Number(e.target.value))}
                className="border p-2 rounded w-full mb-4"
              />
            </>
          )}

          <label className="block mb-2">Federal Tax Rate (%)</label>
          <input
            type="number"
            value={taxRate}
            onChange={(e) => setTaxRate(Number(e.target.value))}
            className="border p-2 rounded w-full mb-4"
          />

          <label className="block mb-2">State Tax Rate (%)</label>
          <input
            type="number"
            value={stateTaxRate}
            onChange={(e) => setStateTaxRate(Number(e.target.value))}
            className="border p-2 rounded w-full mb-4"
          />

          <Button className="w-full">Calculate</Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold mb-2">Results</h2>
          <p>Odds of Winning: 1 in {odds.toLocaleString()}</p>
          <p>Gross Prize: ${grossPrize.toLocaleString()}</p>
          <p>Taxes: ${tax.toLocaleString()}</p>
          <p>Net Prize: ${netPrize.toLocaleString()}</p>
          <p>Ticket Cost: ${ticketCost}</p>
          <p>
            Expected Value (EV): {expectedValue.toFixed(4)} per ticket
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
