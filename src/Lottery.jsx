// Lottery.jsx
import { useState } from "react";
import Ticket from "./Ticket";
import { lottery, calculateSum } from "./lottery";

export default function Lottery({ n, winningSum }) {
  const [ticket, setTicket] = useState(lottery(n));

  const isWinner = calculateSum(ticket) === winningSum;

  const buyNewTicket = () => setTicket(lottery(n));

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <h1>Lottery Game!</h1>

      <Ticket ticket={ticket} />

      <h2>Sum: {calculateSum(ticket)}</h2>

      {isWinner ? (
        <h3 style={{ color: "green" }}>🎉 Congratulations you win! 🎉</h3>
      ) : (
        <h3 style={{ color: "red" }}>Try Again!</h3>
      )}

      <button
        onClick={buyNewTicket}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "5px",
          border: "none",
          backgroundColor: "#007bff",
          color: "white",
          cursor: "pointer",
          marginTop: "20px",
        }}
      >
        Buy New Ticket
      </button>
    </div>
  );
}
