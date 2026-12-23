"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { updateUser } from "@/lib/auth-client";

const UpdateForm = ({ user }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const image = form.image.value;

    setLoading(true);
    const { error } = await updateUser({
      name: name,
      image: image,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Update failed");
      return;
    }

    toast.success("Profile updated successfully!");
    router.push("/profile");
    router.refresh();
  };

  return (
    <form onSubmit={handleUpdate} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="font-medium text-sm">Name</span>
        <input type="text" name="name" required defaultValue={user.name} className="input w-full rounded-xl" />
      </label>
      <label className="flex flex-col gap-1">
        <span className="font-medium text-sm">Image URL</span>
        <input type="url" name="image" defaultValue={user.image || ""} placeholder="https://example.com/photo.jpg" className="input w-full rounded-xl" />
      </label>
      <button type="submit" disabled={loading} className="btn bg-mango hover:bg-mango-dark text-ink border-none rounded-full h-12 text-base mt-2">
        {loading ? <span className="loading loading-spinner"></span> : "Update Information"}
      </button>
    </form>
  );
};

export default UpdateForm;
