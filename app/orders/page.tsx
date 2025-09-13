"use client";
import { OrderType } from "@/src/types/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const OrdersPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  const { isLoading, error, data } = useQuery({
    queryKey: ["orders"],
    queryFn: () =>
      fetch("http://localhost:3000/api/orders").then((res) => res.json()),
    enabled: status === "authenticated", // only run query after auth check
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => {
      return fetch(`http://localhost:3000/api/orders/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }), // FIXED
      });
    },

    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    },
  });
  if (isLoading || status === "loading") return "Loading...";
  if (error) return "Error loading orders.";

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>, id: string) => {
    const form = e.target as HTMLFormElement;
    const input = form.elements[0] as HTMLInputElement;
    const status = input.value;
    mutation.mutate({ id, status });
    toast.success("Order status has been changed");
  };

  return (
    <div className="p-4 lg:px-20 xl:px-40">
      <table className="w-full border-separate border-spacing-3">
        <thead>
          <tr className="text-left">
            <th className="hidden md:block">Order ID</th>
            <th>Date</th>
            <th>Price</th>
            <th className="hidden md:block">Products</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((item: OrderType) => (
            <tr
              className={`${item.status !== "delivered" && "*:bg-red-100"}`}
              key={item.id}
            >
              <td className="hidden md:block py-6 px-1">{item.id}</td>
              <td className="py-6 px-1">
                {item.createdAt.toString().slice(0, 10)}
              </td>
              <td className="py-6 px-1">${item.price}</td>
              <td className="hidden md:block py-6 px-1">
                {item.products?.[0]?.title ?? "No product"}
              </td>
              {session?.user.isAdmin ? (
                <td>
                  <form
                    className="flex items-center justify-center gap-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleUpdate(e, item.id);
                    }}
                  >
                    <input
                      placeholder={item.status}
                      className="p-2 m-2 ring-1 ring-white rounded-md"
                    ></input>
                    <button className="bg-red-40 m-2 rounded-full">
                      <Image
                        src={"/edit.png"}
                        alt={"image"}
                        width={40}
                        height={40}
                      ></Image>
                    </button>
                  </form>
                </td>
              ) : (
                <td className="py-6 px-1">{item.status}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersPage;
