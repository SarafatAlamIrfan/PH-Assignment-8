"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";

const BorrowButton = ({ book }) => {
  const router = useRouter();
  const { data: session } = useSession();
  const [quantity, setQuantity] = useState(book.available_quantity);

  const handleBorrow = () => {
    // logged out user goes to login page
    if (!session) {
      router.push("/login");
      return;
    }

    if (quantity === 0) {
      toast.error("Sorry, no copies left right now.");
      return;
    }

    setQuantity(quantity - 1);
    toast.success(`You borrowed "${book.title}". Enjoy reading!`);
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-lg">
        <span className={`font-bold ${quantity > 0 ? "text-leaf" : "text-error"}`}>
          {quantity} {quantity === 1 ? "copy" : "copies"} left
        </span>
      </p>
      <button
        onClick={handleBorrow}
        disabled={quantity === 0}
        className="btn bg-mango hover:bg-mango-dark text-ink border-none rounded-full h-14 px-10 text-lg w-full sm:w-fit"
      >
        Borrow This Book
      </button>
    </div>
  );
};

export default BorrowButton;
