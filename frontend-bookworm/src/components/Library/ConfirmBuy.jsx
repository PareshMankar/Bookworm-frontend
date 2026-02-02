import { useLocation, useNavigate } from "react-router-dom";

export const ConfirmBuy = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { packageId, selectedBooks } = state;

  const confirmBuy = async () => {
  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem("user"));

  if (!user || !user.userId) {
    alert("User not logged in");
    return;
  }

  const payload = {
    userId: user.userId,               // ✅ REQUIRED
    packageId: packageId,              // make sure this exists
    productIds: selectedBooks.map(b => b.productId)
  };

  console.log("CHECKOUT PAYLOAD:", payload);

  const res = await fetch("http://localhost:8080/api/library/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Checkout failed");
  }

  navigate("/my-library");
};



  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">
        Confirm Purchase
      </h1>

      <ul className="mb-6 list-disc pl-6">
        {selectedBooks.map(book => (
          <li key={book.productId}>
            {book.productName}
          </li>
        ))}
      </ul>

      <button
        onClick={confirmBuy}
        className="px-6 py-3 bg-indigo-600 text-white rounded-lg"
      >
        Confirm Buy
      </button>
    </div>
  );
};
